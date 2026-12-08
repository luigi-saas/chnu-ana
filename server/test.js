import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { Server as SocketIOServer } from 'socket.io';
import { io as createClient } from 'socket.io-client';
import { CARDS, CATEGORIES, checkCardGuess, getCardById, normalizeGuess } from '../src/shared/cards.js';
import { attachSocketHandlers } from './socketHandlers.js';

test('Deck has 79 Moroccan cards across 5 categories, each with real art', () => {
  assert.equal(CATEGORIES.length, 5);
  assert.equal(CARDS.length, 79);
  for (const cat of CATEGORIES) {
    const count = CARDS.filter((c) => c.category === cat.id).length;
    assert.ok(count >= 13, `Expected at least 13 cards in ${cat.id}, got ${count}`);
  }
  // every card must point at a real photo file
  for (const card of CARDS) {
    assert.ok(card.image, `${card.id} has no image`);
    assert.match(card.image, /^\/cards\/photos\/[a-z0-9-]+\.jpg$/);
  }
  const ids = new Set(CARDS.map((c) => c.id));
  assert.equal(ids.size, CARDS.length, 'card ids must be unique');
});

test('Multilingual & fuzzy guess matching works across English, French, Darija, and typos', () => {
  const tagine = getCardById('chicken-tagine');
  assert.equal(checkCardGuess(tagine, 'Tagine').exact, true);
  assert.equal(checkCardGuess(tagine, 'tajin').exact, true);
  assert.equal(checkCardGuess(tagine, 'طاجين').exact, true);

  const hakimi = getCardById('achraf-hakimi');
  assert.equal(checkCardGuess(hakimi, 'Achraf Hakimi').exact, true);
  assert.equal(checkCardGuess(hakimi, 'hakimy').exact, true);
  assert.equal(checkCardGuess(hakimi, 'أشرف حكيمي').exact, true);
  assert.equal(checkCardGuess(hakimi, 'Berrad').exact, false);
});

test('Real-time multiplayer Forehead secrecy, Question Voting, and Guessing flow', async () => {
  const httpServer = http.createServer();
  const io = new SocketIOServer(httpServer);
  const manager = attachSocketHandlers(io);

  await new Promise((resolve) => httpServer.listen(0, '127.0.0.1', resolve));
  const { port } = httpServer.address();
  const url = `http://127.0.0.1:${port}`;

  const clientA = createClient(url, { transports: ['websocket'] });
  const clientB = createClient(url, { transports: ['websocket'] });

  const waitForState = (client, predicate) =>
    new Promise((resolve) => {
      const handler = (state) => {
        if (!predicate || predicate(state)) {
          client.off('room_state', handler);
          resolve(state);
        }
      };
      client.on('room_state', handler);
    });

  try {
    const lobbyStateA = waitForState(clientA, (s) => s.status === 'lobby');
    clientA.emit('create_room', {
      playerToken: 'tok-A',
      name: 'Kenza',
      avatar: 'star',
    });
    const roomA = await lobbyStateA;
    assert.ok(roomA.code);

    const joinedStateA = waitForState(clientA, (s) => s.players.length === 2);
    const joinedStateB = waitForState(clientB, (s) => s.players.length === 2);
    clientB.emit('join_room', {
      code: roomA.code,
      playerToken: 'tok-B',
      name: 'Youssef',
      avatar: 'lion',
    });
    await Promise.all([joinedStateA, joinedStateB]);

    // Start game and verify anti-cheat forehead card secrecy!
    const playA = waitForState(clientA, (s) => s.status === 'playing');
    const playB = waitForState(clientB, (s) => s.status === 'playing');
    clientA.emit('start_game');
    const [stateA, stateB] = await Promise.all([playA, playB]);

    const meInA = stateA.players.find((p) => p.token === 'tok-A');
    const bInA = stateA.players.find((p) => p.token === 'tok-B');
    const aInB = stateB.players.find((p) => p.token === 'tok-A');
    const meInB = stateB.players.find((p) => p.token === 'tok-B');

    assert.equal(meInA.card, null, 'Player A must NOT see their own unguessed card');
    assert.ok(bInA.card?.id, 'Player A MUST see Player B forehead card');
    assert.equal(meInB.card, null, 'Player B must NOT see their own unguessed card');
    assert.ok(aInB.card?.id, 'Player B MUST see Player A forehead card');

    // Player A asks a question & Player B votes Yes
    const qStateB = waitForState(clientB, (s) => Boolean(s.activeQuestion));
    clientA.emit('ask_question', { text: 'Am I Moroccan food?' });
    const withQuestion = await qStateB;
    assert.equal(withQuestion.activeQuestion.text, 'Am I Moroccan food?');

    const votedStateA = waitForState(
      clientA,
      (s) => s.activeQuestion?.votes?.['tok-B']?.vote === 'yes'
    );
    clientB.emit('vote_question', {
      questionId: withQuestion.activeQuestion.id,
      vote: 'yes',
    });
    const afterVote = await votedStateA;
    assert.equal(afterVote.activeQuestion.votes['tok-B'].vote, 'yes');

    // Player A guesses their actual secret card (known via Player B's view `aInB.card`)
    const guessedA = waitForState(
      clientA,
      (s) => s.players.find((p) => p.token === 'tok-A')?.guessed === true
    );
    clientA.emit('make_guess', { guess: aInB.card.names.en });
    const afterGuessA = await guessedA;
    const updatedA = afterGuessA.players.find((p) => p.token === 'tok-A');
    assert.equal(updatedA.guessed, true);
    assert.ok(updatedA.score > 0);
    assert.equal(updatedA.card.id, aInB.card.id, 'Card revealed to Player A after guessing!');
  } finally {
    clientA.disconnect();
    clientB.disconnect();
    manager.destroy();
    io.close();
    httpServer.close();
  }
});

