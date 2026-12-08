// ============================================================================
// Browser game engine ("Majlis engine")
// ----------------------------------------------------------------------------
// Runs the exact same rules as the multiplayer server, entirely in the browser.
//
//   • Solo mode  — no `publish` callback: everything happens locally, so the
//     game is fully playable on static hosting (Vercel, Netlify, Pages).
//   • Online mode — with a `publish` callback: this instance acts as the
//     authoritative game host, writing the shared room state to Firebase
//     (see src/lib/firebaseRealtime.js). Guests send actions through Firebase
//     and call applyAction() here.
//
// Rooms, bots, questions, votes, clues, guesses and scoring behave identically
// in both modes.
// ============================================================================

import { CARDS, checkCardGuess, getCardById } from '../shared/cards.js';
import {
  BOT_PROFILES,
  evaluateBotVote,
  makeFeedItem,
  randomRoomCode,
  serializeRoom,
  shuffle,
} from '../shared/gameCore.js';

const ALL_CATEGORIES = ['animals', 'food', 'celebrities', 'objects', 'landmarks'];

// Moroccan-flavoured forfeits for live show mode. Deliberately harmless and funny.
const FORFEITS = [
  { en: 'Sing the first line of any chaabi song.', fr: 'Chante le premier vers d\'une chanson chaâbi.', ma: 'غني أول بيت ديال شي أغنية شعبية.' },
  { en: 'Do your best imam call-to-prayer impression.', fr: 'Imite l\'appel à la prière.', ma: 'قلد الأذان بأحسن ما تقدر.' },
  { en: 'Speak only in Darija for the next round.', fr: 'Parle uniquement en darija pendant la manche suivante.', ma: 'هضر غير بالدارجة فالجولة الجاية.' },
  { en: 'Do a 10-second belly dance.', fr: 'Fais une danse du ventre de 10 secondes.', ma: 'دير رقصة 10 ثواني.' },
  { en: 'Compliment every player, one by one.', fr: 'Fais un compliment à chaque joueur.', ma: 'مدح كل لاعب واحد بواحد.' },
  { en: 'Recite the Atlas Mountains from memory. Go!', fr: 'Récite les montagnes de l\'Atlas de mémoire. Vas-y !', ma: 'سمي جبال الأطلس من الذاكرة. يالاه!' },
  { en: 'Say “atay” five times in a funny accent.', fr: 'Dis « atay » cinq fois avec un accent drôle.', ma: 'قول "أتاي" خمس مرات بصوت مضحك.' },
  { en: 'Give the room your best camel expression.', fr: 'Fais ta meilleure tête de chameau.', ma: 'دير الوجه ديال الجمل.' },
  { en: 'Tell a one-line joke — it must get a laugh.', fr: 'Raconte une blague d\'une ligne — elle doit faire rire.', ma: 'قول نكتة قصيرة — خاصها تضحك.' },
  { en: 'Post a bold guess about your own card to the room.', fr: 'Annonce une supposition osée sur ta carte.', ma: 'قول تخمينة جريئة على الكارطة ديالك.' },
];

// Pick a forfeit nobody at the table has drawn yet this round.
function pickForfeit(used = new Set()) {
  const fresh = FORFEITS.filter((f) => !used.has(f.en));
  const pool = fresh.length ? fresh : FORFEITS;
  return pool[Math.floor(Math.random() * pool.length)];
}
const REVEAL_VOTE_DELAY = 1200;

function newPlayer({ token, name, avatar, isBot = false }) {
  return {
    token,
    name,
    avatar,
    isBot,
    connected: true,
    score: 0,
    roundScore: 0,
    cardId: null,
    guessed: false,
    guessRank: null,
    cluesRevealed: 0,
    botAskStep: 0,
    botNextActionAt: null,
  };
}

