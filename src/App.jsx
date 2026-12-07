import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import confetti from 'canvas-confetti';
import { LANGUAGES, t } from './shared/i18n.js';
import { sounds } from './utils/sounds.js';
import Header from './components/Header.jsx';
import HomeScreen from './components/HomeScreen.jsx';
import LobbyScreen from './components/LobbyScreen.jsx';
import GameScreen from './components/GameScreen.jsx';
import DeckModal from './components/DeckModal.jsx';

function getOrCreatePlayerToken() {
  try {
    let tok = sessionStorage.getItem('chnu_ana_token');
    if (!tok) {
      tok = `p-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      sessionStorage.setItem('chnu_ana_token', tok);
    }
    return tok;
  } catch {
    return `p-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('chnu_lang') || 'en');
  const [playerName, setPlayerName] = useState(
    () => localStorage.getItem('chnu_name') || ''
  );
  const [avatar, setAvatar] = useState(
    () => localStorage.getItem('chnu_avatar') || 'tarbouche'
  );
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [playerToken] = useState(getOrCreatePlayerToken);
  const [room, setRoom] = useState(null);
  const [publicRooms, setPublicRooms] = useState([]);
  const [toast, setToast] = useState(null);

  const [showEncyclopedia, setShowEncyclopedia] = useState(false);
  const [showHelper, setShowHelper] = useState(false);
  const [crossedIds, setCrossedIds] = useState(new Set());

  const socketRef = useRef(null);
  const prevTurnTokenRef = useRef(null);
  const prevRoundRef = useRef(0);

  // Extract ?room=XXXX invite code if opened from an invite URL
  const urlRoomParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('room') || ''
      : '';

  useEffect(() => {
    localStorage.setItem('chnu_lang', lang);
    const dir = LANGUAGES.find((l) => l.code === lang)?.dir || 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = lang === 'ma' ? 'ar' : lang;
  }, [lang]);

  useEffect(() => {
    if (playerName) localStorage.setItem('chnu_name', playerName);
  }, [playerName]);

  useEffect(() => {
    localStorage.setItem('chnu_avatar', avatar);
  }, [avatar]);

  const showToast = (msg, variant = 'info') => {
    setToast({ msg, variant });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 3500);
  };

  useEffect(() => {
    // Connect via relative origin so E2B / browser preview proxy works seamlessly without localhost hardcoding!
    const socket = io({
      path: '/socket.io',
      transports: ['websocket', 'polling'],
    });
    socketRef.current = socket;

    socket.on('public_rooms', (list) => {
      setPublicRooms(list || []);
    });

    socket.on('room_state', (nextRoom) => {
      setRoom(nextRoom);

      // Reset elimination sheet on new round
      if (nextRoom.currentRound !== prevRoundRef.current) {
        prevRoundRef.current = nextRoom.currentRound;
        setCrossedIds(new Set());
      }

      // Play gentle Andalusian turn chime when it becomes my turn
      if (
        nextRoom.status === 'playing' &&
        nextRoom.activePlayerToken === playerToken &&
        prevTurnTokenRef.current !== playerToken
      ) {
        sounds.playTurn();
      }
      prevTurnTokenRef.current = nextRoom.activePlayerToken;
    });

    socket.on('celebrate_guess', () => {
      sounds.playWin();
      confetti({
        particleCount: 95,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#F59E0B', '#10B981', '#1D4ED8', '#E11D48'],
      });
    });

    socket.on('close_guess', () => {
      sounds.playPop();
      showToast(t(lang, 'closeGuessToast'), 'warning');
    });

    socket.on('error_toast', ({ message }) => {
      sounds.playWrong();
      showToast(message, 'error');
    });

    return () => {
      socket.disconnect();
    };
  }, [playerToken]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sounds.enabled = next;
    if (next) sounds.playPop();
  };

  const handleCreateRoom = ({ name, avatar: av, quickPlay = false }) => {
    sounds.playPop();
    socketRef.current?.emit('create_room', {
      playerToken,
      name: name || 'Moul Atay',
      avatar: av,
      quickPlay,
    });
  };

  const handleJoinRoom = ({ code, name, avatar: av }) => {
    sounds.playPop();
    socketRef.current?.emit('join_room', {
      code,
      playerToken,
      name: name || 'Guest',
      avatar: av,
    });
  };

  const handleLeaveRoom = () => {
    socketRef.current?.emit('leave_room');
    setRoom(null);
    if (window.location.search.includes('room=')) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const toggleCrossCard = (id) => {
    setCrossedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div
      className={`min-h-screen bg-zellige-pattern text-amber-50 flex flex-col ${
        lang === 'ma' ? 'font-arabic' : 'font-sans'
      }`}
    >
      <Header
        lang={lang}
        setLang={setLang}
        soundEnabled={soundEnabled}
        toggleSound={toggleSound}
        inRoom={Boolean(room)}
        roomCode={room?.code}
        onLeaveRoom={handleLeaveRoom}
        onToggleDeckBrowser={() => setShowEncyclopedia((v) => !v)}
        showingDeckBrowser={showEncyclopedia}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-2xl border font-bold text-sm backdrop-blur-md bg-slate-950/95 border-amber-400 text-amber-200 animate-bounce">
          {toast.msg}
        </div>
      )}

      {/* Main Views */}
      <div className="flex-1">
        {!room ? (
          <HomeScreen
            lang={lang}
            playerName={playerName}
            setPlayerName={setPlayerName}
            avatar={avatar}
            setAvatar={setAvatar}
            publicRooms={publicRooms}
            initialJoinCode={urlRoomParam.toUpperCase()}
            onCreateRoom={handleCreateRoom}
            onJoinRoom={handleJoinRoom}
            onQuickSolo={({ name, avatar: av }) =>
              handleCreateRoom({ name, avatar: av, quickPlay: true })
            }
            onOpenDeck={() => setShowEncyclopedia(true)}
          />
        ) : room.status === 'lobby' ? (
          <LobbyScreen
            lang={lang}
            room={room}
            myToken={playerToken}
            onAddBot={() => {
              sounds.playPop();
              socketRef.current?.emit('add_bot');
            }}
            onRemoveBot={(botToken) => socketRef.current?.emit('remove_bot', { botToken })}
            onUpdateSettings={(patch) => socketRef.current?.emit('update_settings', patch)}
            onStartGame={() => {
              sounds.playTurn();
              socketRef.current?.emit('start_game');
            }}
          />
        ) : (
          <GameScreen
            lang={lang}
            room={room}
            myToken={playerToken}
            onAskQuestion={(text) => {
              sounds.playPop();
              socketRef.current?.emit('ask_question', { text });
            }}
            onVoteQuestion={(questionId, vote) => {
              sounds.playVote();
              socketRef.current?.emit('vote_question', { questionId, vote });
            }}
            onRevealClue={() => {
              sounds.playPop();
              socketRef.current?.emit('reveal_clue');
            }}
            onMakeGuess={(guess) => {
              socketRef.current?.emit('make_guess', { guess });
            }}
            onPassTurn={() => socketRef.current?.emit('pass_turn')}
            onSendChat={(text) => socketRef.current?.emit('send_chat', { text })}
            onNextRound={() => socketRef.current?.emit('next_round')}
            onOpenHelper={() => setShowHelper(true)}
          />
        )}
      </div>

      {/* Modals */}
      {showEncyclopedia && (
        <DeckModal
          lang={lang}
          mode="encyclopedia"
          onClose={() => setShowEncyclopedia(false)}
        />
      )}

      {showHelper && room && (
        <DeckModal
          lang={lang}
          mode="helper"
          activeCategories={room.settings.categories}
          crossedIds={crossedIds}
          onToggleCross={toggleCrossCard}
          onResetCross={() => setCrossedIds(new Set())}
          onSelectQuickGuess={(cardName) => {
            socketRef.current?.emit('make_guess', { guess: cardName });
          }}
          onClose={() => setShowHelper(false)}
        />
      )}
    </div>
  );
}