test('Every card has 3 localized clues and every category has a full art scene', async () => {
  const fs = await import('node:fs');
  const cardArt = fs.readFileSync(new URL('../src/components/CardArt.jsx', import.meta.url), 'utf8');
  const artCases = new Set([...cardArt.matchAll(/case '([a-zA-Z0-9]+)'/g)].map((m) => m[1]));

  for (const card of CARDS) {
    for (const lang of ['en', 'fr', 'ma']) {
      assert.ok(card.names[lang], `${card.id} missing ${lang} name`);
      assert.equal(card.clues[lang].length, 3, `${card.id} needs 3 ${lang} clues`);
    }
    assert.ok(card.aliases.length >= 3, `${card.id} needs aliases`);
    assert.ok(card.palette?.length >= 3, `${card.id} needs a palette`);
    if (!card.image) {
      assert.ok(artCases.has(card.artKey), `${card.id} artKey ${card.artKey} has no SVG scene`);
    }
  }
});

test('Fuzzy guessing never confuses two different cards', () => {
  for (const card of CARDS) {
    for (const other of CARDS) {
      if (other.id === card.id) continue;
      for (const name of [other.names.en, other.names.ma, other.aliases?.[0]]) {
        assert.equal(
          checkCardGuess(card, name).exact,
          false,
          `"${name}" (${other.id}) should not be accepted for ${card.id}`
        );
      }
    }
  }
  // ...but the right answers still land, including typos and Darija script
  assert.equal(checkCardGuess(getCardById('mechoui-lamb'), 'meshwi').exact, true);
  assert.equal(checkCardGuess(getCardById('msemen'), 'meloui').exact, true);
  assert.equal(checkCardGuess(getCardById('hammam-bucket'), 'balta').exact, true);
  assert.equal(checkCardGuess(getCardById('flamingo'), 'flamant rose').exact, true);
  assert.equal(checkCardGuess(getCardById('northern-bald-ibis'), 'ibis').exact, true);
  assert.equal(checkCardGuess(getCardById('hicham-el-guerrouj'), 'guerrouj').exact, true);
  assert.equal(checkCardGuess(getCardById('hicham-el-guerrouj'), 'hicham').exact, true);
});