export class OfflineMajlis {
  constructor({ onState, viewerToken = null, publish = null, hostToken = null }) {
    this.onState = onState;
    this.viewerToken = viewerToken;
    // When `publish` is provided we are the authoritative host for a shared room.
    this.publish = publish;
    this.hostToken = hostToken;
    this.room = null;
    this.timers = new Set();
    this.tickTimer = null;
    this.destroyed = false;
  }

  // ------------------------------------------------------------- lifecycle

  destroy() {
    this.destroyed = true;
    this.timers.forEach((t) => clearTimeout(t));
    this.timers.clear();
    if (this.tickTimer) clearInterval(this.tickTimer);
    this.tickTimer = null;
  }

  _later(fn, ms) {
    if (this.destroyed) return;
    const id = setTimeout(() => {
      this.timers.delete(id);
      if (!this.destroyed) fn();
    }, ms);
    this.timers.add(id);
  }

  _emit(extra = {}) {
    if (!this.room || this.destroyed) return;
    const state = serializeRoom(this.room, this.viewerToken || this.room.hostToken, getCardById);
    this.onState?.({ ...state, ...extra });
    if (this.publish) {
      this.publish(JSON.parse(JSON.stringify({ ...this.room, usedCardIds: [...this.room.usedCardIds] })));
    }
  }

  _feed(item) {
    this.room.feed.push(makeFeedItem(item));
    if (this.room.feed.length > 80) this.room.feed = this.room.feed.slice(-60);
  }

  _pickCard() {
    const room = this.room;
    const cats = room.settings.categories.length ? room.settings.categories : ALL_CATEGORIES;
    let pool = CARDS.filter((c) => cats.includes(c.category) && !room.usedCardIds.has(c.id));
    if (!pool.length) {
      room.usedCardIds.clear();
      pool = CARDS.filter((c) => cats.includes(c.category));
    }
    const chosen = shuffle(pool)[0] || CARDS[0];
    room.usedCardIds.add(chosen.id);
    return chosen.id;
  }

  // ------------------------------------------------------------- room setup

  createRoom({ playerToken, name, avatar, quickPlay = false, botCount = 0 }) {
    this.destroyTimersOnly();
    const code = randomRoomCode();
    this.room = {
      code,
      status: 'lobby',
      hostToken: playerToken,
      offline: true,
      settings: {
        categories: [...ALL_CATEGORIES],
        totalRounds: 3,
        turnSeconds: 45,
        isPublic: false,
        // Live show mode (SAYS Challenge style): yes/no answers only, a point
        // penalty for anyone still unguessed at round end, and a forfeit card.
        showMode: false,
        penaltyPoints: 10,
      },
      currentRound: 0,
      currentTurnIndex: 0,
      turnEndsAt: null,
      activeQuestion: null,
      guessCounter: 0,
      usedCardIds: new Set(),
      players: [newPlayer({ token: playerToken, name: name || 'Moul Atay', avatar: avatar || 'tarbouche' })],
      feed: [],
    };

    this._feed({
      type: 'system',
      text: {
        en: `✨ Offline Majlis ${code} ready! Add bots and start playing.`,
        fr: `✨ Majlis hors-ligne ${code} prêt ! Ajoutez des bots et lancez la partie.`,
        ma: `✨ صالون ${code} جاهز! زيد بوتات وابدا اللعب.`,
      },
    });

    for (let i = 0; i < botCount; i++) this._addBot({ silent: true });
    this._emit();

    if (quickPlay) {
      if (!this.room.players.some((p) => p.isBot)) {
        this._addBot({ silent: true });
        this._addBot({ silent: true });
      }
      this.startRound({ resetMatch: true });
    }
    return this.room;
  }

  _addBot({ silent = false } = {}) {
    const room = this.room;
    if (!room || room.players.length >= 8) return;
    const taken = new Set(room.players.map((p) => p.name));
    const profile =
      BOT_PROFILES.find((b) => !taken.has(b.name)) || {
        name: `Bot ${room.players.length + 1}`,
        avatar: 'camel',
      };
    room.players.push(
      newPlayer({
        token: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: profile.name,
        avatar: profile.avatar,
        isBot: true,
      })
    );
    if (!silent) {
      this._feed({
        type: 'join',
        text: {
          en: `🤖 ${profile.name} pulled up a cushion in the Majlis!`,
          fr: `🤖 ${profile.name} s’installe dans le Majlis !`,
          ma: `🤖 ${profile.name} جا وقعد فالجلسة!`,
        },
      });
      this._emit();
    }
  }

