import React, { useState } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { CARDS, CATEGORIES } from '../shared/cards.js';
import { t } from '../shared/i18n.js';
import CardArt from './CardArt.jsx';

export default function DeckModal({
  lang,
  mode = 'encyclopedia', // 'encyclopedia' | 'helper'
  activeCategories = ['animals', 'food', 'celebrities', 'objects', 'landmarks'],
  crossedIds = new Set(),
  onToggleCross,
  onResetCross,
  onSelectQuickGuess,
  onClose,
}) {
  const [filterCat, setFilterCat] = useState('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const visibleCards = CARDS.filter((c) => {
    if (mode === 'helper' && !activeCategories.includes(c.category)) return false;
    if (filterCat !== 'all' && c.category !== filterCat) return false;
    if (q) {
      const haystack = [c.names.en, c.names.fr, c.names.ma, ...(c.aliases || [])].join(' ').toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-5xl max-h-[90vh] bg-[#0D1E47] border-2 border-amber-400/50 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-slate-950/70 border-b border-amber-400/25 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-lg sm:text-xl text-amber-300">
              {mode === 'helper' ? t(lang, 'deckHelperTitle') : t(lang, 'categoriesTitle')}
            </h2>
            {mode === 'helper' && (
              <p className="text-xs text-amber-100/70">
                {lang === 'ma'
                  ? 'كليكي على أي كارطة باش تشطب عليها، ولا ختارها كجواب مباشر!'
                  : lang === 'fr'
                  ? 'Cliquez sur une carte pour l’éliminer, ou cliquez sur « Deviner » !'
                  : 'Click any card to cross it off your suspect list, or guess it directly!'}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {mode === 'helper' && crossedIds.size > 0 && (
              <button
                onClick={onResetCross}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-200 text-xs font-semibold border border-amber-400/30"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset ({crossedIds.size})</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/40 text-rose-200 border border-rose-400/40"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="px-5 py-3 bg-slate-900/60 border-b border-amber-400/15 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setFilterCat('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              filterCat === 'all'
                ? 'bg-amber-400 text-slate-950 shadow'
                : 'bg-slate-800/80 text-amber-100/80 hover:bg-slate-800'
            }`}
          >
            ✨ All ({CARDS.filter((c) => mode !== 'helper' || activeCategories.includes(c.category)).length})
          </button>

          {CATEGORIES.filter((cat) => mode !== 'helper' || activeCategories.includes(cat.id)).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCat(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
                filterCat === cat.id
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'bg-slate-800/80 text-amber-100/80 hover:bg-slate-800'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label[lang]}</span>
            </button>
          ))}
        </div>

        {/* Search filter */}
        <div className="px-5 py-2.5 bg-slate-950/50 border-b border-amber-400/15">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ma'
                ? 'قلب على كارطة… (بالعربية ولا بالفرنسية)'
                : lang === 'fr'
                ? 'Rechercher une carte… (FR / EN / Darija)'
                : 'Search a card… (EN / FR / Darija)'
            }
            className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-amber-400/25 focus:border-amber-400 focus:outline-none text-xs text-amber-50 placeholder:text-slate-500"
          />
        </div>

        {/* Grid of Cards */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {visibleCards.length === 0 && (
            <div className="col-span-full text-center text-sm text-amber-100/60 py-10">
              🔍 {lang === 'ma' ? 'ما لقينا حتى كارطة' : lang === 'fr' ? 'Aucune carte trouvée' : 'No cards found'}
            </div>
          )}
          {visibleCards.map((card) => {
            const isCrossed = crossedIds.has(card.id);
            return (
              <div key={card.id} className="flex flex-col gap-1.5">
                <div
                  onClick={() => mode === 'helper' && onToggleCross && onToggleCross(card.id)}
                  className={`relative rounded-2xl transition cursor-pointer ${
                    isCrossed ? 'opacity-35 grayscale scale-95' : 'hover:-translate-y-1'
                  }`}
                >
                  <CardArt card={card} lang={lang} compact />
                  {isCrossed && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="text-5xl font-black text-rose-500 drop-shadow-lg">✕</span>
                    </div>
                  )}
                </div>

                {mode === 'encyclopedia' ? (
                  <p className="text-[11px] text-amber-100/75 px-1 leading-snug">
                    💡 {card.clues[lang]?.[0] || card.clues.en[0]}
                  </p>
                ) : (
                  onSelectQuickGuess && (
                    <button
                      onClick={() => {
                        onSelectQuickGuess(card.names.en);
                        onClose();
                      }}
                      className="w-full py-1 rounded-lg bg-emerald-600/80 hover:bg-emerald-500 text-white text-xs font-bold transition shadow"
                    >
                      🎯 {t(lang, 'submitGuess')}
                    </button>
                  )
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