test('Offline Majlis (static hosting fallback) plays a full round vs bots', async () => {
  const { OfflineMajlis } = await import('../src/lib/offlineGame.js');
  const { getCardById: getCard } = await import('../src/shared/cards.js');

  const states = [];
  const game = new OfflineMajlis({ onState: (s) => states.push(s), viewerToken: 'me' });

  game.createRoom({ playerToken: 'me', name: 'Amina', avatar: 'star', botCount: 2 });
  assert.equal(game.room.status, 'lobby');
  assert.equal(game.room.players.length, 3, 'host + 2 bots');
  assert.equal(states.at(-1).playerCount ?? states.at(-1).players.length, 3);

  game.updateSettings({ categories: ['food', 'animals'], totalRounds: 2, turnSeconds: 30 });
  assert.deepEqual(game.room.settings.categories, ['food', 'animals']);
  assert.equal(game.room.settings.totalRounds, 2);

  game.startRound({ resetMatch: true });
  assert.equal(game.room.status, 'playing');

  // Anti-cheat: my own card must never be exposed in my own state
  const myState = states.at(-1);
  const me = myState.players.find((p) => p.token === 'me');
  assert.equal(me.card, null, 'my unguessed forehead card must stay hidden');
  assert.ok(me.myHiddenMeta?.category, 'but I do see my category');
  assert.equal(myState.viewerToken, 'me');

  // I can see the bots' forehead cards
  const bots = myState.players.filter((p) => p.isBot);
  assert.equal(bots.length, 2);
  assert.ok(bots.every((b) => b.card?.id), 'bots forehead cards are visible to me');

  // Ask a question, my own vote should be rejected (askers do not vote)
  game.askQuestion('me', 'Am I Moroccan food?');
  const qId = game.room.activeQuestion.id;
  game.voteQuestion('me', qId, 'yes');
  assert.equal(game.room.activeQuestion.votes.me, undefined);
  // Bots vote on their own after a delay
  await new Promise((r) => setTimeout(r, 2600));
  assert.ok(Object.keys(game.room.activeQuestion?.votes || {}).length >= 1, 'bots answered the question');

  // Clue reveal
  game.revealClue();
  assert.equal(game.room.players.find((p) => p.token === 'me').cluesRevealed, 1);

  // Guess my own card (the answer is visible on the bots' state? No — it is MY card).
  const myCardId = game.room.players.find((p) => p.token === 'me').cardId;
  const myCard = getCard(myCardId);
  game.makeGuess(myCard.names.en);
  const after = game.room.players.find((p) => p.token === 'me');
  assert.equal(after.guessed, true, 'correct guess is accepted in offline mode');
  assert.ok(after.score > 0);

  // Round can be finished and restarted
  game.endRound();
  assert.ok(['round_end', 'game_over'].includes(game.room.status));
  game.nextRound();
  assert.equal(game.room.status, 'playing');

  game.leaveRoom();
  game.destroy();
});

