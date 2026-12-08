import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { createRoomBridge, CONNECTION } from './lib/roomBridge.js';
import { LANGUAGES, t } from './shared/i18n.js';
import { sounds } from './utils/sounds.js';
import Header from './components/Header.jsx';
import HomeScreen from './components/HomeScreen.jsx';
import LobbyScreen from './components/LobbyScreen.jsx';
import GameScreen from './components/GameScreen.jsx';
import DeckModal from './components/DeckModal.jsx';
import { useFullscreen } from './hooks/useFullscreen.js';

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
  const [soundEnabled, setSoundEnabled] = useState(
    () => localStorage.getItem('chnu_sound') !== 'off'
  );
  const [musicEnabled, setMusicEnabled] = useState(
    () => localStorage.getItem('chnu_music') !== 'off'
  );

  const [playerToken] = useState(getOrCreatePlayerToken);
  const [room, setRoom] = useState(null);
  const [publicRooms, setPublicRooms] = useState([]);
  const [toast, setToast] = useState(null);

  const [showEncyclopedia, setShowEncyclopedia] = useState(false);
  const [showHelper, setShowHelper] = useState(false);
  const [crossedIds, setCrossedIds] = useState(new Set());

  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen();

  const bridgeRef = useRef(null);
  const [connection, setConnection] = useState(CONNECTION.CONNECTING);
  const [firebaseIssue, setFirebaseIssue] = useState(null);
  const prevTurnTokenRef = useRef(null);
  const prevRoundRef = useRef(0);
  const prevStatusRef = useRef(null);
  const prevPlayerCountRef = useRef(0);
  const prevFeedLengthRef = useRef(0);
  const prevCluesRef = useRef(0);
  const lastTickRef = useRef(-1);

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

  // Restore saved audio preferences. The audio context only starts after the
  // first tap/click (browser autoplay rules), which SoundManager handles itself.
  useEffect(() => {
    sounds.enabled = soundEnabled;
    sounds.musicEnabled = musicEnabled;
    localStorage.setItem('chnu_sound', soundEnabled ? 'on' : 'off');
    localStorage.setItem('chnu_music', musicEnabled ? 'on' : 'off');
  }, [soundEnabled, musicEnabled]);

  // Keyboard shortcut: press "f" to toggle fullscreen (ignored while typing).
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'f' && e.key !== 'F') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target;
      const typing =
        el instanceof HTMLElement &&
        (el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          el.tagName === 'SELECT' ||
          el.isContentEditable);
      if (typing) return;
      e.preventDefault();
      toggleFullscreen();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleFullscreen]);

  const showToast = (msg, variant = 'info') => {
    setToast({ msg, variant });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 3500);
  };

  // Shared room-state reaction (identical for online multiplayer and offline play)
  const applyRoomState = (nextRoom) => {
    setRoom(nextRoom);

    // Reset elimination sheet on new round
    if (nextRoom.currentRound !== prevRoundRef.current) {
      prevRoundRef.current = nextRoom.currentRound;
      setCrossedIds(new Set());
    }

    // --- Friendly Moroccan sound cues -------------------------------------
    const previousStatus = prevStatusRef.current;
    const statusChanged = previousStatus !== nextRoom.status;

    if (previousStatus === 'lobby' && nextRoom.status === 'playing') {
      sounds.playRoundStart();
    } else if (previousStatus === 'playing' && nextRoom.status === 'round_end') {
      sounds.playRoundEnd();
    } else if (nextRoom.status === 'game_over' && previousStatus !== 'game_over') {
      sounds.playGameOver();
    } else if (statusChanged && nextRoom.status === 'playing') {
      sounds.playRoundStart();
    }

    // Gentle welcome chime when another player (or bot) joins the majlis
    if (
      nextRoom.status === 'lobby' &&
      nextRoom.players.length > prevPlayerCountRef.current &&
      prevPlayerCountRef.current > 0
    ) {
      sounds.playJoin();
    }
    prevPlayerCountRef.current = nextRoom.players.length;

    // Soft cues for new activity in the live feed
    const feed = nextRoom.feed || [];
    if (feed.length > prevFeedLengthRef.current && prevFeedLengthRef.current > 0) {
      const newest = feed[feed.length - 1];
      if (newest?.type === 'question' && newest.playerToken !== playerToken) {
        sounds.playQuestion();
      } else if (newest?.type === 'chat' && newest.playerToken !== playerToken) {
        sounds.playChat();
      } else if (newest?.type === 'join') {
        sounds.playJoin();
      } else if (newest?.type === 'wrong_guess' && newest.playerToken !== playerToken) {
        sounds.playWrong();
      }
    }
    prevFeedLengthRef.current = feed.length;

    // Clue reveal chime (only when *I* unlock one of my own hints)
    const meState = nextRoom.players?.find((p) => p.token === playerToken);
    const clueCount = meState?.myHiddenMeta?.revealedClues?.en?.length || 0;
    if (clueCount > prevCluesRef.current) sounds.playClue();
    prevCluesRef.current = clueCount;

    // Turn chime only for the player whose turn it is
    if (
      nextRoom.status === 'playing' &&
      nextRoom.activePlayerToken === playerToken &&
      prevTurnTokenRef.current !== playerToken
    ) {
      sounds.playTurn();
    }
    if (nextRoom.activePlayerToken !== prevTurnTokenRef.current) {
      lastTickRef.current = -1;
    }
    prevTurnTokenRef.current = nextRoom.activePlayerToken;
    prevStatusRef.current = nextRoom.status;
  };

  const celebrateGuess = () => {
    sounds.playWin();
    confetti({
      particleCount: 95,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#10B981', '#1D4ED8', '#E11D48'],
    });
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#F59E0B', '#FDE047', '#10B981'],
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#F59E0B', '#FDE047', '#10B981'],
      });
    }, 220);
  };

  useEffect(() => {
    // Online when a Socket.IO server exists; automatically offline (in-browser
    // Majlis vs bots) when hosted statically, e.g. on Vercel.
    const bridge = createRoomBridge({
      onState: applyRoomState,
      onPublicRooms: (list) => setPublicRooms(list || []),
      onConnectionChange: (mode, { previous } = {}) => {
        setConnection(mode);
        // Only warn if we *thought* we were online (e.g. server dropped mid-game).
        if (mode === CONNECTION.OFFLINE && previous === CONNECTION.ONLINE) {
          showToast(t(lang, 'offlineNotice'), 'warning');
        }
      },
      onEvent: (event, payload) => {
        if (event === 'celebrate_guess') {
          celebrateGuess();
        } else if (event === 'close_guess') {
          sounds.playClose();
          showToast(t(lang, 'closeGuessToast'), 'warning');
        } else if (event === 'wrong_guess') {
          sounds.playWrong();
        } else if (event === 'offline_join_blocked') {
          sounds.playWrong();
          showToast(t(lang, 'offlineJoinBlocked'), 'warning');
        } else if (event === 'join_error') {
          sounds.playWrong();
          const map = {
            not_found: 'joinErrorNotFound',
            in_progress: 'joinErrorInProgress',
            full: 'joinErrorFull',
          };
          showToast(t(lang, map[payload?.code] || 'joinErrorNotFound'), 'error');
        } else if (event === 'room_closed') {
          sounds.playRoundEnd();
          showToast(t(lang, 'roomClosed'), 'warning');
          setRoom(null);
        } else if (event === 'guest_joined') {
          sounds.playJoin();
          showToast(t(lang, 'guestJoined'));
        } else if (event === 'firebase_error') {
          showToast(payload?.message || 'Firebase error', 'error');
        } else if (event === 'error_toast') {
          sounds.playWrong();
          showToast(payload?.message || 'Something went wrong', 'error');
        }
      },
    });
    bridgeRef.current = bridge;
    setFirebaseIssue(bridge.firebaseIssue || null);

    return () => {
      bridge.destroy();
      bridgeRef.current = null;
    };
  }, [playerToken]);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sounds.setEnabled(next);
    if (next) {
      sounds.playPop();
      if (!musicEnabled) {
        setMusicEnabled(true);
        sounds.setMusicEnabled(true);
      }
      showToast(t(lang, 'audioOnToast'));
    } else {
      showToast(t(lang, 'audioOffToast'));
    }
  };

  const toggleMusic = () => {
    const next = !musicEnabled;
    setMusicEnabled(next);
    sounds.setMusicEnabled(next);
    sounds.playPop();
    showToast(next ? t(lang, 'musicOn') : t(lang, 'musicOff'));
  };

  const enableAudio = () => {
    sounds.init();
    setSoundEnabled(true);
    setMusicEnabled(true);
    sounds.setEnabled(true);
    sounds.setMusicEnabled(true);
    sounds.playJoin();
    showToast(t(lang, 'audioOnToast'));
  };

  const handleCreateRoom = ({ name, avatar: av, quickPlay = false }) => {
    sounds.playPop();
    bridgeRef.current?.createRoom({
      playerToken,
      name: name || 'Moul Atay',
      avatar: av,
      quickPlay,
    });
  };

  const handleJoinRoom = ({ code, name, avatar: av }) => {
    sounds.playPop();
    bridgeRef.current?.joinRoom({
      code,
      playerToken,
      name: name || 'Guest',
      avatar: av,
    });
  };

  const handleLeaveRoom = () => {
    bridgeRef.current?.leaveRoom();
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
        musicEnabled={musicEnabled}
        toggleMusic={toggleMusic}
        inRoom={Boolean(room)}
        roomCode={room?.code}
        onLeaveRoom={handleLeaveRoom}
        onToggleDeckBrowser={() => setShowEncyclopedia((v) => !v)}
        showingDeckBrowser={showEncyclopedia}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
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
            onEnableAudio={enableAudio}
            connection={connection}
            firebaseIssue={firebaseIssue}
          />
        ) : room.status === 'lobby' ? (
          <LobbyScreen
            lang={lang}
            room={room}
            myToken={playerToken}
            isOffline={connection === CONNECTION.OFFLINE}
            isShared={connection === CONNECTION.FIREBASE || connection === CONNECTION.ONLINE}
            onAddBot={() => {
              sounds.playJoin();
              bridgeRef.current?.addBot();
            }}
            onRemoveBot={(botToken) => bridgeRef.current?.removeBot(botToken)}
            onUpdateSettings={(patch) => bridgeRef.current?.updateSettings(patch)}
            onStartGame={() => {
              sounds.playTurn();
              bridgeRef.current?.startGame();
            }}
          />
        ) : (
          <GameScreen
            lang={lang}
            room={room}
            myToken={playerToken}
            onAskQuestion={(text) => {
              sounds.playQuestion();
              bridgeRef.current?.askQuestion(text);
            }}
            onVoteQuestion={(questionId, vote) => {
              sounds.playVote();
              bridgeRef.current?.voteQuestion(questionId, vote);
            }}
            onRevealClue={() => {
              sounds.playClue();
              bridgeRef.current?.revealClue();
            }}
            onMakeGuess={(guess) => {
              bridgeRef.current?.makeGuess(guess);
            }}
            onPassTurn={() => bridgeRef.current?.passTurn()}
            onSendChat={(text) => {
              sounds.playChat();
              bridgeRef.current?.sendChat(text);
            }}
            onNextRound={() => {
              sounds.playFlip();
              bridgeRef.current?.nextRound();
            }}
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
            bridgeRef.current?.makeGuess(cardName);
          }}
          onClose={() => setShowHelper(false)}
        />
      )}
    </div>
  );
}
