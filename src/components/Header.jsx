import React from 'react';
import { Volume2, VolumeX, Music2, BookOpen, LogOut, Maximize2, Minimize2 } from 'lucide-react';
import { LANGUAGES, t } from '../shared/i18n.js';

export default function Header({
  lang,
  setLang,
  soundEnabled,
  toggleSound,
  musicEnabled,
  toggleMusic,
  inRoom,
  roomCode,
  onLeaveRoom,
  onToggleDeckBrowser,
  showingDeckBrowser,
  isFullscreen = false,
  onToggleFullscreen,
}) {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-[#09132E]/85 border-b border-amber-400/25 px-3 sm:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-600 flex items-center justify-center shadow-lg border border-amber-200/50 text-xl select-none">
            🇲🇦
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-lg sm:text-xl text-amber-300 tracking-tight leading-none">
                {t(lang, 'appTitle')}
              </span>
              {inRoom && roomCode && (
                <span className="px-2 py-0.5 text-xs font-mono font-bold rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/40">
                  #{roomCode}
                </span>
              )}
            </div>
            <p className="hidden sm:block text-[11px] text-amber-100/70">
              {t(lang, 'appSubtitle')}
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {!inRoom && (
            <button
              onClick={onToggleDeckBrowser}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-900/60 hover:bg-blue-800/80 border border-amber-400/30 text-amber-200 text-xs font-semibold transition"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>{showingDeckBrowser ? t(lang, 'closeDeck') : t(lang, 'browseDeck')}</span>
            </button>
          )}

          {/* Language Switcher (EN / FR / الدارجة) */}
          <div className="flex items-center bg-slate-900/90 border border-amber-400/30 rounded-xl p-0.5">
            {LANGUAGES.map((l) => {
              const active = lang === l.code;
              return (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                    active
                      ? 'bg-amber-400 text-slate-950 shadow'
                      : 'text-amber-100/75 hover:text-amber-200'
                  }`}
                  title={l.label}
                >
                  <span>{l.flag}</span>
                  <span>{l.code === 'ma' ? 'دارجة' : l.short}</span>
                </button>
              );
            })}
          </div>

          {/* Fullscreen Toggle */}
          {onToggleFullscreen && (
            <button
              onClick={onToggleFullscreen}
              className={`p-2 rounded-xl border transition ${
                isFullscreen
                  ? 'bg-amber-400/15 border-amber-400/45 text-amber-300 hover:bg-amber-400/25'
                  : 'bg-slate-900/80 border-amber-400/25 text-amber-300 hover:bg-slate-800'
              }`}
              title={isFullscreen ? t(lang, 'exitFullscreen') : t(lang, 'enterFullscreen')}
              aria-label={isFullscreen ? t(lang, 'exitFullscreen') : t(lang, 'enterFullscreen')}
              aria-pressed={isFullscreen}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          )}

          {/* Music Toggle (ambient Moroccan majlis loop) */}
          <button
            onClick={toggleMusic}
            className={`p-2 rounded-xl border transition ${
              musicEnabled
                ? 'bg-amber-400/15 border-amber-400/45 text-amber-300 hover:bg-amber-400/25'
                : 'bg-slate-900/80 border-amber-400/25 text-slate-400 hover:bg-slate-800'
            }`}
            title={musicEnabled ? t(lang, 'musicOn') : t(lang, 'musicOff')}
            aria-label={musicEnabled ? t(lang, 'musicOn') : t(lang, 'musicOff')}
          >
            <Music2 className={`w-4 h-4 ${musicEnabled ? '' : 'opacity-60'}`} />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-amber-400/25 text-amber-300 transition"
            title={soundEnabled ? t(lang, 'soundOn') : t(lang, 'soundOff')}
            aria-label={soundEnabled ? t(lang, 'soundOn') : t(lang, 'soundOff')}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          {/* Leave Room */}
          {inRoom && (
            <button
              onClick={onLeaveRoom}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/40 border border-rose-400/40 text-rose-200 text-xs font-semibold transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t(lang, 'leaveRoom')}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