test('Host-authoritative multiplayer: guest joins, acts, and cannot steal the host action', async () => {
  const { OfflineMajlis } = await import('../src/lib/offlineGame.js');
  const { serializeRoom } = await import('../src/shared/gameCore.js');
  const { getCardById: getCard } = await import('../src/shared/cards.js');

  // ---- HOST publishes every state change (this is what Firebase stores) ----
  const published = [];
  const host = new OfflineMajlis({
    onState: () => {},
    viewerToken: 'host',
    publish: (room) => published.push(room),
  });
  host.hostToken = 'host';
  host.createRoom({ playerToken: 'host', name: 'Kenza', avatar: 'star' });
  host.updateSettings({ isPublic: true, categories: ['food', 'animals'], totalRounds: 2 });

  // Public room is discoverable while in the lobby
  const lobbyRoom = published.at(-1);
  assert.equal(lobbyRoom.settings.isPublic, true, 'room can be published as public');
  assert.equal(lobbyRoom.status, 'lobby');

  // ---- GUEST joins through the host engine (Firebase seat write) ----
  host.addHumanPlayer({ token: 'guest', name: 'Youssef', avatar: 'lion' });
  assert.equal(host.room.players.length, 2);
  assert.equal(host.room.players.find((p) => p.token === 'guest').isBot, false);

  host.addBot();
  host.startRound({ resetMatch: true });
  assert.equal(host.room.status, 'playing');

  // Each viewer only gets their own category, never their own card
  const forHost = serializeRoom(host.room, 'host', getCard);
  const forGuest = serializeRoom(host.room, 'guest', getCard);
  assert.equal(forHost.players.find((p) => p.token === 'host').card, null);
  assert.equal(forGuest.players.find((p) => p.token === 'guest').card, null);
  assert.ok(forHost.players.find((p) => p.token === 'guest').card?.id, 'host sees guest card');
  assert.ok(forGuest.players.find((p) => p.token === 'host').card?.id, 'guest sees host card');

  // ---- Guest actions are applied as the guest ----
  const guestCardId = host.room.players.find((p) => p.token === 'guest').cardId;
  host.askQuestion('guest', 'Am I Moroccan food?');
  assert.equal(host.room.activeQuestion.askerToken, 'guest');
  host.revealClue('guest');
  assert.equal(host.room.players.find((p) => p.token === 'guest').cluesRevealed, 1);

  await new Promise((r) => setTimeout(r, 2600)); // bots answer

  host.makeGuess(getCard(guestCardId).names.en, 'guest');
  const guestAfter = host.room.players.find((p) => p.token === 'guest');
  assert.equal(guestAfter.guessed, true, 'guest guess accepted by host engine');
  assert.ok(guestAfter.score > 0);

  // ---- Guest cannot start the game on the host's behalf ----
  host.endRound();
  const beforeRound = host.room.currentRound;
  host.startRound({ resetMatch: false, requestedToken: 'guest' });
  assert.equal(host.room.currentRound, beforeRound, 'only the host may start a round');

  // ---- Host leaving the table removes the guest seat cleanly ----
  host.removeHumanPlayer('guest');
  assert.equal(host.room.players.some((p) => p.token === 'guest'), false);

  host.destroy();
});

test('Firebase publishing never writes another player\'s forehead card', async () => {
  const { OfflineMajlis } = await import('../src/lib/offlineGame.js');
  const { serializeRoom } = await import('../src/shared/gameCore.js');
  const { getCardById } = await import('../src/shared/cards.js');

  const published = [];
  const engine = new OfflineMajlis({ onState: () => {}, viewerToken: 'host', publish: (r) => published.push(r) });
  engine.createRoom({ playerToken: 'host', name: 'Host', avatar: 'star' });
  engine.addHumanPlayer({ token: 'guest', name: 'Guest', avatar: 'lion' });
  engine.addBot();
  engine.startRound({ resetMatch: true });

  // Mirror what firebaseRealtime.hostRoom writes: one view per human token.
  const room = published.at(-1);
  const views = {};
  room.players.filter((p) => !p.isBot).forEach((p) => {
    views[p.token] = serializeRoom(room, p.token, getCardById);
  });

  assert.ok(views.host && views.guest);
  assert.equal(views.host.players.find((p) => p.token === 'host').card, null, 'host view hides host card');
  assert.equal(views.guest.players.find((p) => p.token === 'guest').card, null, 'guest view hides guest card');
  assert.ok(views.host.players.find((p) => p.token === 'guest').card?.id, 'host may see guest card');
  assert.ok(views.guest.players.find((p) => p.token === 'host').card?.id, 'guest may see host card');

  // The guest's own JSON contains no trace of their card id
  const guestCardId = room.players.find((p) => p.token === 'guest').cardId;
  assert.equal(JSON.stringify(views.guest).includes(guestCardId), false, 'guest payload must not leak own card id');
  engine.destroy();
});

