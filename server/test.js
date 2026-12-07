import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { Server as SocketIOServer } from 'socket.io';
import { io as createClient } from 'socket.io-client';
import { CARDS, CATEGORIES, checkCardGuess, getCardById, normalizeGuess } from '../src/shared/cards.js';
import { attachSocketHandlers } from './socketHandlers.js';

test('Deck has 60 Moroccan cards across 4 categories', () => {
  assert.equal(CATEGORIES.length, 4);
  assert.equal(CARDS.length, 60);
  for (const cat of ['animals', 'food', 'celebrities', 'objects']) {
    const count = CARDS.filter((c) => c.category === cat).length;
    assert.equal(count, 15, `Expected 15 cards in ${cat}`);
  }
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
  assert.equal(checkCardGuess(getCardById('dizzy-dros'), 'dizzy').exact, true);
});