  addBot() {
    this._addBot();
  }

  removeBot(botToken) {
    const room = this.room;
    if (!room) return;
    const idx = room.players.findIndex((p) => p.token === botToken && p.isBot);
    if (idx !== -1) {
      room.players.splice(idx, 1);
      if (room.currentTurnIndex >= room.players.length) room.currentTurnIndex = 0;
      this._emit();
    }
  }

  /** Online mode: add a remote human seat (called when a guest joins). */
  addHumanPlayer({ token, name, avatar }) {
    const room = this.room;
    if (!room || !token) return false;
    if (room.players.some((p) => p.token === token)) return true;
    if (room.players.length >= 8) return false;
    room.players.push(newPlayer({ token, name: name || 'Guest', avatar: avatar || 'star' }));
    if (room.status === 'playing') room.players[room.players.length - 1].cardId = this._pickCard();
    this._feed({
      type: 'join',
      text: {
        en: `🫖 ${name} joined the Majlis! Marhba!`,
        fr: `🫖 ${name} a rejoint le Majlis ! Marhba !`,
        ma: `🫖 ${name} دخل للجلسة! مرحبا وألف مرحبا!`,
      },
    });
    this._emit();
    return true;
  }

  removeHumanPlayer(token) {
    const room = this.room;
    if (!room) return;
    const idx = room.players.findIndex((p) => p.token === token && !p.isBot);
    if (idx !== -1 && room.players.length > 1) {
      room.players.splice(idx, 1);
      if (room.currentTurnIndex >= room.players.length) room.currentTurnIndex = 0;
      this._emit();
    }
  }

  updateSettings(patch = {}) {
    const room = this.room;
    if (!room || room.status !== 'lobby') return;
    const s = room.settings;
    if (Array.isArray(patch.categories) && patch.categories.length) s.categories = patch.categories;
    if ([2, 3, 5].includes(patch.totalRounds)) s.totalRounds = patch.totalRounds;
    if ([30, 45, 60].includes(patch.turnSeconds)) s.turnSeconds = patch.turnSeconds;
    if (typeof patch.isPublic === 'boolean') s.isPublic = patch.isPublic;
    if (typeof patch.showMode === 'boolean') s.showMode = patch.showMode;
    if ([0, 5, 10, 15].includes(patch.penaltyPoints)) s.penaltyPoints = patch.penaltyPoints;
    this._emit();
  }

  // ------------------------------------------------------------- round flow

  destroyTimersOnly() {
    this.timers.forEach((t) => clearTimeout(t));
    this.timers.clear();
    if (this.tickTimer) clearInterval(this.tickTimer);
    this.tickTimer = null;
  }

  startRound({ resetMatch = false, requestedToken = null } = {}) {
    if (this.publish && requestedToken && requestedToken !== this.room?.hostToken) return;
    const room = this.room;
    if (!room || room.players.length < 2) return;

    if (resetMatch) {
      room.currentRound = 1;
      room.usedCardIds.clear();
      room.players.forEach((p) => {
        p.score = 0;
      });
    } else {
      room.currentRound += 1;
    }

    room.status = 'playing';
    room.activeQuestion = null;
    room.guessCounter = 0;
    room.players.forEach((p) => {
      p.cardId = this._pickCard();
      p.guessed = false;
      p.guessRank = null;
      p.roundScore = 0;
      p.cluesRevealed = 0;
      p.botAskStep = 0;
      p.botNextActionAt = null;
      p.penalty = 0;
      p.forfeit = null;
    });

    room.currentTurnIndex = (room.currentRound - 1) % room.players.length;
    this._scheduleTurn();

    this._feed({
      type: 'round_start',
      text: {
        en: `🥁 Round ${room.currentRound}/${room.settings.totalRounds} started! Look at everyone’s forehead cards!`,
        fr: `🥁 Manche ${room.currentRound}/${room.settings.totalRounds} lancée ! Regardez les cartes des autres !`,
        ma: `🥁 بدات الجولة ${room.currentRound}/${room.settings.totalRounds}! شوفو الكارطات لي فوق ريوس صحابكم!`,
      },
    });

    this._startTicker();
    this._emit();

    const current = room.players[room.currentTurnIndex];
    if (current?.isBot) this._scheduleBot(current, 1800);
  }