test('Fullscreen mode is wired up with an iOS-safe fallback', async () => {
  const fs = await import('node:fs');
  const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');

  const hook = read('../src/hooks/useFullscreen.js');
  // Standard API + Safari prefix + a CSS fallback for browsers without element
  // fullscreen (iPhone Safari).
  assert.match(hook, /requestFullscreen/);
  assert.match(hook, /webkitRequestFullscreen/);
  assert.match(hook, /chnu-focus-mode/);
  assert.match(hook, /fullscreenchange/);

  const header = read('../src/components/Header.jsx');
  assert.match(header, /onToggleFullscreen/);
  assert.match(header, /aria-pressed/);

  const css = read('../src/index.css');
  assert.match(css, /html\.chnu-focus-mode/);
  assert.match(css, /safe-area-inset/);

  const app = read('../src/App.jsx');
  assert.match(app, /useFullscreen/);
  assert.match(app, /isFullscreen=\{isFullscreen\}/);

  // Labels must exist in all three languages.
  const { t } = await import('../src/shared/i18n.js');
  for (const lang of ['en', 'fr', 'ma']) {
    assert.ok(t(lang, 'enterFullscreen'), `${lang} missing enterFullscreen`);
    assert.ok(t(lang, 'exitFullscreen'), `${lang} missing exitFullscreen`);
  }
});

test('Every online action forwards the player token (pass/guess/clue/chat regression)', async () => {
  // Regression guard: Firebase/host mode runs the engine with `publish` set, which
  // resolves identity ONLY from the requested token. If roomBridge forgets to pass
  // myToken the action is silently dropped — the exact bug where "pass" and
  // "respond" appeared to do nothing in live/online play.
  const fs = await import('node:fs');
  const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
  const bridge = read('../src/lib/roomBridge.js');

  // The local-engine branch must always identify the caller by token. (The
  // guest branch is fine: the socket session is bound to the player already.)
  const localCalls = [
    ['revealClue', 'revealClue(myToken)'],
    ['makeGuess', 'makeGuess(guess, myToken)'],
    ['passTurn', 'passTurn(myToken)'],
    ['sendChat', 'sendChat(text, myToken)'],
    ['askQuestion', 'askQuestion(myToken, text)'],
    ['voteQuestion', 'voteQuestion(myToken, questionId, vote)'],
  ];
  for (const [fn, expected] of localCalls) {
    assert.ok(bridge.includes(`ensureOffline().${expected}`), `roomBridge must call ${fn} with myToken`);
  }

  // And the engine must really move the turn when the token is supplied.
  const { OfflineMajlis } = await import('../src/lib/offlineGame.js');
  const { serializeRoom } = await import('../src/shared/gameCore.js');
  const { getCardById } = await import('../src/shared/cards.js');
  let latest = null;
  const engine = new OfflineMajlis({
    viewerToken: 'p1',
    hostToken: 'p1',
    publish: (room) => { latest = serializeRoom(room, 'p1', getCardById); },
    onState() {},
  });
  engine.createRoom({ playerToken: 'p1', name: 'Amina', avatar: 'tarbouche', botCount: 2 });
  engine.startRound({ resetMatch: true });

  const before = latest.activePlayerToken;
  engine.passTurn(before);
  assert.notEqual(latest.activePlayerToken, before, 'pass with a token must move the turn');

  // A question left open when the turn ends keeps its tally in the feed.
  const currentToken = latest.activePlayerToken;
  engine.askQuestion(currentToken, 'Am I edible?');
  const questionId = latest.activeQuestion.id;
  const voterToken = latest.players.find((p) => p.token !== currentToken).token;
  engine.voteQuestion(voterToken, questionId, 'yes');
  assert.equal(latest.activeQuestion.votes[voterToken]?.vote, 'yes', 'a real player token must be able to respond');

  engine.passTurn(currentToken);
  const feedItem = latest.feed.find((f) => f.questionId === questionId);
  assert.equal(feedItem.settled, true, 'the open question is settled when the turn ends');
  assert.equal(feedItem.votes[voterToken]?.vote, 'yes', 'votes survive the turn change');
  engine.destroy();
});

