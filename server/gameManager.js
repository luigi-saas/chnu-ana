import { CARDS, checkCardGuess, getCardById } from '../src/shared/cards.js';

const BOT_PROFILES = [
  { name: 'Hajj Mimoun', avatar: 'tarbouche' },
  { name: 'Lalla Kenza', avatar: 'star' },
  { name: 'Moul Atay', avatar: 'atay' },
  { name: 'Chaibia', avatar: 'tagine' },
  { name: 'Zineb Fassi', avatar: 'lantern' },
  { name: 'Youssef Atlas', avatar: 'lion' },
];

const ROOM_WORDS = ['RIAD', 'ATAY', 'SAFI', 'FES', 'CASA', 'DARA', 'ZIN', 'ATLAS', 'SOUK', 'OUDA'];

function randomRoomCode(existingRooms) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let attempt = 0; attempt < 40; attempt++) {
    const prefix = ROOM_WORDS[Math.floor(Math.random() * ROOM_WORDS.length)].slice(0, 3);
    const suffix =
      chars[Math.floor(Math.random() * chars.length)] +
      chars[Math.floor(Math.random() * chars.length)];
    const code = `${prefix}${suffix}`;
    if (!existingRooms.has(code)) return code;
  }
  return Math.random().toString(36).substring(2, 7).toUpperCase();
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Smart AI Bot helper: evaluates a Yes/No question against a card's traits & text
// Fill in sensible defaults so the AI answers accurately even when a card only
// declares the traits that make it special.
function hydrateTraits(card) {
  const raw = card?.traits || {};
  const category = card?.category;
  const defaults = {
    living: category === 'animals' || category === 'celebrities',
    human: category === 'celebrities',
    edible: category === 'food',
    drink: false,
    sweet: false,
    hot: category === 'food',
    wearable: category === 'objects' && ['belgha', 'tarbouche', 'jellaba', 'palmhat'].includes(card?.artKey),
    household: category === 'objects' || category === 'food',
    metal: false,
    desert: false,
    flies: category === 'animals' && ['stork', 'seagull', 'ibis', 'flamingo'].includes(card?.artKey),
    sport: false,
    music: false,
    comedy: false,
  };
  return { ...defaults, ...raw };
}

export function evaluateBotVote(card, questionText = '') {
  if (!card) return 'maybe';
  const q = questionText.toLowerCase();
  const traits = hydrateTraits(card);

  // Category & core trait checks
  if (/(animal|حيوان|animau|bête|creature)/i.test(q)) {
    return card.category === 'animals' ? 'yes' : 'no';
  }
  if (/(food|eat|edible|dish|meal|cook|ماكلة|كيتكال|كنتكال|أكل|طعام|mange|plat|cuisine)/i.test(q)) {
    return card.category === 'food' || traits.edible ? 'yes' : 'no';
  }
  if (/(drink|tea|beverage|شرب|كنتشرب|مشروب|boire|boisson)/i.test(q)) {
    return traits.drink ? 'yes' : 'no';
  }
  if (/(celebrit|famous|person|human|people|مشهور|إنسان|شخص|بنادم|personne|célébrité|humain)/i.test(q)) {
    return card.category === 'celebrities' || traits.human ? 'yes' : 'no';
  }
  if (/(object|thing|inanimate|جماد|حاجة|objet)/i.test(q)) {
    return card.category === 'objects' ? 'yes' : 'no';
  }
  if (/(living|alive|حي|كائن|vivant)/i.test(q)) {
    return traits.living ? 'yes' : 'no';
  }
  if (/(sweet|sugar|honey|حلو|سكر|عسل|sucré|miel)/i.test(q)) {
    return traits.sweet ? 'yes' : 'no';
  }
  if (/(friday|جمعة|vendredi)/i.test(q)) {
    return traits.friday || card.id === 'jellaba' || card.id === 'mbikhra-censer' ? 'yes' : 'no';
  }
  if (/(sport|football|soccer|world cup|كرة|رياضة|مونديال|foot)/i.test(q)) {
    return traits.sport ? 'yes' : 'no';
  }
  if (/(music|sing|rap|song|غناء|مغني|راب|موسيقى|chante|musique)/i.test(q)) {
    return traits.music || card.id === 'guembri-sintir' ? 'yes' : 'no';
  }
  if (/(comedy|funny|laugh|humor|كوميدي|ضحك|ممثل|humour|drôle|comédien)/i.test(q)) {
    return traits.comedy ? 'yes' : 'no';
  }
  if (/(woman|female|girl|امرأة|بنت|عيالات|femme|fille)/i.test(q)) {
    if (card.category !== 'celebrities') return 'no';
    return traits.gender === 'female' ? 'yes' : 'no';
  }
  if (/(man|male|رجل|راجل|homme)/i.test(q)) {
    if (card.category !== 'celebrities') return 'no';
    return traits.gender === 'male' ? 'yes' : 'no';
  }
  if (/(wear|clothes|hat|shoe|لبس|كتلبس|لباس|porter|vêtement)/i.test(q)) {
    return traits.wearable ? 'yes' : 'no';
  }
  if (/(house|home|salon|kitchen|دار|الدار|صالون|كوزينة|maison|cuisine)/i.test(q)) {
    return traits.household || card.category === 'food' ? 'yes' : 'no';
  }
  if (/(desert|sahara|صحراء|صحراوي|désert)/i.test(q)) {
    return traits.desert ? 'yes' : 'no';
  }
  if (/(fly|bird|wings|طير|كيطير|vole|oiseau)/i.test(q)) {
    return traits.flies ? 'yes' : 'no';
  }
  if (/(hot|warm|سخون|طايب|chaud)/i.test(q)) {
    return traits.hot || card.id === 'berrad-teapot' ? 'yes' : 'no';
  }

  return 'maybe';
}

