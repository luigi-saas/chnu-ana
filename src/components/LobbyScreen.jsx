import React, { useState } from 'react';
import { Copy, Check, Bot, Play, Crown, Trash2, Settings2 } from 'lucide-react';
import { AVATARS, t } from '../shared/i18n.js';
import { CATEGORIES } from '../shared/cards.js';
import { sounds } from '../utils/sounds.js';

export default function LobbyScreen({
  lang,
  room,
  myToken,
  onAddBot,
  onRemoveBot,
  onUpdateSettings,
  onStartGame,
  isOffline = false,
  isShared = true,
}) {
  const [copied, setCopied] = useState(false);

  const me = room.players.find((p) => p.token === myToken);
  const isHost = me?.isHost;

  const copyInviteLink = () => {
    if (!isShared) return;
    const url = `${window.location.origin}?room=${room.code}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    sounds.playCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const toggleCategory = (catId) => {
    if (!isHost) return;
    const current = room.settings.categories || [];
    if (current.includes(catId)) {
      if (current.length <= 1) return; // Keep at least 1 category active
      onUpdateSettings({ categories: current.filter((c) => c !== catId) });
    } else {
      onUpdateSettings({ categories: [...current, catId] });
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Top Invite Card */}
      <div className="bg-gradient-to-r from-[#132963] via-[#0F214D] to-[#132963] border-2 border-amber-400/50 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-start">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-300/80">
            {t(lang, 'lobbyTitle')}
          </div>
          <div className="mt-1 flex items-center justify-center sm:justify-start gap-3">
            <span className="text-sm text-amber-100/80">{t(lang, 'roomCodeLabel')}:</span>
            <span className="font-mono font-black text-3xl sm:text-4xl tracking-widest text-amber-400">
              {room.code}
            </span>
          </div>
        </div>

        {!isShared ? (
          <div className="px-4 py-2.5 rounded-2xl bg-slate-900/85 border border-amber-400/35 text-amber-200 text-xs font-semibold max-w-xs text-center">
            🤖 {t(lang, 'offlineBadge')}
          </div>
        ) : (
          <button
            onClick={copyInviteLink}
            className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-sm flex items-center gap-2 shadow-lg transition"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-800" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? t(lang, 'copied') : t(lang, 'copyInvite')}</span>
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Players List */}
        <div className="lg:col-span-7 bg-[#0D1E47]/95 border border-amber-400/35 rounded-3xl p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-amber-300">
                {t(lang, 'playersInRoom')} ({room.players.length}/8)
              </h2>
              {isHost && room.players.length < 8 && (
                <button
                  onClick={onAddBot}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow transition"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>{t(lang, 'addBot')}</span>
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {room.players.map((p) => {
                const av = AVATARS.find((a) => a.id === p.avatar) || AVATARS[0];
                const isMe = p.token === myToken;
                return (
                  <div
                    key={p.token}
                    className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                      isMe
                        ? 'bg-amber-400/15 border-amber-400/70'
                        : 'bg-slate-900/85 border-amber-400/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-slate-800 border border-amber-400/30 flex items-center justify-center text-2xl shrink-0">
                        {av.emoji}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-amber-50 truncate flex items-center gap-1.5">
                          <span className="truncate">{p.name}</span>
                          {p.isHost && <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          {isMe && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] font-black">
                              {t(lang, 'youBadge')}
                            </span>
                          )}
                          {p.isHost && (
                            <span className="px-1.5 py-0.5 rounded bg-purple-500/30 text-purple-200 text-[10px] font-bold">
                              {t(lang, 'hostBadge')}
                            </span>
                          )}
                          {p.isBot && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/25 text-emerald-300 text-[10px] font-bold">
                              {t(lang, 'botBadge')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {isHost && p.isBot && (
                      <button
                        onClick={() => onRemoveBot(p.token)}
                        className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/35 text-rose-300 transition"
                        title={t(lang, 'removeBot')}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Start Game Footer */}
          <div className="pt-4 border-t border-amber-400/20">
            {isHost ? (
              <div className="space-y-2">
                <button
                  disabled={room.players.length < 2}
                  onClick={onStartGame}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-45 disabled:cursor-not-allowed text-slate-950 font-display font-bold text-lg shadow-xl flex items-center justify-center gap-2 transition"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>{t(lang, 'startGame')}</span>
                </button>
                {room.players.length < 2 && (
                  <p className="text-center text-xs text-amber-300/90">
                    💡 {t(lang, 'needTwoPlayers')}
                  </p>
                )}
              </div>
            ) : (
              <div className="py-3.5 px-4 rounded-2xl bg-slate-900/90 border border-amber-400/30 text-center text-sm font-semibold text-amber-200 animate-pulse">
                ⏳ {t(lang, 'waitingForHost')}
              </div>
            )}
          </div>
        </div>

        {/* Settings Panel */}
        <div className="lg:col-span-5 bg-[#0D1E47]/95 border border-amber-400/35 rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-amber-300 font-display font-bold text-lg">
            <Settings2 className="w-5 h-5" />
            <h2>{t(lang, 'gameSettings')}</h2>
          </div>

          {/* Categories Checkboxes */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-200/80 mb-2">
              {t(lang, 'selectCategories')}
            </label>
            <div className="grid grid-cols-1 gap-2">
              {CATEGORIES.map((cat) => {
                const active = room.settings.categories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    disabled={!isHost}
                    onClick={() => toggleCategory(cat.id)}
                    className={`p-3 rounded-2xl border flex items-center justify-between transition ${
                      active
                        ? 'bg-amber-400/20 border-amber-400 text-amber-50'
                        : 'bg-slate-900/60 border-slate-700 text-slate-400 opacity-60'
                    } ${!isHost ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{cat.icon}</span>
                      <span className="font-bold text-sm">{cat.label[lang]}</span>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-black ${
                        active ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-transparent'
                      }`}
                    >
                      ✓
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rounds & Turn Timer */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-amber-200/80 mb-1.5">
                {t(lang, 'roundsLabel')}
              </label>
              <div className="flex gap-1.5">
                {[2, 3, 5].map((r) => (
                  <button
                    key={r}
                    disabled={!isHost}
                    onClick={() => onUpdateSettings({ totalRounds: r })}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                      room.settings.totalRounds === r
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-slate-900 text-amber-100 border-slate-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-200/80 mb-1.5">
                {t(lang, 'turnTimeLabel')}
              </label>
              <div className="flex gap-1.5">
                {[30, 45, 60].map((sec) => (
                  <button
                    key={sec}
                    disabled={!isHost}
                    onClick={() => onUpdateSettings({ turnSeconds: sec })}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition ${
                      room.settings.turnSeconds === sec
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-slate-900 text-amber-100 border-slate-700'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Show Mode (SAYS Challenge style) */}
          <div className="pt-3 border-t border-amber-400/15 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-xs font-bold text-amber-100/90 flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-rose-600 text-[9px] font-black tracking-wider text-white animate-pulse">
                    {t(lang, 'onAir')}
                  </span>
                  {t(lang, 'showModeLabel')}
                </span>
                <p className="text-[10px] text-amber-200/60 mt-0.5 leading-snug">
                  {t(lang, 'showModeHint')}
                </p>
              </div>
              <button
                type="button"
                disabled={!isHost}
                aria-pressed={!!room.settings.showMode}
                onClick={() => onUpdateSettings({ showMode: !room.settings.showMode })}
                className={`shrink-0 w-12 h-6 rounded-full p-1 transition ${
                  room.settings.showMode ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition transform ${
                    room.settings.showMode ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {room.settings.showMode && (
              <div>
                <label className="block text-[10px] font-bold text-amber-200/80 mb-1">
                  {t(lang, 'penaltyLabel')}
                </label>
                <div className="flex gap-1.5">
                  {[0, 5, 10, 15].map((pts) => (
                    <button
                      key={pts}
                      type="button"
                      disabled={!isHost}
                      onClick={() => onUpdateSettings({ penaltyPoints: pts })}
                      className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                        room.settings.penaltyPoints === pts
                          ? 'bg-amber-400 text-slate-950 border-amber-300'
                          : 'bg-slate-900 text-amber-100 border-slate-700'
                      }`}
                    >
                      −{pts}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Public Room Toggle */}
          <div className={`flex items-center justify-between pt-2 border-t border-amber-400/15 ${!isShared ? 'opacity-40 pointer-events-none' : ''}`}>
            <span className="text-xs font-bold text-amber-100/90">
              {t(lang, 'publicRoomToggle')}
            </span>
            <button
              type="button"
              disabled={!isHost}
              onClick={() => onUpdateSettings({ isPublic: !room.settings.isPublic })}
              className={`w-12 h-6 rounded-full p-1 transition ${
                room.settings.isPublic ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition transform ${
                  room.settings.isPublic ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