test('Live show mode (SAYS Challenge style): penalty, forfeits, yes/no answers', async () => {
  const fs = await import('node:fs');
  const read = (p) => fs.readFileSync(new URL(p, import.meta.url), 'utf8');

  // The lobby must let the host switch the show on and pick the penalty.
  const lobby = read('../src/components/LobbyScreen.jsx');
  assert.match(lobby, /showMode: !room\.settings\.showMode/);
  assert.match(lobby, /penaltyPoints:/);
  assert.match(lobby, /showModeLabel/);

  // The live screen shows the LIVE badge, the hot seat, and yes/no-only voting.
  const screen = read('../src/components/GameScreen.jsx');
  assert.match(screen, /const showMode = !!room\.settings\?\.showMode/);
  assert.match(screen, /onAir/);
  assert.match(screen, /contestant/);
  assert.match(screen, /forfeitTitle/);
  assert.match(screen, /voteOptions\.map/);

  // Strings exist in every language.
  const { t } = await import('../src/shared/i18n.js');
  for (const lang of ['en', 'fr', 'ma']) {
    for (const key of ['showModeLabel', 'showModeHint', 'penaltyLabel', 'forfeitTitle', 'forfeitSubtitle', 'onAir', 'contestant', 'watching', 'penaltyApplied']) {
      assert.ok(t(lang, key), `${lang} missing ${key}`);
    }
  }

  // Engine: unguessed players are penalised, get a forfeit, and never go negative.
  const { OfflineMajlis } = await import('../src/lib/offlineGame.js');
  const { serializeRoom } = await import('../src/shared/gameCore.js');
  const { getCardById } = await import('../src/shared/cards.js');
  let latest = null;
  const engine = new OfflineMajlis({
    viewerToken: 'me',
    hostToken: 'me',
    publish: (room) => { latest = serializeRoom(room, 'me', getCardById); },
    onState() {},
  });
  engine.createRoom({ playerToken: 'me', name: 'Amina', avatar: 'star', botCount: 3 });
  engine.updateSettings({ showMode: true, penaltyPoints: 10 });
  assert.equal(latest.settings.showMode, true);
  assert.equal(latest.settings.penaltyPoints, 10);

  engine.startRound({ resetMatch: true });
  engine.endRound();

  const unguessed = latest.players.filter((p) => !p.guessed);
  assert.ok(unguessed.length > 0, 'someone should still be unguessed');
  for (const p of unguessed) {
    assert.equal(p.penalty, 10, 'each unguessed player takes the penalty');
    assert.ok(p.forfeit, 'each unguessed player gets a forfeit');
    assert.ok(p.forfeit.en && p.forfeit.fr && p.forfeit.ma, 'forfeit is trilingual');
    assert.ok(p.score >= 0, 'scores never go negative');
  }
  // Forfeits are distinct within a round.
  const forfeits = unguessed.map((p) => p.forfeit.en);
  assert.equal(new Set(forfeits).size, forfeits.length, 'forfeits are not repeated in a round');

  engine.destroy();

  // Settings only change in the lobby, so check the default (non-show) room fresh.
  const plainState = [];
  const plainEngine = new OfflineMajlis({
    viewerToken: 'me',
    hostToken: 'me',
    publish: (room) => { plainState.push(serializeRoom(room, 'me', getCardById)); },
    onState() {},
  });
  plainEngine.createRoom({ playerToken: 'me', name: 'Amina', avatar: 'star', botCount: 3 });
  assert.equal(plainState.at(-1).settings.showMode, false, 'show mode is off by default');
  plainEngine.startRound({ resetMatch: true });
  plainEngine.endRound();
  assert.ok(plainState.at(-1).players.every((p) => p.penalty === 0), 'no penalty outside show mode');

  plainEngine.destroy();
});
