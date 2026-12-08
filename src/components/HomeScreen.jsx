import React, { useState } from 'react';
import { Sparkles, Users, Bot, ArrowRight, BookOpen, Wifi, WifiOff } from 'lucide-react';
import { AVATARS, t } from '../shared/i18n.js';
import { CARDS, CATEGORIES } from '../shared/cards.js';
import { sounds } from '../utils/sounds.js';

export default function HomeScreen({
  lang,
  playerName,
  setPlayerName,
  avatar,
  setAvatar,
  publicRooms,
  initialJoinCode = '',
  onCreateRoom,
  onJoinRoom,
  onQuickSolo,
  onOpenDeck,
  onEnableAudio,
  connection = 'online',
  firebaseIssue = null,
}) {
  const isOffline = connection === 'offline';
  const isFirebase = connection === 'firebase';
  const isShared = isFirebase || connection === 'online';
  const connecting = connection === 'connecting';
  const [joinCode, setJoinCode] = useState(initialJoinCode);

  const handleCreate = (e) => {
    e.preventDefault();
    onCreateRoom({ name: playerName, avatar, quickPlay: false });
  };

  const handleJoin = (e) => {
    e.preventDefault();
    if (!joinCode.trim()) return;
    onJoinRoom({ code: joinCode.trim().toUpperCase(), name: playerName, avatar });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Banner Story Card */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border-2 border-amber-400/45 shadow-2xl min-h-[340px] flex flex-col justify-end">
          <img
            src="/cards/hero-banner.jpg"
            alt="Moroccan Riad Party Game"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071128] via-[#071128]/75 to-[#071128]/20" />

          <div className="relative z-10 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/50 backdrop-blur-sm text-amber-200 text-xs font-bold">
              <span>✨🇲🇦</span>
              <span>2 – 8 Players • Real-Time Online & AI Majlis Bots</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl text-white leading-tight drop-shadow">
              {t(lang, 'appTitle')}{' '}
              <span className="text-amber-400">
                {lang === 'ma' ? 'Chnu Ana?' : 'شنو أنا؟'}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-amber-50/90 max-w-2xl leading-relaxed">
              {t(lang, 'tagline')}
            </p>

            {/* Audio hint */}
            <button
              type="button"
              onClick={() => onEnableAudio?.()}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/70 hover:bg-slate-900 border border-amber-400/40 text-[11px] font-semibold text-amber-200 backdrop-blur-sm transition"
            >
              <span>🎵</span>
              <span>{t(lang, 'musicHint')}</span>
            </button>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {CATEGORIES.map((cat) => (
                <span
                  key={cat.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900/85 border border-amber-400/30 text-xs font-semibold text-amber-100"
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label[lang]}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Play & Profile Card */}
        <div className="lg:col-span-5 bg-[#0F214D]/95 border-2 border-amber-400/45 rounded-3xl p-6 shadow-2xl flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Nickname */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                {t(lang, 'yourName')}
              </label>
              <input
                type="text"
                maxLength={22}
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder={t(lang, 'namePlaceholder')}
                className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-amber-400/35 focus:border-amber-400 focus:outline-none text-amber-50 placeholder-slate-400 font-semibold"
              />
            </div>

            {/* Avatar Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                {t(lang, 'pickAvatar')}
              </label>
              <div className="grid grid-cols-4 gap-2">
                {AVATARS.map((av) => {
                  const selected = avatar === av.id;
                  return (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => setAvatar(av.id)}
                      className={`py-2 px-1 rounded-xl border flex flex-col items-center gap-0.5 transition ${
                        selected
                          ? 'bg-amber-400/25 border-amber-400 ring-2 ring-amber-400/50 scale-105'
                          : 'bg-slate-900/70 border-slate-700/80 hover:border-amber-400/40'
                      }`}
                    >
                      <span className="text-2xl">{av.emoji}</span>
                      <span className="text-[10px] font-bold text-amber-100/90 truncate max-w-full">
                        {av.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Connection state */}
          <div
            className={`flex items-start gap-2 rounded-xl px-3 py-2 border text-[11px] leading-relaxed ${
              isOffline
                ? 'bg-amber-400/10 border-amber-400/40 text-amber-100'
                : 'bg-emerald-500/10 border-emerald-400/40 text-emerald-100'
            }`}
          >
            {isOffline ? (
              <WifiOff className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" />
            ) : (
              <Wifi className="w-4 h-4 shrink-0 mt-0.5 text-emerald-300" />
            )}
            <div className="space-y-1">
              <div>
                {connecting
                  ? t(lang, 'connecting')
                  : isFirebase
                  ? t(lang, 'firebaseBadge')
                  : isOffline
                  ? t(lang, 'offlineNotice')
                  : t(lang, 'onlineBadge')}
              </div>

              {/* Without a backend the only way to go live is a 2-minute Firebase
                  setup — surface it right where the player notices it is missing. */}
              {isOffline && !connecting && (
                <a
                  href="https://github.com/luigi-saas/chnu-ana/blob/main/FIREBASE_SETUP.md"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 text-[11px] font-bold hover:bg-amber-300 transition"
                >
                  <Wifi className="w-3.5 h-3.5" />
                  {t(lang, 'goLiveCta')}
                </a>
              )}
            </div>
          </div>

          {/* Live mode explainer, only when multiplayer is not configured yet */}
          {isOffline && !connecting && (
            <div className="rounded-xl bg-slate-950/60 border border-amber-400/25 px-3 py-2.5">
              <div className="font-display font-bold text-xs text-amber-200">
                🔴 {t(lang, 'goLiveTitle')}
              </div>
              <p className="text-[10px] text-amber-100/70 leading-snug mt-0.5">
                {t(lang, 'goLiveDesc')}
              </p>
            </div>
          )}

          {/* Primary Actions */}
          <div className="space-y-3 pt-1">
            <button
              onClick={() => onQuickSolo({ name: playerName, avatar })}
              className={`w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-display font-bold text-base sm:text-lg shadow-lg flex flex-col items-center justify-center gap-0.5 transition transform active:scale-[0.99] ${
                isOffline ? '' : 'order-2 sm:order-1'
              }`}
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                <span>{t(lang, 'quickSolo')}</span>
              </span>
              <span className="text-[11px] font-semibold text-slate-900/70">
                {isShared ? t(lang, 'quickSoloDescShared') : t(lang, 'soloModeDesc')}
              </span>
            </button>

            <button
              onClick={handleCreate}
              disabled={connecting}
              className={`w-full py-3 px-4 rounded-2xl font-display font-bold text-sm sm:text-base border shadow flex items-center justify-center gap-2 transition ${
                !isShared
                  ? 'bg-slate-800/80 border-slate-600 text-slate-300 hover:bg-slate-800'
                  : 'bg-blue-600 hover:bg-blue-500 text-white border-blue-300/40'
              } ${connecting ? 'opacity-50' : ''}`}
            >
              <Users className="w-4 h-4" />
              <span>{t(lang, 'createRoom')}</span>
            </button>

            {/* Join by Room Code */}
            <form onSubmit={handleJoin} className="flex gap-2 pt-1">
              <input
                type="text"
                maxLength={8}
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder={t(lang, 'roomCodePlaceholder')}
                title={isOffline ? t(lang, 'offlineJoinBlocked') : undefined}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950/85 border border-amber-400/35 text-amber-200 font-mono font-bold uppercase tracking-widest placeholder:font-sans placeholder:tracking-normal placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center gap-1.5 shadow transition"
              >
                <span>{t(lang, 'joinRoom')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Live Public Rooms + 4 Category Showcases */}
      <section className="grid lg:grid-cols-12 gap-6">
        {/* Public Rooms */}
        <div className="lg:col-span-5 bg-[#0D1E47]/90 border border-amber-400/30 rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-amber-300 flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-400" />
                <span>{t(lang, 'publicRooms')}</span>
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                LIVE
              </span>
            </div>

            {isOffline ? (
              <div className="rounded-2xl bg-slate-950/60 border border-dashed border-amber-400/30 p-5 text-center space-y-2">
                <div className="text-2xl">🫖🤖</div>
                <div className="text-sm font-bold text-amber-200">{t(lang, 'soloModeTitle')}</div>
                <p className="text-xs text-amber-100/70 leading-relaxed">{t(lang, 'offlineNotice')}</p>
                <p className="text-[11px] text-emerald-300/90 font-semibold">{t(lang, 'addYourFirebase')}</p>
                {firebaseIssue === 'missing_database_url' && (
                  <a
                    href="https://github.com/luigi-saas/chnu-ana/blob/main/FIREBASE_SETUP.md"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 text-[11px] font-bold"
                  >
                    📘 {t(lang, 'firebaseSetupHint')}
                  </a>
                )}
                <button
                  onClick={() => onQuickSolo({ name: playerName, avatar })}
                  className="w-full py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow"
                >
                  {t(lang, 'quickSolo')}
                </button>
              </div>
            ) : publicRooms.length === 0 ? (
              <div className="rounded-2xl bg-slate-950/60 border border-dashed border-amber-400/25 p-6 text-center text-sm text-amber-100/70">
                🫖 {t(lang, 'noPublicRooms')}
              </div>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {publicRooms.map((r) => {
                  const av = AVATARS.find((a) => a.id === r.hostAvatar) || AVATARS[0];
                  return (
                    <div
                      key={r.code}
                      className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/90 border border-amber-400/25 hover:border-amber-400/60 transition"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-xl">
                          {av.emoji}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-amber-100">
                            {r.hostName}’s Riad{' '}
                            <span className="font-mono text-xs text-amber-400">#{r.code}</span>
                          </div>
                          <div className="text-xs text-slate-400">
                            {r.playerCount}/{r.maxPlayers} players • {r.rounds} rounds
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          onJoinRoom({ code: r.code, name: playerName, avatar })
                        }
                        className="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow"
                      >
                        {t(lang, 'joinRoom')}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <button
            onClick={onOpenDeck}
            className="mt-4 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-400/30 text-amber-200 text-xs font-bold flex items-center justify-center gap-2 transition"
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>{t(lang, 'browseDeck')}</span>
          </button>
        </div>

        {/* 4 Moroccan Category Visual Cards */}
        <div className="lg:col-span-7 bg-[#0D1E47]/90 border border-amber-400/30 rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-amber-300">
              {t(lang, 'categoriesTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={onOpenDeck}
                className="group cursor-pointer rounded-2xl overflow-hidden border-2 border-amber-400/40 bg-slate-950 shadow-lg hover:-translate-y-1 transition"
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src={cat.coverImage}
                    alt={cat.label.en}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-slate-950/85 border border-amber-400/40 text-[10px] font-black text-amber-300">
                    {CARDS.filter((c) => c.category === cat.id).length}
                  </div>
                  <div className="absolute bottom-2 inset-x-2 text-center">
                    <div className="text-xl">{cat.icon}</div>
                    <div className="font-display font-bold text-xs text-amber-200 leading-tight">
                      {cat.label[lang]}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Play 3-Step Strip */}
      <section className="grid md:grid-cols-3 gap-4">
        {[
          { icon: '🪪', title: t(lang, 'step1Title'), desc: t(lang, 'step1Desc') },
          { icon: '🗣️', title: t(lang, 'step2Title'), desc: t(lang, 'step2Desc') },
          { icon: '🎉', title: t(lang, 'step3Title'), desc: t(lang, 'step3Desc') },
        ].map((s, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-[#0D1E47]/80 border border-amber-400/25 p-5 flex items-start gap-3.5"
          >
            <div className="w-11 h-11 shrink-0 rounded-2xl bg-amber-400/15 border border-amber-400/35 flex items-center justify-center text-2xl">
              {s.icon}
            </div>
            <div>
              <h3 className="font-display font-bold text-amber-300 text-base">{s.title}</h3>
              <p className="text-xs sm:text-sm text-amber-100/80 mt-1 leading-relaxed">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
