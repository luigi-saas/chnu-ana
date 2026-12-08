// ============================================================================
// Room bridge — one API for the UI, two possible backends:
//   • 'online'  : a real Socket.IO server (multiplayer across devices)
//   • 'offline' : in-browser Majlis vs bots (works on static hosting / Vercel)
// ============================================================================

import { io } from 'socket.io-client';
import { OfflineMajlis } from './offlineGame.js';

export const CONNECTION = {
  CONNECTING: 'connecting',
  ONLINE: 'online',
  OFFLINE: 'offline',
};

export function createRoomBridge({ onState, onPublicRooms, onEvent, onConnectionChange }) {
  let socket = null;
  let offline = null;
  let connection = CONNECTION.CONNECTING;
  let publicRoomsTimer = null;
  let myToken = null;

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

  probeServer().then((hasServer) => {
    if (hasServer) connectOnline();
    else settle(CONNECTION.OFFLINE);
  });

  // Safety net: never leave the UI stuck in "connecting".
  const settleTimer = setTimeout(() => {
    if (!settled) settle(connection === CONNECTION.ONLINE ? CONNECTION.ONLINE : CONNECTION.OFFLINE);
  }, 6000);

  // Public rooms only exist online; poll as a fallback alongside server pushes.
  publicRoomsTimer = setInterval(() => {
    if (connection === CONNECTION.ONLINE && socket?.connected) socket.emit('get_public_rooms');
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
      return connection !== CONNECTION.ONLINE;
    },

    createRoom({ playerToken, name, avatar, quickPlay = false }) {
      if (emit('create_room', { playerToken, name, avatar, quickPlay })) return;
      myToken = playerToken;
      ensureOffline().viewerToken = myToken;
      ensureOffline().createRoom({ playerToken, name, avatar, quickPlay, botCount: quickPlay ? 2 : 0 });
    },

    joinRoom({ code, playerToken, name, avatar }) {
      if (connection === CONNECTION.ONLINE && socket?.connected) {
        socket.emit('join_room', { code, playerToken, name, avatar });
        return;
      }
      if (connection === CONNECTION.CONNECTING) {
        onEvent?.('offline_join_blocked', {});
        return;
      }
      onEvent?.('offline_join_blocked', {});
    },

    leaveRoom() {
      emit('leave_room');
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
      ensureOffline().askQuestion(myToken, text);
    },

    voteQuestion(questionId, vote) {
      if (emit('vote_question', { questionId, vote })) return;
      ensureOffline().voteQuestion(myToken, questionId, vote);
    },

    revealClue() {
      if (emit('reveal_clue')) return;
      ensureOffline().revealClue();
    },

    makeGuess(guess) {
      if (emit('make_guess', { guess })) return;
      ensureOffline().makeGuess(guess);
    },

    passTurn() {
      if (emit('pass_turn')) return;
      ensureOffline().passTurn();
    },

    sendChat(text) {
      if (emit('send_chat', { text })) return;
      ensureOffline().sendChat(text);
    },

    destroy() {
      clearTimeout(settleTimer);
      clearInterval(publicRoomsTimer);
      socket?.disconnect();
      offline?.destroy();
    },
  };
}
