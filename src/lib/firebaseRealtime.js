// ============================================================================
// Firebase Realtime Database backend
// ----------------------------------------------------------------------------
// Lets the game run real multiplayer rooms on *static* hosting (Vercel,
// Netlify, GitHub Pages) with no game server at all.
//
// How it works — "host-authoritative" model:
//   • The player who creates the room is the HOST. Their browser runs the
//     existing Majlis engine and writes the full room state to
//       /rooms/{CODE}
//   • Guests join by writing their seat to
//       /rooms/{CODE}/players/{token}   and
//       /rooms/{CODE}/actions/{pushId}  (questions, votes, clues, guesses…)
//   • The host consumes the action queue, applies each action to the engine
//     and republishes the room. Guests only ever read the published room.
//   • Because state lives in the database, public rooms are discoverable:
//     /rooms is queried for `isPublic === true && status === 'lobby'`.
//
// Guests receive a redacted view (their own forehead card stays hidden) via
// the same `serializeRoom()` used by the Node server.
// ============================================================================

import { firebaseConfig, isFirebaseConfigured } from './firebaseConfig.js';
import { serializeRoom } from '../shared/gameCore.js';
import { getCardById } from '../shared/cards.js';

export { isFirebaseConfigured };

const ROOMS = 'rooms';
const PRESENCE_TTL_MS = 45_000;

// The Firebase SDK is ~180 kB, so it is only imported when a database URL is
// actually configured. Static solo play never pays for it.
let sdk = null;
let db = null;

async function loadSdk() {
  if (sdk) return sdk;
  const [appMod, dbMod] = await Promise.all([import('firebase/app'), import('firebase/database')]);
  const app = appMod.getApps().length ? appMod.getApps()[0] : appMod.initializeApp(firebaseConfig);
  sdk = { ...appMod, ...dbMod, app };
  return sdk;
}

async function ensureDb() {
  if (!isFirebaseConfigured()) return null;
  if (!db) {
    const s = await loadSdk();
    db = s.getDatabase(s.app);
  }
  return db;
}

const roomPath = (code) => `${ROOMS}/${String(code).toUpperCase()}`;
const actionPath = (code) => `${roomPath(code)}/actions`;
const presencePath = (code, token) => `${roomPath(code)}/presence/${token}`;

// ---------------------------------------------------------------------------
// Public room discovery
// ---------------------------------------------------------------------------

/** Rooms that are public, still in the lobby, and not full. */
export async function fetchPublicRooms(limitTo = 25) {
  const database = await ensureDb();
  if (!database) return [];
  const { ref, get } = sdk;
  try {
    const snap = await get(ref(database, ROOMS));
    const data = snap.val() || {};
    const now = Date.now();
    return Object.values(data)
      .filter((room) => {
        if (!room || room.status !== 'lobby' || !room.isPublic) return false;
        const seats = Object.values(room.players || {});
        const alive = seats.filter((p) => p && (p.isBot || now - (p.lastSeen || 0) < PRESENCE_TTL_MS));
        return alive.length > 0 && seats.length < 8;
      })
      .map((room) => {
        const seats = Object.values(room.players || {});
        const host = seats.find((p) => p && p.token === room.hostToken) || seats[0] || {};
        return {
          code: room.code,
          hostName: host.name || 'Riad Host',
          hostAvatar: host.avatar || 'tarbouche',
          playerCount: seats.length,
          maxPlayers: 8,
          rounds: room.settings?.totalRounds || 3,
          source: 'firebase',
        };
      })
      .slice(0, limitTo);
  } catch (err) {
    console.warn('[firebase] public rooms unavailable:', err?.message);
    return [];
  }
}

// ---------------------------------------------------------------------------
// HOST: publish + listen for guest actions
// ---------------------------------------------------------------------------

/**
 * Publish a room as its authoritative host.
 * @returns cleanup function that removes/abandons the room.
 */
