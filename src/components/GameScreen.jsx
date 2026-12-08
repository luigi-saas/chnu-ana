import React, { useState, useEffect, useRef } from 'react';
import {
  HelpCircle,
  Sparkles,
  Send,
  Lightbulb,
  SkipForward,
  CheckCircle2,
  Clock,
  Grid,
  Trophy,
  Search,
} from 'lucide-react';
import { AVATARS, TRANSLATIONS, t } from '../shared/i18n.js';
import { CARDS, CATEGORIES } from '../shared/cards.js';
import CardArt from './CardArt.jsx';
import { sounds } from '../utils/sounds.js';

export default function GameScreen({
  lang,
  room,
  myToken,
  onAskQuestion,
  onVoteQuestion,
  onRevealClue,
  onMakeGuess,
  onPassTurn,
  onSendChat,
  onNextRound,
  onOpenHelper,
}) {
  const [actionTab, setActionTab] = useState('ask'); // 'ask' | 'guess'
  const [questionInput, setQuestionInput] = useState('');
  const [guessInput, setGuessInput] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(0);

  const feedEndRef = useRef(null);

  const me = room.players.find((p) => p.token === myToken);
  const others = room.players.filter((p) => p.token !== myToken);
  const activePlayer = room.players.find((p) => p.token === room.activePlayerToken);
  const isMyTurn = room.status === 'playing' && room.activePlayerToken === myToken;
  const isHost = me?.isHost;
  const showMode = !!room.settings?.showMode;
  // In show mode the panel answers yes/no only, just like the SAYS Challenge clip.
  const voteOptions = showMode
    ? [
        { id: 'yes', label: t(lang, 'voteYes'), cls: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950' },
        { id: 'no', label: t(lang, 'voteNo'), cls: 'bg-rose-500 hover:bg-rose-400 text-white' },
      ]
    : [
        { id: 'yes', label: t(lang, 'voteYes'), cls: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950' },
        { id: 'no', label: t(lang, 'voteNo'), cls: 'bg-rose-500 hover:bg-rose-400 text-white' },
        { id: 'maybe', label: t(lang, 'voteMaybe'), cls: 'bg-amber-400 hover:bg-amber-300 text-slate-950' },
        { id: 'close', label: t(lang, 'voteClose'), cls: 'bg-purple-500 hover:bg-purple-400 text-white' },
      ];

  // Sync live countdown timer
  useEffect(() => {
    if (room.status !== 'playing' || !room.turnEndsAt) {
      setSecondsLeft(0);
      return;
    }
    const offset = (room.serverNow || Date.now()) - Date.now();
    const updateTimer = () => {
      const rem = Math.max(0, Math.ceil((room.turnEndsAt - (Date.now() + offset)) / 1000));
      setSecondsLeft(rem);
    };
    updateTimer();
    const iv = setInterval(updateTimer, 500);
    return () => clearInterval(iv);
  }, [room.turnEndsAt, room.serverNow, room.status]);

  // Gentle wooden tick during the last 5 seconds of a turn
  useEffect(() => {
    if (secondsLeft > 5 || secondsLeft <= 0) return;
    sounds.playTick(secondsLeft <= 3);
  }, [secondsLeft]);

  // Auto-scroll feed
  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [room.feed?.length, room.activeQuestion?.votes]);

  const handleQuestionSubmit = (e) => {
    e.preventDefault();
    if (!questionInput.trim()) return;
    onAskQuestion(questionInput.trim());
    setQuestionInput('');
  };

  const handleGuessSubmit = (e) => {
    e.preventDefault();
    if (!guessInput.trim()) return;
    onMakeGuess(guessInput.trim());
    setGuessInput('');
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    onSendChat(chatInput.trim());
    setChatInput('');
  };

  // Autocomplete suggestions for guessing from active deck categories
  const activeDeck = CARDS.filter((c) => room.settings.categories.includes(c.category));
  const filteredSuggestions = guessInput.trim()
    ? activeDeck
        .filter((c) => {
          const q = guessInput.toLowerCase();
          return (
            c.names.en.toLowerCase().includes(q) ||
            c.names.fr.toLowerCase().includes(q) ||
            c.names.ma.toLowerCase().includes(q) ||
            c.aliases.some((a) => a.toLowerCase().includes(q))
          );
        })
        .slice(0, 6)
    : [];

  const myCategoryMeta = CATEGORIES.find((c) => c.id === me?.myHiddenMeta?.category);
  const myRevealedClues = me?.myHiddenMeta?.revealedClues?.[lang] || [];
  const totalClues = me?.myHiddenMeta?.totalClues || 3;

  // Round End / Game Over Modal Overlay
  if (room.status === 'round_end' || room.status === 'game_over') {
    const sortedPlayers = [...room.players].sort((a, b) => b.score - a.score);
    return (
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="bg-gradient-to-br from-[#132963] via-[#0D1E47] to-[#091430] border-2 border-amber-400/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 text-xs font-bold">
              {t(lang, 'roundOf', { current: room.currentRound, total: room.totalRounds })}
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-amber-300">
              {room.status === 'game_over' ? t(lang, 'gameOverTitle') : t(lang, 'roundOverTitle')}
            </h1>
            <p className="text-sm text-amber-100/80">{t(lang, 'everyoneCards')}</p>
          </div>

          {/* Scoreboard + Revealed Forehead Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {sortedPlayers.map((p, idx) => {
              const av = AVATARS.find((a) => a.id === p.avatar) || AVATARS[0];
              return (
                <div
                  key={p.token}
                  className={`rounded-2xl p-3 border flex flex-col gap-2.5 ${
                    idx === 0 && room.status === 'game_over'
                      ? 'bg-amber-400/20 border-amber-400 ring-2 ring-amber-400/60'
                      : 'bg-slate-900/85 border-amber-400/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl">{idx === 0 ? '👑' : av.emoji}</span>
                      <span className="font-bold text-xs sm:text-sm text-amber-50 truncate">
                        {p.name}
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950 font-black text-xs shrink-0">
                      {p.score} pts
                    </span>
                  </div>

                  <CardArt card={p.card} lang={lang} />

                  {p.guessed && (
                    <div className="text-center text-xs font-bold text-emerald-300">
                      ✅ +{p.roundScore} pts
                    </div>
                  )}
                  {!p.guessed && p.penalty > 0 && (
                    <div className="text-center text-xs font-bold text-rose-300">
                      🎭 −{p.penalty} {t(lang, 'penaltyApplied')}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Show mode: the forfeits */}
          {showMode && sortedPlayers.some((p) => p.forfeit) && (
            <div className="rounded-2xl bg-gradient-to-br from-rose-950/70 to-slate-950/80 border-2 border-rose-500/50 p-4 sm:p-5 space-y-3">
              <div className="text-center space-y-0.5">
                <h2 className="font-display font-bold text-xl text-rose-300">
                  🎭 {t(lang, 'forfeitTitle')}
                </h2>
                <p className="text-[11px] text-rose-200/70">{t(lang, 'forfeitSubtitle')}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {sortedPlayers
                  .filter((p) => p.forfeit)
                  .map((p) => {
                    const av = AVATARS.find((a) => a.id === p.avatar) || AVATARS[0];
                    return (
                      <div
                        key={p.token}
                        className="rounded-xl bg-slate-950/70 border border-rose-400/30 p-3 flex gap-2.5"
                      >
                        <span className="text-xl shrink-0">{av.emoji}</span>
                        <div className="min-w-0">
                          <div className="font-bold text-xs text-amber-50">{p.name}</div>
                          <div className="text-[11px] text-rose-100/85 leading-snug">
                            {p.forfeit[lang] || p.forfeit.en}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Host Next Round / Play Again */}
          <div className="flex justify-center pt-2">
            {isHost ? (
              <button
                onClick={onNextRound}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-display font-bold text-lg shadow-xl transition"
              >
                {room.status === 'game_over' ? t(lang, 'playAgainBtn') : t(lang, 'nextRoundBtn')}
              </button>
            ) : (
              <div className="px-6 py-3 rounded-2xl bg-slate-900 border border-amber-400/30 text-amber-200 text-sm font-semibold animate-pulse">
                ⏳ {t(lang, 'waitingNextRound')}
              </div>
            )}
          </div>
        </div>
      </main>
    );
  }

  const quickQuestions = TRANSLATIONS[lang]?.quickQ || TRANSLATIONS.en.quickQ;

  return (
    <main className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4">
      {/* Top Status Banner */}
      <div
        className={`rounded-2xl px-4 py-3 border-2 flex flex-wrap items-center justify-between gap-3 transition ${
          isMyTurn
            ? 'bg-gradient-to-r from-amber-500/25 via-orange-500/20 to-amber-500/25 border-amber-400 animate-pulse-glow'
            : 'bg-[#0E204B]/95 border-amber-400/30'
        }`}
      >
        <div className="flex items-center gap-3">
          {showMode && (
            <span className="px-2 py-1 rounded-lg bg-rose-600 text-white text-[10px] font-black tracking-widest flex items-center gap-1.5 shadow-lg shadow-rose-900/50">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              {t(lang, 'onAir')}
            </span>
          )}
          <span className="px-3 py-1 rounded-xl bg-slate-950/80 border border-amber-400/35 text-xs font-bold text-amber-300">
            {t(lang, 'roundOf', { current: room.currentRound, total: room.totalRounds })}
          </span>
          <span className="font-display font-bold text-sm sm:text-base text-amber-50">
            {isMyTurn
              ? t(lang, 'yourTurnBanner')
              : t(lang, 'otherTurnBanner', { name: activePlayer?.name || '...' })}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenHelper}
            className="px-3 py-1.5 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 border border-blue-400/40 text-blue-100 text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Grid className="w-3.5 h-3.5 text-amber-300" />
            <span>{t(lang, 'deckHelperBtn')}</span>
          </button>

          <div
            className={`px-3 py-1.5 rounded-xl font-mono font-black text-sm flex items-center gap-1.5 border ${
              secondsLeft <= 10
                ? 'bg-rose-600/30 border-rose-400 text-rose-200 animate-pulse'
                : 'bg-slate-950/80 border-amber-400/40 text-amber-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>
              {secondsLeft}
              {t(lang, 'secondsShort')}
            </span>
          </div>
        </div>
      </div>

      {/* Active Question Voting Banner (For everyone OTHER than the asker!) */}
      {room.activeQuestion && room.activeQuestion.askerToken !== myToken && (
        <div className="rounded-2xl bg-gradient-to-r from-emerald-950/95 via-teal-950/95 to-emerald-950/95 border-2 border-emerald-400/70 p-4 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-start">
            <div className="text-xs font-bold text-emerald-300">
              {t(lang, 'votePrompt', { name: room.activeQuestion.askerName })}
            </div>
            <div className="font-display font-bold text-lg text-white">
              “{room.activeQuestion.text}”
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {voteOptions.map((btn) => {
              const myVote = room.activeQuestion.votes?.[myToken]?.vote;
              return (
                <button
                  key={btn.id}
                  onClick={() => onVoteQuestion(room.activeQuestion.id, btn.id)}
                  className={`px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm shadow transition transform active:scale-95 ${
                    btn.cls
                  } ${myVote === btn.id ? 'ring-4 ring-white scale-105' : 'opacity-90'}`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Live Show spotlight: who is in the hot seat right now */}
      {showMode && room.activePlayerToken && (
        <div className="rounded-2xl bg-slate-950/80 border border-rose-500/40 px-4 py-3 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-[10px] uppercase tracking-widest text-rose-300/80 font-bold">
              {t(lang, 'contestant')}
            </div>
            <div className="font-display font-bold text-sm text-amber-50 truncate">
              {activePlayer?.name || '...'}
              {!isMyTurn && (
                <span className="ms-2 text-[10px] font-semibold text-slate-400">
                  · {t(lang, 'watching')}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {room.players.map((p) => (
              <span
                key={p.token}
                title={p.name}
                className={`w-2 h-2 rounded-full transition ${
                  p.token === room.activePlayerToken
                    ? 'bg-rose-400 scale-125'
                    : p.guessed
                    ? 'bg-emerald-400'
                    : 'bg-slate-600'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Main 12-Column Majlis Table + Live Feed */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* LEFT / CENTER (8 cols): Other Players' Visible Forehead Cards + My Hidden Forehead Station */}
        <div className="lg:col-span-8 space-y-5">
          {/* Other Players Grid */}
          <div className="bg-[#0D1E47]/90 border border-amber-400/30 rounded-3xl p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-sm sm:text-base text-amber-300 flex items-center gap-2">
                <span>👀</span>
                <span>
                  {lang === 'ma'
                    ? 'الكارطات لي فوق ريوس صحابك (شوف وعاونهم!)'
                    : lang === 'fr'
                    ? 'Les Cartes sur le Front des Autres Joueurs'
                    : 'Other Players’ Forehead Cards (Visible to You!)'}
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {others.map((p) => {
                const av = AVATARS.find((a) => a.id === p.avatar) || AVATARS[0];
                const isTurn = room.activePlayerToken === p.token;
                return (
                  <div
                    key={p.token}
                    className={`rounded-2xl p-3 border-2 transition flex flex-col gap-2 ${
                      isTurn
                        ? 'bg-amber-400/15 border-amber-400 shadow-lg'
                        : 'bg-slate-950/70 border-slate-700/80'
                    }`}
                  >
                    {/* Player Header */}
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-lg">{av.emoji}</span>
                        <span className="font-bold text-xs sm:text-sm text-amber-50 truncate">
                          {p.name}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-amber-300 text-[11px] font-bold shrink-0">
                        {t(lang, 'scorePts', { pts: p.score })}
                      </span>
                    </div>

                    {/* Their Forehead Card! */}
                    <div className="relative">
                      <CardArt card={p.card} lang={lang} compact />
                      {p.guessed && (
                        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px] shadow">
                          ✓ {t(lang, 'guessedBadge')}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* MY FOREHEAD CARD + ACTION CONSOLE */}
          <div className="bg-gradient-to-br from-[#12265A] to-[#0B183B] border-2 border-amber-400/50 rounded-3xl p-4 sm:p-6 shadow-2xl">
            <div className="grid sm:grid-cols-12 gap-5 items-center">
              {/* My Card (Mystery Back until I guess it!) */}
              <div className="sm:col-span-4 max-w-[200px] mx-auto w-full space-y-2">
                <div className="text-center text-[11px] font-black uppercase tracking-wider text-amber-300">
                  {t(lang, 'yourCardHidden')}
                </div>
                <CardArt card={me?.card} hidden={!me?.guessed} lang={lang} />
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-amber-200">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span>{t(lang, 'scorePts', { pts: me?.score || 0 })}</span>
                </div>
              </div>

              {/* My Clues & Question/Guess Controls */}
              <div className="sm:col-span-8 space-y-4">
                {/* Category Hint + Cultural Clue Unlocker */}
                <div className="rounded-2xl bg-slate-950/75 border border-amber-400/25 p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-100">
                      <span className="text-amber-400">{t(lang, 'categoryHintLabel')}</span>
                      {myCategoryMeta && (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-200">
                          {myCategoryMeta.icon} {myCategoryMeta.label[lang]}
                        </span>
                      )}
                    </div>

                    {!me?.guessed && (
                      <button
                        disabled={myRevealedClues.length >= totalClues}
                        onClick={onRevealClue}
                        className="px-3 py-1 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 disabled:opacity-40 border border-amber-400/50 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>
                          {myRevealedClues.length >= totalClues
                            ? t(lang, 'allCluesUsed')
                            : t(lang, 'revealClueBtn')}
                        </span>
                      </button>
                    )}
                  </div>

                  {myRevealedClues.length > 0 && (
                    <ul className="space-y-1 pt-1 border-t border-slate-800">
                      {myRevealedClues.map((clue, idx) => (
                        <li key={idx} className="text-xs text-emerald-300 font-medium flex items-start gap-1.5">
                          <span>💡</span>
                          <span>{clue}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Action Tabs (Ask vs Guess) */}
                {me?.guessed ? (
                  <div className="rounded-2xl bg-emerald-500/20 border border-emerald-400/50 p-4 text-center space-y-1">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <div className="font-display font-bold text-emerald-200 text-lg">
                      🎉 Tbarkallah! +{me.roundScore} pts
                    </div>
                    <p className="text-xs text-emerald-100/80">
                      {lang === 'ma'
                        ? 'جاوبتي صحيح! دابا عاون صحابك فالتصويت.'
                        : 'You found your card! Help vote on the remaining players’ questions.'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex bg-slate-950/90 p-1 rounded-xl border border-amber-400/25">
                        <button
                          type="button"
                          onClick={() => setActionTab('ask')}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                            actionTab === 'ask'
                              ? 'bg-amber-400 text-slate-950 shadow'
                              : 'text-amber-100/75 hover:text-amber-200'
                          }`}
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>{t(lang, 'askQuestionTab')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActionTab('guess')}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                            actionTab === 'guess'
                              ? 'bg-emerald-400 text-slate-950 shadow'
                              : 'text-amber-100/75 hover:text-amber-200'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{t(lang, 'makeGuessTab')}</span>
                        </button>
                      </div>

                      {isMyTurn && (
                        <button
                          type="button"
                          onClick={onPassTurn}
                          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 transition"
                        >
                          <SkipForward className="w-3.5 h-3.5" />
                          <span>{t(lang, 'passTurn')}</span>
                        </button>
                      )}
                    </div>

                    {actionTab === 'ask' ? (
                      <div className="space-y-2.5">
                        <form onSubmit={handleQuestionSubmit} className="flex gap-2">
                          <input
                            type="text"
                            value={questionInput}
                            onChange={(e) => setQuestionInput(e.target.value)}
                            placeholder={t(lang, 'questionPlaceholder')}
                            className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-amber-400/35 focus:border-amber-400 focus:outline-none text-sm text-amber-50"
                          />
                          <button
                            type="submit"
                            className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm shadow transition"
                          >
                            {t(lang, 'sendQuestion')}
                          </button>
                        </form>

                        {/* Quick 1-click Yes/No questions */}
                        <div className="flex flex-wrap gap-1.5">
                          {quickQuestions.map((qq, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => onAskQuestion(qq)}
                              className="px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-amber-400/25 text-[11px] text-amber-100/90 transition"
                            >
                              {qq}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="relative space-y-2">
                        <form onSubmit={handleGuessSubmit} className="flex gap-2">
                          <div className="relative flex-1">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                            <input
                              type="text"
                              value={guessInput}
                              onChange={(e) => setGuessInput(e.target.value)}
                              placeholder={t(lang, 'guessPlaceholder')}
                              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-950 border border-emerald-400/45 focus:border-emerald-400 focus:outline-none text-sm text-amber-50"
                            />
                          </div>
                          <button
                            type="submit"
                            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display font-bold text-sm shadow transition"
                          >
                            {t(lang, 'submitGuess')}
                          </button>
                        </form>

                        {/* Instant Deck Search Dropdown */}
                        {filteredSuggestions.length > 0 && (
                          <div className="rounded-xl bg-slate-950 border border-emerald-400/40 divide-y divide-slate-800 max-h-44 overflow-y-auto shadow-xl">
                            {filteredSuggestions.map((c) => {
                              const cat = CATEGORIES.find((catItem) => catItem.id === c.category);
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => {
                                    onMakeGuess(c.names.en);
                                    setGuessInput('');
                                  }}
                                  className="w-full px-3 py-2 text-start hover:bg-emerald-500/20 flex items-center justify-between text-xs transition"
                                >
                                  <span className="font-bold text-amber-100">
                                    {cat?.icon} {c.names[lang]}
                                  </span>
                                  <span className="text-emerald-400 font-bold">
                                    {t(lang, 'submitGuess')} →
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT (4 cols): Live Majlis Question Votes & Chat Feed */}
        <div className="lg:col-span-4 bg-[#0D1E47]/95 border border-amber-400/35 rounded-3xl flex flex-col h-[560px] shadow-xl overflow-hidden">
          <div className="px-4 py-3 bg-slate-950/70 border-b border-amber-400/20 font-display font-bold text-sm text-amber-300">
            💬 {t(lang, 'chatAndFeed')}
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
            {room.feed.map((item) => {
              if (['system', 'join', 'round_start', 'winner'].includes(item.type)) {
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold text-center ${
                      item.type === 'winner'
                        ? 'bg-amber-400/25 border border-amber-400 text-amber-200'
                        : 'bg-slate-900/80 text-amber-200/85 border border-amber-400/15'
                    }`}
                  >
                    {item.text?.[lang] || item.text?.en}
                  </div>
                );
              }

              if (item.type === 'question') {
                const votesList = Object.values(item.votes || {});
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-blue-950/80 border border-blue-400/35 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] text-blue-200">
                      <span className="font-bold">🙋 {item.playerName}</span>
                      <span className="uppercase tracking-wider opacity-75">Question</span>
                    </div>
                    <div className="font-bold text-sm text-white">“{item.text}”</div>

                    {votesList.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {votesList.map((v, i) => {
                          const badgeMap = {
                            yes: 'bg-emerald-500/25 border-emerald-400 text-emerald-200',
                            no: 'bg-rose-500/25 border-rose-400 text-rose-200',
                            maybe: 'bg-amber-500/25 border-amber-400 text-amber-200',
                            close: 'bg-purple-500/25 border-purple-400 text-purple-200',
                          };
                          const labelMap = {
                            yes: '👍 Ah',
                            no: '👎 Lla',
                            maybe: '🤔 Yemken',
                            close: '🔥 Qrib',
                          };
                          return (
                            <span
                              key={i}
                              className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${
                                badgeMap[v.vote] || ''
                              }`}
                            >
                              {v.voterName}: {labelMap[v.vote]}
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              if (item.type === 'correct_guess') {
                const cardTitle = item.card?.names?.[lang] || item.card?.names?.en;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-emerald-950/90 border border-emerald-400/60 p-3 text-xs font-bold text-emerald-200"
                  >
                    {t(lang, 'correctGuessMsg', {
                      name: item.playerName,
                      card: cardTitle,
                      pts: item.earned,
                    })}
                  </div>
                );
              }

              if (item.type === 'wrong_guess' || item.type === 'close_guess') {
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl px-3 py-2 text-xs border ${
                      item.type === 'close_guess'
                        ? 'bg-purple-950/70 border-purple-400/40 text-purple-200'
                        : 'bg-rose-950/50 border-rose-400/30 text-rose-200'
                    }`}
                  >
                    <span className="font-bold">{item.playerName}</span>{' '}
                    {item.type === 'close_guess'
                      ? `🔥 "${item.guess}" — Qrib bzaf!`
                      : t(lang, 'wrongGuessMsg', { guess: item.guess })}
                  </div>
                );
              }

              // Regular chat
              return (
                <div key={item.id} className="rounded-xl bg-slate-900/80 px-3 py-2 text-xs">
                  <span className="font-bold text-amber-300">{item.playerName}: </span>
                  <span className="text-amber-50">{item.text}</span>
                </div>
              );
            })}
            <div ref={feedEndRef} />
          </div>

          {/* Chat Input */}
          <form
            onSubmit={handleChatSubmit}
            className="p-3 bg-slate-950/80 border-t border-amber-400/20 flex gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={t(lang, 'chatPlaceholder')}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-amber-400/25 focus:border-amber-400 focus:outline-none text-xs text-amber-50"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1 transition"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