  _startTicker() {
    if (this.tickTimer) return;
    this.tickTimer = setInterval(() => {
      const room = this.room;
      if (!room || room.status !== 'playing') return;
      if (room.turnEndsAt && Date.now() >= room.turnEndsAt) {
        this.advanceTurn();
      }
    }, 1000);
  }

  _scheduleTurn() {
    const room = this.room;
    room.turnEndsAt = Date.now() + room.settings.turnSeconds * 1000;
    this._emit();
  }

  _scheduleBot(bot, delay = 2200) {
    this._later(() => this._runBot(bot), delay);
  }

  advanceTurn() {
    const room = this.room;
    if (!room || room.status !== 'playing') return;

    // Never drop an open question: freeze its tally before the turn moves.
    if (room.activeQuestion) this._settleQuestion();

    const unguessed = room.players.filter((p) => !p.guessed);
    const unguessedHumans = unguessed.filter((p) => !p.isBot);
    if (unguessed.length === 0 || unguessedHumans.length === 0) {
      this.endRound();
      return;
    }

    for (let step = 1; step <= room.players.length; step++) {
      const nextIdx = (room.currentTurnIndex + step) % room.players.length;
      const candidate = room.players[nextIdx];
      if (!candidate.guessed) {
        room.currentTurnIndex = nextIdx;
        room.activeQuestion = null;
        this._scheduleTurn();
        this._emit();
        if (candidate.isBot) this._scheduleBot(candidate, 2200);
        return;
      }
    }

    this.endRound();
  }

  passTurn(requestedToken = null) {
    const room = this.room;
    if (!room || room.status !== 'playing') return;
    const active = room.players[room.currentTurnIndex];
    const token = this.publish ? requestedToken : this.viewerToken || room.hostToken;
    if (!active || active.token !== token) return;

    // If this player asked a question and it never got a tally, record the
    // responses before handing the turn over so nothing is silently dropped.
    if (room.activeQuestion) this._settleQuestion();

    this.advanceTurn();
  }

  /** Freeze the pending question with whatever votes arrived, for the feed. */
  _settleQuestion() {
    const room = this.room;
    const question = room?.activeQuestion;
    if (!question) return;
    const feedItem = room.feed.find((f) => f.questionId === question.id);
    if (feedItem) {
      feedItem.votes = { ...(feedItem.votes || {}), ...(question.votes || {}) };
      feedItem.settled = true;
    }
  }

  _runBot(bot) {
    const room = this.room;
    if (!room || room.status !== 'playing' || this.destroyed) return;
    if (room.players[room.currentTurnIndex]?.token !== bot.token) return;

    const card = getCardById(bot.cardId);
    if (!card) {
      this.advanceTurn();
      return;
    }
    if (!bot.cluesRevealed) {
      // Bots peek at one clue, just like a thoughtful human would.
      bot.cluesRevealed = 1;
      this._emit();
    }

    if (!room.activeQuestion) {
      const bank = [
        'Am I Moroccan food or something edible? 🍲',
        'Am I a famous Moroccan celebrity or athlete? ⭐',
        'Am I something you keep in the house? 🏠',
      ];
      const question = bank[bot.botAskStep % bank.length];
      bot.botAskStep += 1;
      this.askQuestion(bot.token, question);

      this._later(() => {
        if (this.room?.status !== 'playing') return;
        // Bot finishes its turn once its question has been answered.
        if (this.room.currentTurnIndex === this.room.players.findIndex((p) => p.token === bot.token)) {
          this.advanceTurn();
        }
      }, 4200);
      return;
    }

    this.advanceTurn();
  }