export async function hostRoom({ code, hostToken, engine, onGuestJoin, onGuestLeave, onError }) {
  const database = await ensureDb();
  if (!database) throw new Error('Firebase is not configured');
  const { ref, set, update, remove, onValue, onDisconnect: onDisc, serverTimestamp: ts } = sdk;

  let closed = false;
  const cleanups = [];

  // 1. Engine → database.
  //    Anti-cheat: we never publish a single shared snapshot, because that
  //    would expose every player's forehead card. Instead each human gets a
  //    personalised view at /views/{token}; a player only reads their own.
  engine.publish = (rawRoom) => {
    if (closed) return;
    const room = { ...rawRoom, usedCardIds: [...(rawRoom.usedCardIds || [])] };
    const seats = {};
    const views = {};
    room.players.forEach((p) => {
      seats[p.token] = {
        token: p.token,
        name: p.name,
        avatar: p.avatar,
        isBot: Boolean(p.isBot),
        lastSeen: p.isBot ? Date.now() : p.lastSeen || Date.now(),
      };
      if (!p.isBot) {
        views[p.token] = serializeRoom(room, p.token, getCardById);
      }
    });

    set(ref(database, roomPath(code)), {
      code: room.code,
      hostToken: room.hostToken,
      status: room.status,
      isPublic: Boolean(room.settings?.isPublic),
      currentRound: room.currentRound,
      totalRounds: room.settings?.totalRounds || 3,
      settings: room.settings,
      updatedAt: ts(),
      players: seats,
      views,
    }).catch((err) => {
      const msg = String(err?.message || err);
      console.warn('[firebase] publish failed:', msg);
      if (/permission/i.test(msg)) onError?.('permission');
      else onError?.(msg);
    });
  };

  // 2. Guest seats → host engine
  const seatsRef = ref(database, `${roomPath(code)}/players`);
  cleanups.push(
    onValue(seatsRef, (snap) => {
      if (closed) return;
      const seats = snap.val() || {};
      const engineTokens = new Set(engine.room?.players.map((p) => p.token));
      for (const [token, seat] of Object.entries(seats)) {
        if (!seat || seat.isBot) continue;
        if (!engineTokens.has(token)) {
          engine.addHumanPlayer({ token, name: seat.name, avatar: seat.avatar });
          onGuestJoin?.({ token, name: seat.name, avatar: seat.avatar });
        }
      }
      // Guests that left the table
      if (engine.room) {
        for (const p of [...engine.room.players]) {
          if (p.isBot || p.token === hostToken) continue;
          if (!seats[p.token]) {
            engine.removeHumanPlayer(p.token);
            onGuestLeave?.(p.token);
          }
        }
      }
    })
  );

  // 3. Action queue → host engine
  const actionsRef = ref(database, actionPath(code));
  cleanups.push(
    onValue(actionsRef, (snap) => {
      if (closed || !engine.room) return;
      const actions = snap.val() || {};
      Object.entries(actions).forEach(([id, action]) => {
        if (action) applyAction(engine, action);
        remove(ref(database, `${actionPath(code)}/${id}`)).catch(() => {});
      });
    })
  );

  const cleanup = () => {
    closed = true;
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* noop */
      }
    });
    if (engine.publish) engine.publish = null;
    remove(ref(database, roomPath(code))).catch(() => {});
  };

  // Host disappearing closes the room (guests get a "room closed" state).
  const hostPresence = ref(database, presencePath(code, hostToken));
  set(hostPresence, { at: ts() }).catch(() => {});
  onDisc(hostPresence).remove().catch(() => {});

  // 4. Initial publish
  if (engine.room) engine.publish(engine.room);

  return cleanup;
}

// ---------------------------------------------------------------------------
// GUEST: join a room, submit actions, watch state
// ---------------------------------------------------------------------------

