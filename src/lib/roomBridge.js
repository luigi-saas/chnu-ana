// ============================================================================
// Room bridge — one API for the UI, three possible backends:
//   • 'firebase' : Realtime Database rooms (multiplayer on static hosting)
//   • 'online'   : a real Socket.IO server (self-hosted multiplayer)
//   • 'offline'  : in-browser Majlis vs bots (no backend at all)
// ============================================================================

import { io } from 'socket.io-client';
import { OfflineMajlis } from './offlineGame.js';
import {
  fetchPublicRooms,
  hostRoom,
  isFirebaseConfigured,
  joinRoomAsGuest,
} from './firebaseRealtime.js';
import { firebaseConfig, firebaseConfigIssue } from './firebaseConfig.js';

export const CONNECTION = {
  CONNECTING: 'connecting',
  FIREBASE: 'firebase',
  ONLINE: 'online',
  OFFLINE: 'offline',
};

export function createRoomBridge({ onState, onPublicRooms, onEvent, onConnectionChange }) {
  let socket = null;
  let offline = null;
  let connection = CONNECTION.CONNECTING;
  let publicRoomsTimer = null;
  let myToken = null;
  let firebaseCleanup = null;   // host: teardown for the published room
  let guestSession = null;      // guest: api from firebaseRealtime
  let lastSettings = null;      // remember lobby settings for publishing

  const setConnection = (next) => {
    if (connection === next) return;
    const previous = connection;
    connection = next;
    onConnectionChange?.(next, { previous });
  };

  const handleOfflineState = (state) => {
    if (state?.celebrate) onEvent?.('celebrate_guess', state.celebrate);
    if (state?.closeGuess) onEvent?.('close_guess', state.closeGuess);
    if (state?.wrongGuess) onEvent?.('wrong_guess', state.wrongGuess);
    onState?.(state);
  };

  const ensureOffline = () => {
    if (!offline) offline = new OfflineMajlis({ onState: handleOfflineState, viewerToken: myToken });
    return offline;
  };

  const usingFirebase = () => connection === CONNECTION.FIREBASE && isFirebaseConfigured();

  /** Host a room in Firebase, driving the same engine the solo mode uses. */
  const hostInFirebase = (engine) => {
    if (firebaseCleanup) {
      firebaseCleanup();
      firebaseCleanup = null;
    }
    engine.publish = null;
    hostRoom({
      code: engine.room.code,
      hostToken: myToken,
      engine,
      onGuestJoin: () => onEvent?.('guest_joined', {}),
      onGuestLeave: () => onEvent?.('guest_left', {}),
      onError: (kind) =>
        onEvent?.('firebase_error', {
          message:
            kind === 'permission'
              ? 'Firebase rejected the write — check your Realtime Database rules for /rooms.'
              : `Firebase error: ${kind}`,
        }),
    })
      .then((cleanup) => {
        firebaseCleanup = cleanup;
      })
      .catch((err) => console.warn('[firebase] hosting failed:', err?.message));
  };

  // ---------------------------------------------------------------- connect

  // Probe the game server before opening a socket. Static hosts answer
  // /api/health with their SPA index.html, so this cleanly avoids the
  // "WebSocket connection failed" noise on Vercel / Netlify / Pages.
  const probeServer = async () => {
    try {
      const res = await fetch('/api/health', { headers: { accept: 'application/json' } });
      if (!res.ok) return false;
      if (!(res.headers.get('content-type') || '').includes('json')) return false;
      const data = await res.json();
      return data?.ok === true;
    } catch {
      return false;
    }
  };

  const connectOnline = () => {
    socket = io({
      path: '/socket.io',
      transports: ['websocket', 'polling'],
      reconnection: false,
      timeout: 5000,
    });

    socket.on('connect', () => setConnection(CONNECTION.ONLINE));
    socket.on('connect_error', () => {
      if (connection !== CONNECTION.ONLINE) setConnection(CONNECTION.OFFLINE);
    });
    socket.on('disconnect', (reason) => {
      if (reason === 'transport close' || reason === 'ping timeout' || reason === 'io server disconnect') {
        if (connection === CONNECTION.ONLINE) setConnection(CONNECTION.OFFLINE);
      }
    });

    socket.on('room_state', (state) => onState?.(state));
    socket.on('public_rooms', (list) => onPublicRooms?.(list || []));

    ['celebrate_guess', 'close_guess', 'wrong_guess', 'error_toast'].forEach((event) => {
      socket.on(event, (payload) => onEvent?.(event, payload));
    });
  };

  let settled = false;
  const settle = (mode) => {
    if (settled) return;
    settled = true;
    setConnection(mode);
  };

  // Backend priority: Socket.IO server → Firebase → offline bots.
  const boot = async () => {
    if (await probeServer()) {
      connectOnline();
      return;
    }
    if (isFirebaseConfigured()) {
      settle(CONNECTION.FIREBASE);
      fetchPublicRooms().then((rooms) => onPublicRooms?.(rooms || []));
      return;
    }
    settle(CONNECTION.OFFLINE);
  };
  boot();

  // Safety net: never leave the UI stuck in "connecting".
  const settleTimer = setTimeout(() => {
    if (!settled) settle(connection === CONNECTION.ONLINE ? CONNECTION.ONLINE : CONNECTION.OFFLINE);
  }, 6000);

  // Public rooms: pulled from Firebase, or pushed by the Socket.IO server.
  publicRoomsTimer = setInterval(() => {
    if (connection === CONNECTION.ONLINE && socket?.connected) socket.emit('get_public_rooms');
    if (usingFirebase()) fetchPublicRooms().then((rooms) => onPublicRooms?.(rooms || []));
  }, 15000);

  // ---------------------------------------------------------------- commands

  const emit = (event, payload) => {
    if (connection === CONNECTION.ONLINE && socket?.connected) {
      socket.emit(event, payload);
      return true;
    }
    if (connection === CONNECTION.CONNECTING && socket?.connected) {
      socket.emit(event, payload);
      return false;
    }
    return false;
  };

  return {
    get connection() {
      return connection;
    },
    get isOffline() {
      return connection === CONNECTION.OFFLINE;
    },
    get isMultiplayer() {
      return connection === CONNECTION.FIREBASE || connection === CONNECTION.ONLINE;
    },
    get firebaseIssue() {
      return firebaseConfigIssue();
    },
    get firebaseProject() {
      return firebaseConfig.projectId || (firebaseConfig.databaseURL || '').split('//')[1]?.split('.')[0] || null;
    },

    createRoom({ playerToken, name, avatar, quickPlay = false }) {
      if (emit('create_room', { playerToken, name, avatar, quickPlay })) return;
      myToken = playerToken;
      const engine = ensureOffline();
      engine.viewerToken = myToken;
      engine.createRoom({ playerToken, name, avatar, quickPlay, botCount: quickPlay ? 2 : 0 });
      // Firebase: publish this room so friends can join and it can go public.
      if (usingFirebase() && engine.room) hostInFirebase(engine);
    },

    joinRoom({ code, playerToken, name, avatar }) {
      if (connection === CONNECTION.ONLINE && socket?.connected) {
        socket.emit('join_room', { code, playerToken, name, avatar });
        return;
      }
      if (usingFirebase()) {
        myToken = playerToken;
        guestSession?.leave();
        joinRoomAsGuest({
          code,
          playerToken,
          name,
          avatar,
          onChange: (state, error) => {
            if (error) {
              onEvent?.('join_error', { code: error });
              return;
            }
            if (state) onState?.(state);
          },
          onClosed: () => {
            onEvent?.('room_closed', {});
            guestSession = null;
            onState?.(null);
          },
        })
          .then((session) => {
            guestSession = session;
          })
          .catch((err) => onEvent?.('join_error', { code: err?.message }));
        return;
      }
      onEvent?.('offline_join_blocked', {});
    },

    leaveRoom() {
      emit('leave_room');
      if (guestSession) {
        guestSession.leave();
        guestSession = null;
      }
      if (firebaseCleanup) {
        firebaseCleanup();
        firebaseCleanup = null;
      }
      offline?.leaveRoom();
    },

    addBot() {
      if (emit('add_bot')) return;
      ensureOffline().addBot();
    },

    removeBot(botToken) {
      if (emit('remove_bot', { botToken })) return;
      ensureOffline().removeBot(botToken);
    },

    updateSettings(patch) {
      if (emit('update_settings', patch)) return;
      lastSettings = { ...(lastSettings || {}), ...patch };
      ensureOffline().updateSettings(patch);
    },

    startGame() {
      if (emit('start_game')) return;
      ensureOffline().startRound({ resetMatch: true });
    },

    nextRound() {
      if (emit('next_round')) return;
      ensureOffline().nextRound();
    },

    askQuestion(text) {
      if (emit('ask_question', { text })) return;
      if (guestSession) return guestSession.askQuestion(text);
      ensureOffline().askQuestion(myToken, text);
    },

    voteQuestion(questionId, vote) {
      if (emit('vote_question', { questionId, vote })) return;
      if (guestSession) return guestSession.voteQuestion(questionId, vote);
      ensureOffline().voteQuestion(myToken, questionId, vote);
    },

    revealClue() {
      if (emit('reveal_clue')) return;
      if (guestSession) return guestSession.revealClue();
      ensureOffline().revealClue(myToken);
    },

    makeGuess(guess) {
      if (emit('make_guess', { guess })) return;
      if (guestSession) return guestSession.makeGuess(guess);
      ensureOffline().makeGuess(guess, myToken);
    },

    passTurn() {
      if (emit('pass_turn')) return;
      if (guestSession) return guestSession.passTurn();
      ensureOffline().passTurn(myToken);
    },

    sendChat(text) {
      if (emit('send_chat', { text })) return;
      if (guestSession) return guestSession.sendChat(text);
      ensureOffline().sendChat(text, myToken);
    },

    refreshPublicRooms() {
      if (usingFirebase()) {
        fetchPublicRooms().then((rooms) => onPublicRooms?.(rooms || []));
      } else if (connection === CONNECTION.ONLINE && socket?.connected) {
        socket.emit('get_public_rooms');
      }
    },

    destroy() {
      clearTimeout(settleTimer);
      clearInterval(publicRoomsTimer);
      guestSession?.leave();
      if (firebaseCleanup) firebaseCleanup();
      socket?.disconnect();
      offline?.destroy();
    },
  };
}