export class GameManager {
  constructor(io) {
    this.io = io;
    this.rooms = new Map();
    this.socketToRoom = new Map(); // socket.id -> { code, playerToken }

    // Tick every 1 second for turn timers and bot actions (.unref() so tests exit cleanly)
    this.ticker = setInterval(() => this.tick(), 1000);
    if (this.ticker.unref) this.ticker.unref();
  }

  destroy() {
    clearInterval(this.ticker);
  }

  getPublicRooms() {
    const list = [];
    for (const room of this.rooms.values()) {
      if (room.settings.isPublic && room.status === 'lobby') {
        const connectedCount = room.players.filter((p) => p.connected || p.isBot).length;
        if (connectedCount > 0 && connectedCount < 8) {
          const host = room.players.find((p) => p.token === room.hostToken) || room.players[0];
          list.push({
            code: room.code,
            hostName: host?.name || 'Riad Host',
            hostAvatar: host?.avatar || 'tarbouche',
            playerCount: connectedCount,
            maxPlayers: 8,
            categories: room.settings.categories,
            rounds: room.settings.totalRounds,
          });
        }
      }
    }
    return list;
  }

  broadcastPublicRooms() {
    this.io.emit('public_rooms', this.getPublicRooms());
  }

  // Personalized state per viewer so nobody can inspect network packets to cheat their own forehead card!
  serializeRoomForPlayer(room, viewerToken) {
    const revealAll = room.status === 'round_end' || room.status === 'game_over';

    const players = room.players.map((p) => {
      const card = p.cardId ? getCardById(p.cardId) : null;
      const isViewer = p.token === viewerToken;
      const canSeeCard = revealAll || !isViewer || p.guessed;

      return {
        token: p.token,
        name: p.name,
        avatar: p.avatar,
        isBot: p.isBot,
        isHost: p.token === room.hostToken,
        connected: p.connected,
        score: p.score,
        roundScore: p.roundScore,
        guessed: p.guessed,
        guessRank: p.guessRank,
        cluesRevealed: p.cluesRevealed,
        // Crucial anti-cheat: hide viewer's own unguessed card, show only category + revealed clues!
        card: canSeeCard && card ? card : null,
        myHiddenMeta:
          isViewer && card
            ? {
                category: card.category,
                revealedClues: {
                  en: card.clues.en.slice(0, p.cluesRevealed),
                  fr: card.clues.fr.slice(0, p.cluesRevealed),
                  ma: card.clues.ma.slice(0, p.cluesRevealed),
                },
                totalClues: card.clues.en.length,
              }
            : null,
      };
    });

    const activePlayer = room.players[room.currentTurnIndex] || null;

    return {
      code: room.code,
      status: room.status,
      settings: room.settings,
      currentRound: room.currentRound,
      totalRounds: room.settings.totalRounds,
      turnEndsAt: room.turnEndsAt,
      serverNow: Date.now(),
      activePlayerToken: activePlayer ? activePlayer.token : null,
      activeQuestion: room.activeQuestion,
      players,
      feed: room.feed.slice(-45),
    };
  }

