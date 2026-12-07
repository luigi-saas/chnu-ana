import { GameManager } from './gameManager.js';

export function attachSocketHandlers(io) {
  const manager = new GameManager(io);

  io.on('connection', (socket) => {
    socket.emit('public_rooms', manager.getPublicRooms());

    socket.on('get_public_rooms', () => {
      socket.emit('public_rooms', manager.getPublicRooms());
    });

    socket.on('create_room', (payload = {}) => {
      manager.createRoom(socket, payload);
    });

    socket.on('join_room', (payload = {}) => {
      manager.joinRoom(socket, payload);
    });

    socket.on('leave_room', () => {
      manager.leaveCurrentRoom(socket);
    });

    socket.on('add_bot', () => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room || room.hostToken !== mapping.playerToken) return;
      manager.addBotToRoom(room);
    });

    socket.on('remove_bot', ({ botToken } = {}) => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room || room.hostToken !== mapping.playerToken) return;
      manager.removeBotFromRoom(room, botToken);
    });

    socket.on('update_settings', (patch = {}) => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room || room.hostToken !== mapping.playerToken) return;
      manager.updateSettings(room, patch);
    });

    socket.on('start_game', () => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room || room.hostToken !== mapping.playerToken) return;
      manager.startRound(room, true);
    });

    socket.on('next_round', () => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room || room.hostToken !== mapping.playerToken) return;
      if (room.status === 'round_end') {
        manager.startRound(room, false);
      } else if (room.status === 'game_over') {
        manager.startRound(room, true);
      }
    });

    socket.on('ask_question', ({ text } = {}) => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room) return;
      manager.handleAskQuestion(room, mapping.playerToken, text);
    });

    socket.on('vote_question', ({ questionId, vote } = {}) => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room) return;
      manager.handleVoteQuestion(room, mapping.playerToken, questionId, vote);
    });

    socket.on('reveal_clue', () => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room) return;
      manager.handleRevealClue(room, mapping.playerToken);
    });

    socket.on('make_guess', ({ guess } = {}) => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room) return;
      manager.handleMakeGuess(room, socket, mapping.playerToken, guess);
    });

    socket.on('pass_turn', () => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room) return;
      const activePlayer = room.players[room.currentTurnIndex];
      if (activePlayer?.token === mapping.playerToken) {
        manager.advanceTurn(room);
      }
    });

    socket.on('send_chat', ({ text } = {}) => {
      const mapping = manager.socketToRoom.get(socket.id);
      if (!mapping) return;
      const room = manager.rooms.get(mapping.code);
      if (!room) return;
      manager.handleChat(room, mapping.playerToken, text);
    });

    socket.on('disconnect', () => {
      manager.handleDisconnect(socket);
    });
  });

  return manager;
}