  // ------------------------------------------------------------- questions

  askQuestion(playerToken, rawText) {
    const room = this.room;
    if (!room || room.status !== 'playing') return;
    const player = room.players.find((p) => p.token === playerToken);
    if (!player || player.guessed) return;

    const text = (rawText || '').trim().slice(0, 140);
    if (!text) return;

    const question = {
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      askerToken: player.token,
      askerName: player.name,
      askerAvatar: player.avatar,
      text,
      votes: {},
    };
    room.activeQuestion = question;

    this._feed({
      type: 'question',
      questionId: question.id,
      playerToken: player.token,
      playerName: player.name,
      playerAvatar: player.avatar,
      text,
      votes: question.votes,
    });

    if (room.turnEndsAt && room.turnEndsAt - Date.now() < 15000) {
      room.turnEndsAt = Date.now() + 16000;
    }

    // Bots answer with human-ish staggered timing, using their own card traits.
    const targetCard = getCardById(player.cardId);
    room.players
      .filter((p) => p.isBot)
      .forEach((bot, idx) => {
        this._later(() => {
          if (this.room?.activeQuestion?.id !== question.id) return;
          this.voteQuestion(bot.token, question.id, evaluateBotVote(targetCard, text));
        }, REVEAL_VOTE_DELAY + idx * 620);
      });

    this._emit();
  }

  voteQuestion(voterToken, questionId, vote) {
    const room = this.room;
    if (!room || !['yes', 'no', 'maybe', 'close'].includes(vote)) return;
    const voter = room.players.find((p) => p.token === voterToken);
    if (!voter) return;
    if (!room.activeQuestion || room.activeQuestion.id !== questionId) return;
    if (room.activeQuestion.askerToken === voterToken) return;

    room.activeQuestion.votes[voterToken] = { vote, voterName: voter.name };
    const feedItem = room.feed.find((f) => f.questionId === questionId);
    if (feedItem) {
      feedItem.votes = { ...(feedItem.votes || {}), [voterToken]: { vote, voterName: voter.name } };
    }
    this._emit();
  }

  revealClue(requestedToken = null) {
    const room = this.room;
    if (!room || room.status !== 'playing') return;
    const token = this.publish ? requestedToken : this.viewerToken || room.hostToken;
    const me = room.players.find((p) => p.token === token);
    if (!me || me.guessed) return;
    const card = getCardById(me.cardId);
    if (card && me.cluesRevealed < card.clues.en.length) {
      me.cluesRevealed += 1;
      this._emit();
    }
  }

  // ------------------------------------------------------------- guessing

  makeGuess(rawGuess, requestedToken = null) {
    const room = this.room;
    if (!room || room.status !== 'playing') return;
    const token = this.publish ? requestedToken : this.viewerToken || room.hostToken;
    const me = room.players.find((p) => p.token === token);
    if (!me || me.guessed) return;

    const guessText = (rawGuess || '').trim().slice(0, 80);
    if (!guessText) return;

    const card = getCardById(me.cardId);
    const result = checkCardGuess(card, guessText);

    if (result.exact) {
      room.guessCounter = (room.guessCounter || 0) + 1;
      me.guessed = true;
      me.guessRank = room.guessCounter;
      const rankBonus = Math.max(55, 135 - room.guessCounter * 20);
      const earned = Math.max(35, rankBonus - me.cluesRevealed * 15);
      me.roundScore = earned;
      me.score += earned;

      this._feed({
        type: 'correct_guess',
        playerToken: me.token,
        playerName: me.name,
        playerAvatar: me.avatar,
        card,
        earned,
      });
      this._emit({ celebrate: { card, earned } });

      // Let the confetti land, then keep the majlis moving.
      this._later(() => {
        if (this.room?.status !== 'playing') return;
        if (this.room.players[this.room.currentTurnIndex]?.token === me.token) this.advanceTurn();
        else if (this.room.players.every((p) => p.guessed || p.isBot)) this.endRound();
      }, 900);
      return;
    }

    if (result.close) {
      this._feed({
        type: 'close_guess',
        playerToken: me.token,
        playerName: me.name,
        playerAvatar: me.avatar,
        guess: guessText,
      });
      this._emit({ closeGuess: { guess: guessText } });
      return;
    }

    this._feed({
      type: 'wrong_guess',
      playerToken: me.token,
      playerName: me.name,
      playerAvatar: me.avatar,
      guess: guessText,
    });
    this._emit({ wrongGuess: { guess: guessText } });
  }