export async function joinRoomAsGuest({ code, playerToken, name, avatar, onChange, onClosed }) {
  const database = await ensureDb();
  if (!database) return { error: 'not_configured' };
  const {
    ref,
    set,
    update,
    remove,
    get,
    onValue,
    onDisconnect: onDisc,
    push,
    serverTimestamp: ts,
  } = sdk;

  let closed = false;
  const cleanups = [];
  const upper = String(code).toUpperCase();

  const begin = async () => {
    const roomSnap = await get(ref(database, roomPath(upper)));
    const room = roomSnap.val();
    if (!room) return { error: 'not_found' };
    if (room.status !== 'lobby') return { error: 'in_progress' };
    const seats = room.players || {};
    if (Object.keys(seats).length >= 8) return { error: 'full' };
    return { ok: true, room };
  };

  const seatRef = ref(database, `${roomPath(upper)}/players/${playerToken}`);

  const send = async (action) => {
    if (closed) return;
    await push(ref(database, actionPath(upper)), {
      ...action,
      playerToken,
      createdAt: ts(),
      expiresAt: Date.now() + 60_000,
    }).catch(() => {});
  };

  const api = {
    error: null,
    changeName(nextName) {
      update(seatRef, { name: nextName }).catch(() => {});
    },
    createRoomFromState(state) {
      onChange?.(state);
    },
    askQuestion: (text) => send({ type: 'ask', text }),
    voteQuestion: (questionId, vote) => send({ type: 'vote', questionId, vote }),
    revealClue: () => send({ type: 'clue' }),
    makeGuess: (guess) => send({ type: 'guess', guess }),
    passTurn: () => send({ type: 'pass' }),
    sendChat: (text) => send({ type: 'chat', text }),
    leave() {
      if (closed) return;
      closed = true;
      cleanups.forEach((fn) => {
        try {
          fn();
        } catch {
          /* noop */
        }
      });
      onDisc(seatRef).cancel().catch(() => {});
      remove(seatRef).catch(() => {});
    },
  };

  begin().then((result) => {
    if (result.error) {
      api.error = result.error;
      onChange?.(null, result.error);
      return;
    }

    // Take a seat
    set(seatRef, {
      token: playerToken,
      name: name || 'Guest',
      avatar: avatar || 'star',
      isBot: false,
      lastSeen: Date.now(),
    }).catch(() => {});
    onDisc(seatRef).remove().catch(() => {});

    // Heartbeat so the host can spot ghosts
    const heartbeat = setInterval(() => {
      if (closed) return;
      update(seatRef, { lastSeen: Date.now() }).catch(() => {});
    }, 20_000);
    cleanups.push(() => clearInterval(heartbeat));

    // The guest subscribes only to their own personalised view. Even if a
    // cheater opened devtools, other players' cards were never written here.
    const viewRef = ref(database, `${roomPath(upper)}/views/${playerToken}`);
    cleanups.push(
      onValue(viewRef, (snap) => {
        if (closed) return;
        const view = snap.val();
        if (view) onChange?.({ ...view, viewerToken: playerToken });
      })
    );

    // Room lifecycle: host closed / game moved on
    const statusRef = ref(database, `${roomPath(upper)}/status`);
    cleanups.push(
      onValue(statusRef, (snap) => {
        if (closed) return;
        if (!snap.exists()) onClosed?.();
      })
    );
  });

  return api;
}

// ---------------------------------------------------------------------------
// Shared action application (host side)
// ---------------------------------------------------------------------------

function applyAction(engine, action) {
  if (!engine?.room || !action) return;
  const token = action.playerToken;
  if (!token) return;
  if (!engine.room.players.some((p) => p.token === token)) return;

  switch (action.type) {
    case 'ask':
      engine.askQuestion(token, action.text);
      break;
    case 'vote':
      engine.voteQuestion(token, action.questionId, action.vote);
      break;
    case 'clue':
      engine.revealClue(token);
      break;
    case 'guess':
      engine.makeGuess(action.guess, token);
      break;
    case 'pass':
      engine.passTurn(token);
      break;
    case 'chat':
      engine.sendChat(action.text, token);
      break;
    default:
      break;
  }
}