  emitRoomState(room) {
    for (const p of room.players) {
      if (!p.isBot && p.socketId) {
        const sock = this.io.sockets.sockets.get(p.socketId);
        if (sock) {
          sock.emit('room_state', this.serializeRoomForPlayer(room, p.token));
        }
      }
    }
  }

  addFeedItem(room, item) {
    room.feed.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      ...item,
    });
    if (room.feed.length > 80) {
      room.feed = room.feed.slice(-60);
    }
  }

  createRoom(socket, { playerToken, name, avatar, quickPlay = false }) {
    this.leaveCurrentRoom(socket);

    const code = randomRoomCode(this.rooms);
    const cleanName = (name || 'Moul Atay').trim().slice(0, 22) || 'Moul Atay';
    const room = {
      code,
      status: 'lobby',
      hostToken: playerToken,
      settings: {
        categories: ['animals', 'food', 'celebrities', 'objects'],
        totalRounds: 3,
        turnSeconds: 45,
        isPublic: !quickPlay,
      },
      currentRound: 0,
      currentTurnIndex: 0,
      turnEndsAt: null,
      activeQuestion: null,
      usedCardIds: new Set(),
      players: [
        {
          token: playerToken,
          socketId: socket.id,
          name: cleanName,
          avatar: avatar || 'tarbouche',
          isBot: false,
          connected: true,
          score: 0,
          roundScore: 0,
          cardId: null,
          guessed: false,
          guessRank: null,
          cluesRevealed: 0,
          botAskStep: 0,
        },
      ],
      feed: [],
    };

    this.rooms.set(code, room);
    this.socketToRoom.set(socket.id, { code, playerToken });
    socket.join(code);

    this.addFeedItem(room, {
      type: 'system',
      text: {
        en: `✨ Welcome to Riad ${code}! Share the code or add Bots to start.`,
        fr: `✨ Bienvenue au Riad ${code} ! Partagez le code ou ajoutez des Bots.`,
        ma: `✨ مرحبا بيكم فصالون ${code}! بارطاجي الكود مع صحابك ولا زيد بوتات.`,
      },
    });

    if (quickPlay) {
      this.addBotToRoom(room);
      this.addBotToRoom(room);
      this.startRound(room, true);
    } else {
      this.emitRoomState(room);
      this.broadcastPublicRooms();
    }

    return room;
  }

  joinRoom(socket, { code, playerToken, name, avatar }) {
    const cleanCode = (code || '').trim().toUpperCase();
    const room = this.rooms.get(cleanCode);
    if (!room) {
      socket.emit('error_toast', { message: 'Room not found! Check the Room Code.' });
      return null;
    }

    const cleanName = (name || 'Guest').trim().slice(0, 22) || 'Guest';
    let player = room.players.find((p) => p.token === playerToken);

    if (player) {
      // Reconnecting player!
      player.socketId = socket.id;
      player.connected = true;
      if (name) player.name = cleanName;
      if (avatar) player.avatar = avatar;
    } else {
      if (room.players.length >= 8) {
        socket.emit('error_toast', { message: 'This Majlis is full (8/8 players)!' });
        return null;
      }
      this.leaveCurrentRoom(socket);

      player = {
        token: playerToken,
        socketId: socket.id,
        name: cleanName,
        avatar: avatar || 'star',
        isBot: false,
        connected: true,
        score: 0,
        roundScore: 0,
        cardId: null,
        guessed: false,
        guessRank: null,
        cluesRevealed: 0,
        botAskStep: 0,
      };

      // If joining mid-round, deal them a secret forehead card right away so they can play!
      if (room.status === 'playing') {
        player.cardId = this.pickCardForRoom(room);
      }

      room.players.push(player);
      this.addFeedItem(room, {
        type: 'system',
        text: {
          en: `🫖 ${cleanName} joined the Majlis! Marhba!`,
          fr: `🫖 ${cleanName} a rejoint le Majlis ! Marhba !`,
          ma: `🫖 ${cleanName} دخل للجلسة! مرحبا وألف مرحبا!`,
        },
      });
    }

    this.socketToRoom.set(socket.id, { code: room.code, playerToken });
    socket.join(room.code);
    this.emitRoomState(room);
    this.broadcastPublicRooms();
    return room;
  }

  leaveCurrentRoom(socket) {
    const mapping = this.socketToRoom.get(socket.id);
    if (!mapping) return;
    this.socketToRoom.delete(socket.id);
    socket.leave(mapping.code);

    const room = this.rooms.get(mapping.code);
    if (!room) return;

    const idx = room.players.findIndex((p) => p.token === mapping.playerToken);
    if (idx !== -1) {
      const leaving = room.players[idx];
      room.players.splice(idx, 1);

      const remainingHumans = room.players.filter((p) => !p.isBot && p.connected);
      if (remainingHumans.length === 0) {
        this.rooms.delete(room.code);
        this.broadcastPublicRooms();
        return;
      }

      if (room.hostToken === leaving.token) {
        room.hostToken = remainingHumans[0].token;
      }

      if (room.currentTurnIndex >= room.players.length) {
        room.currentTurnIndex = 0;
      }

      this.addFeedItem(room, {
        type: 'system',
        text: {
          en: `👋 ${leaving.name} left the room.`,
          fr: `👋 ${leaving.name} a quitté le salon.`,
          ma: `👋 ${leaving.name} خرج من الصالون.`,
        },
      });

      this.emitRoomState(room);
      this.broadcastPublicRooms();
    }
  }

  handleDisconnect(socket) {
    const mapping = this.socketToRoom.get(socket.id);
    if (!mapping) return;
    this.socketToRoom.delete(socket.id);

    const room = this.rooms.get(mapping.code);
    if (!room) return;

    const player = room.players.find((p) => p.token === mapping.playerToken);
    if (player) {
      player.connected = false;
    }

    const anyHumanConnected = room.players.some((p) => !p.isBot && p.connected);
    if (!anyHumanConnected) {
      // Grace period of 45s in case host refreshes browser
    const t = setTimeout(() => {
      const stillRoom = this.rooms.get(mapping.code);
      if (stillRoom && !stillRoom.players.some((p) => !p.isBot && p.connected)) {
        this.rooms.delete(mapping.code);
        this.broadcastPublicRooms();
      }
    }, 45000);
    if (t.unref) t.unref();
    } else {
      if (room.hostToken === mapping.playerToken) {
        const nextHuman = room.players.find((p) => !p.isBot && p.connected);
        if (nextHuman) room.hostToken = nextHuman.token;
      }
      this.emitRoomState(room);
    }
    this.broadcastPublicRooms();
  }

  addBotToRoom(room) {
    if (room.players.length >= 8) return;
    const takenNames = new Set(room.players.map((p) => p.name));
    const profile = BOT_PROFILES.find((b) => !takenNames.has(b.name)) || {
      name: `Bot ${room.players.length + 1}`,
      avatar: 'camel',
    };

    room.players.push({
      token: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      socketId: null,
      name: profile.name,
      avatar: profile.avatar,
      isBot: true,
      connected: true,
      score: 0,
      roundScore: 0,
      cardId: room.status === 'playing' ? this.pickCardForRoom(room) : null,
      guessed: false,
      guessRank: null,
      cluesRevealed: 0,
      botAskStep: 0,
      botNextActionAt: Date.now() + 2500,
    });

    this.emitRoomState(room);
    this.broadcastPublicRooms();
  }

  removeBotFromRoom(room, botToken) {
    const idx = room.players.findIndex((p) => p.token === botToken && p.isBot);
    if (idx !== -1) {
      room.players.splice(idx, 1);
      this.emitRoomState(room);
      this.broadcastPublicRooms();
    }
  }

  updateSettings(room, patch) {
    if (Array.isArray(patch.categories) && patch.categories.length > 0) {
      room.settings.categories = patch.categories;
    }
    if (typeof patch.totalRounds === 'number' && [2, 3, 5].includes(patch.totalRounds)) {
      room.settings.totalRounds = patch.totalRounds;
    }
    if (typeof patch.turnSeconds === 'number' && [30, 45, 60].includes(patch.turnSeconds)) {
      room.settings.turnSeconds = patch.turnSeconds;
    }
    if (typeof patch.isPublic === 'boolean') {
      room.settings.isPublic = patch.isPublic;
    }
    this.emitRoomState(room);
    this.broadcastPublicRooms();
  }

  pickCardForRoom(room) {
    const activeCats = room.settings.categories.length
      ? room.settings.categories
      : ['animals', 'food', 'celebrities', 'objects'];
    let pool = CARDS.filter((c) => activeCats.includes(c.category) && !room.usedCardIds.has(c.id));
    if (pool.length === 0) {
      room.usedCardIds.clear();
      pool = CARDS.filter((c) => activeCats.includes(c.category));
    }
    const chosen = shuffle(pool)[0] || CARDS[0];
    room.usedCardIds.add(chosen.id);
    return chosen.id;
  }

  startRound(room, resetMatch = false) {
    if (room.players.length < 2) return;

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
      p.cardId = this.pickCardForRoom(room);
      p.guessed = false;
      p.guessRank = null;
      p.roundScore = 0;
      p.cluesRevealed = 0;
      p.botAskStep = 0;
    });

    // Start with a human player on round 1 if possible, then rotate
    room.currentTurnIndex = (room.currentRound - 1) % room.players.length;
    this.scheduleTurn(room);

    this.addFeedItem(room, {
      type: 'round_start',
      text: {
        en: `🥁 Round ${room.currentRound}/${room.settings.totalRounds} started! Look at everyone’s forehead cards!`,
        fr: `🥁 Manche ${room.currentRound}/${room.settings.totalRounds} lancée ! Regardez les cartes des autres !`,
        ma: `🥁 بدات الجولة ${room.currentRound}/${room.settings.totalRounds}! شوفو الكارطات لي فوق ريوس صحابكم!`,
      },
    });

    this.emitRoomState(room);
    this.broadcastPublicRooms();
  }

  scheduleTurn(room) {
    room.turnEndsAt = Date.now() + room.settings.turnSeconds * 1000;
    const current = room.players[room.currentTurnIndex];
    if (current && current.isBot) {
      current.botNextActionAt = Date.now() + 2600;
    }
  }

  advanceTurn(room) {
    if (room.status !== 'playing') return;

    const unguessed = room.players.filter((p) => !p.guessed && (p.connected || p.isBot));
    // End round when everyone guessed, or only 1 player remains in a 3+ player game who already had turns, or all humans guessed!
    const unguessedHumans = unguessed.filter((p) => !p.isBot);
    if (unguessed.length === 0 || (unguessedHumans.length === 0 && room.players.some((p) => !p.isBot))) {
      this.endRound(room);
      return;
    }

    for (let step = 1; step <= room.players.length; step++) {
      const nextIdx = (room.currentTurnIndex + step) % room.players.length;
      const candidate = room.players[nextIdx];
      if (!candidate.guessed && (candidate.connected || candidate.isBot)) {
        room.currentTurnIndex = nextIdx;
        room.activeQuestion = null;
        this.scheduleTurn(room);
        this.emitRoomState(room);
        return;
      }
    }

    this.endRound(room);
  }

  endRound(room) {
    room.activeQuestion = null;
    room.turnEndsAt = null;

    if (room.currentRound >= room.settings.totalRounds) {
      room.status = 'game_over';
      const sorted = [...room.players].sort((a, b) => b.score - a.score);
      const winner = sorted[0];
      this.addFeedItem(room, {
        type: 'winner',
        text: {
          en: `🏆 Mabrouk ${winner?.name}! Champion of the Majlis with ${winner?.score} pts!`,
          fr: `🏆 Mabrouk ${winner?.name} ! Grand Champion avec ${winner?.score} pts !`,
          ma: `🏆 مبروك ${winner?.name}! بطل الجلسة بـ ${winner?.score} نقطة!`,
        },
      });
    } else {
      room.status = 'round_end';
      this.addFeedItem(room, {
        type: 'system',
        text: {
          en: `✨ Round ${room.currentRound} complete! All forehead cards are now revealed.`,
          fr: `✨ Manche ${room.currentRound} terminée ! Toutes les cartes sont dévoilées.`,
          ma: `✨ سالات الجولة ${room.currentRound}! بانت الكارطة ديال كل واحد.`,
        },
      });
    }

    this.emitRoomState(room);
  }

  handleAskQuestion(room, playerToken, rawQuestion) {
    if (room.status !== 'playing') return;
    const player = room.players.find((p) => p.token === playerToken);
    if (!player || player.guessed) return;

    const text = (rawQuestion || '').trim().slice(0, 140);
    if (!text) return;

    const qObj = {
      id: `q-${Date.now()}`,
      askerToken: player.token,
      askerName: player.name,
      askerAvatar: player.avatar,
      text,
      votes: {}, // voterToken -> 'yes' | 'no' | 'maybe' | 'close'
    };

    room.activeQuestion = qObj;
    this.addFeedItem(room, {
      type: 'question',
      questionId: qObj.id,
      playerToken: player.token,
      playerName: player.name,
      playerAvatar: player.avatar,
      text,
      votes: qObj.votes,
    });

    // Give extra breathing time for people to vote if timer is low
    if (room.turnEndsAt && room.turnEndsAt - Date.now() < 15000) {
      room.turnEndsAt = Date.now() + 16000;
    }

    // Bots automatically cast helpful votes after a short human-like delay!
    const targetCard = getCardById(player.cardId);
    room.players
      .filter((p) => p.isBot && p.token !== player.token)
      .forEach((bot, idx) => {
        setTimeout(() => {
          if (room.status !== 'playing' || room.activeQuestion?.id !== qObj.id) return;
          const vote = evaluateBotVote(targetCard, text);
          this.handleVoteQuestion(room, bot.token, qObj.id, vote);
        }, 1100 + idx * 750);
      });

    this.emitRoomState(room);
  }

  handleVoteQuestion(room, voterToken, questionId, vote) {
    if (!['yes', 'no', 'maybe', 'close'].includes(vote)) return;
    const voter = room.players.find((p) => p.token === voterToken);
    if (!voter) return;

    if (room.activeQuestion && room.activeQuestion.id === questionId) {
      if (room.activeQuestion.askerToken === voterToken) return;
      room.activeQuestion.votes[voterToken] = {
        vote,
        voterName: voter.name,
      };
    }

    const feedItem = room.feed.find((f) => f.questionId === questionId);
    if (feedItem) {
      feedItem.votes = {
        ...(feedItem.votes || {}),
        [voterToken]: { vote, voterName: voter.name },
      };
    }

    this.emitRoomState(room);
  }

  handleRevealClue(room, playerToken) {
    if (room.status !== 'playing') return;
    const player = room.players.find((p) => p.token === playerToken);
    if (!player || player.guessed) return;
    const card = getCardById(player.cardId);
    if (!card) return;

    if (player.cluesRevealed < card.clues.en.length) {
      player.cluesRevealed += 1;
      this.emitRoomState(room);
    }
  }

  handleMakeGuess(room, socket, playerToken, rawGuess) {
    if (room.status !== 'playing') return;
    const player = room.players.find((p) => p.token === playerToken);
    if (!player || player.guessed) return;

    const activePlayer = room.players[room.currentTurnIndex];
    const isCurrentTurn = activePlayer?.token === playerToken;

    const guessText = (rawGuess || '').trim().slice(0, 80);
    if (!guessText) return;

    const card = getCardById(player.cardId);
    const result = checkCardGuess(card, guessText);

    if (result.exact) {
      room.guessCounter = (room.guessCounter || 0) + 1;
      player.guessed = true;
      player.guessRank = room.guessCounter;

      // Points: 120 for 1st, 95 for 2nd, 75 for 3rd, etc., minus 15 per clue used (min 35 pts)
      const rankBonus = Math.max(55, 135 - room.guessCounter * 20);
      const cluePenalty = player.cluesRevealed * 15;
      const earned = Math.max(35, rankBonus - cluePenalty);

      player.roundScore = earned;
      player.score += earned;

      this.addFeedItem(room, {
        type: 'correct_guess',
        playerToken: player.token,
        playerName: player.name,
        playerAvatar: player.avatar,
        card,
        earned,
      });

      if (socket) {
        socket.emit('celebrate_guess', { card, earned });
      }

      if (isCurrentTurn) {
        this.advanceTurn(room);
      } else {
        // Check if round should end even on out-of-turn guess
        const unguessedHumans = room.players.filter((p) => !p.isBot && !p.guessed && p.connected);
        const unguessedTotal = room.players.filter((p) => !p.guessed && (p.connected || p.isBot));
        if (unguessedTotal.length === 0 || (unguessedHumans.length === 0 && room.players.some((p) => !p.isBot))) {
          this.endRound(room);
        } else {
          this.emitRoomState(room);
        }
      }
    } else if (result.close) {
      if (socket) {
        socket.emit('close_guess', { guess: guessText });
      }
      this.addFeedItem(room, {
        type: 'close_guess',
        playerToken: player.token,
        playerName: player.name,
        playerAvatar: player.avatar,
        guess: guessText,
      });
      this.emitRoomState(room);
    } else {
      this.addFeedItem(room, {
        type: 'wrong_guess',
        playerToken: player.token,
        playerName: player.name,
        playerAvatar: player.avatar,
        guess: guessText,
      });
      if (isCurrentTurn) {
        this.advanceTurn(room);
      } else {
        this.emitRoomState(room);
      }
    }
  }

  handleChat(room, playerToken, rawMessage) {
    const player = room.players.find((p) => p.token === playerToken);
    if (!player) return;
    const text = (rawMessage || '').trim().slice(0, 180);
    if (!text) return;

    this.addFeedItem(room, {
      type: 'chat',
      playerToken: player.token,
      playerName: player.name,
      playerAvatar: player.avatar,
      text,
    });
    this.emitRoomState(room);
  }

  runBotTurn(room, bot) {
    const card = getCardById(bot.cardId);
    if (!card) {
      this.advanceTurn(room);
      return;
    }

    // Step 0 -> ask a smart question; wait 4.5s for human votes; then either pass or attempt a guess on later turns!
    if (!room.activeQuestion) {
      const botQuestionsByStep = [
        'Am I Moroccan food or something edible? 🍲',
        'Am I a famous Moroccan celebrity or athlete? ⭐',
        `Is my clue related to "${card.clues.en[0].split(' ').slice(0, 4).join(' ')}..."? 🤔`,
      ];

      if (bot.botAskStep < 2) {
        const q = botQuestionsByStep[bot.botAskStep] || botQuestionsByStep[0];
        bot.botAskStep += 1;
        this.handleAskQuestion(room, bot.token, q);
        bot.botNextActionAt = Date.now() + 4500;
        return;
      }

      // On turn 3+, bot has 65% chance of guessing its card correctly, 35% wrong funny Moroccan guess!
      if (Math.random() < 0.65) {
        this.handleMakeGuess(room, null, bot.token, card.names.en);
      } else {
        const sameCat = CARDS.filter((c) => c.category === card.category && c.id !== card.id);
        const wrong = shuffle(sameCat)[0] || CARDS[0];
        this.handleMakeGuess(room, null, bot.token, wrong.names.en);
      }
    } else {
      // Bot already asked its question and got votes -> pass turn smoothly
      this.advanceTurn(room);
    }
  }

  tick() {
    const now = Date.now();
    for (const room of this.rooms.values()) {
      if (room.status !== 'playing') continue;

      const activePlayer = room.players[room.currentTurnIndex];
      if (activePlayer && activePlayer.isBot && activePlayer.botNextActionAt && now >= activePlayer.botNextActionAt) {
        activePlayer.botNextActionAt = now + 5000;
        this.runBotTurn(room, activePlayer);
        continue;
      }

      if (room.turnEndsAt && now >= room.turnEndsAt) {
        this.advanceTurn(room);
      }
    }
  }
}