  sendChat(text, requestedToken = null) {
    const room = this.room;
    if (!room) return;
    const token = this.publish ? requestedToken : this.viewerToken || room.hostToken;
    const me = room.players.find((p) => p.token === token);
    const clean = (text || '').trim().slice(0, 180);
    if (!me || !clean) return;
    this._feed({
      type: 'chat',
      playerToken: me.token,
      playerName: me.name,
      playerAvatar: me.avatar,
      text: clean,
    });
    this._emit();
  }

  // ------------------------------------------------------------- endings

  endRound() {
    const room = this.room;
    if (!room) return;
    room.activeQuestion = null;
    room.turnEndsAt = null;

    // Show mode: whoever is still unguessed pays the penalty and gets a forfeit.
    if (room.settings.showMode) {
      const penalty = room.settings.penaltyPoints || 0;
      const caught = [];
      const used = new Set();
      for (const p of room.players) {
        if (p.guessed) continue;
        p.penalty = penalty;
        p.score = Math.max(0, p.score - penalty); // never end a show in the red
        p.forfeit = pickForfeit(used);
        used.add(p.forfeit.en);
        caught.push(p);
      }
      if (caught.length) {
        this._feed({
          type: 'forfeit',
          players: caught.map((p) => ({
            token: p.token,
            name: p.name,
            avatar: p.avatar,
            forfeit: p.forfeit,
            penalty,
          })),
          text: {
            en: `🎭 Round over! ${caught.length} player(s) never guessed — −${penalty} pts and a forfeit each.`,
            fr: `🎭 Manche terminée ! ${caught.length} joueur(s) n'ont pas deviné — −${penalty} pts et un gage chacun.`,
            ma: `🎭 سالات الجولة! ${caught.length} ما عرفوش — −${penalty} نقطة و غرامة على كل واحد.`,
          },
        });
      }
    }

    if (room.currentRound >= room.settings.totalRounds) {
      room.status = 'game_over';
      const winner = [...room.players].sort((a, b) => b.score - a.score)[0];
      this._feed({
        type: 'winner',
        text: {
          en: `🏆 Mabrouk ${winner?.name}! Champion of the Majlis with ${winner?.score} pts!`,
          fr: `🏆 Mabrouk ${winner?.name} ! Grand Champion avec ${winner?.score} pts !`,
          ma: `🏆 مبروك ${winner?.name}! بطل الجلسة بـ ${winner?.score} نقطة!`,
        },
      });
    } else {
      room.status = 'round_end';
      this._feed({
        type: 'system',
        text: {
          en: `✨ Round ${room.currentRound} complete! All forehead cards are now revealed.`,
          fr: `✨ Manche ${room.currentRound} terminée ! Toutes les cartes sont dévoilées.`,
          ma: `✨ سالات الجولة ${room.currentRound}! بانت الكارطة ديال كل واحد.`,
        },
      });
    }
    this._emit();
  }

  nextRound() {
    const room = this.room;
    if (!room) return;
    if (room.status === 'round_end') this.startRound({ resetMatch: false });
    else if (room.status === 'game_over') this.startRound({ resetMatch: true });
  }

  leaveRoom() {
    this.destroyTimersOnly();
    this.room = null;
  }
}
