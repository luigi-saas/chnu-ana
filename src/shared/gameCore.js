// ============================================================================
// Shared game modules — used by BOTH the real multiplayer server (server/*)
// and the offline in-browser Majlis (src/lib/offlineGame.js).
// Keeping them in one place guarantees identical rules in every mode.
// ============================================================================

export const BOT_PROFILES = [
  { name: 'Hajj Mimoun', avatar: 'tarbouche' },
  { name: 'Lalla Kenza', avatar: 'star' },
  { name: 'Moul Atay', avatar: 'atay' },
  { name: 'Chaibia', avatar: 'tagine' },
  { name: 'Zineb Fassi', avatar: 'lantern' },
  { name: 'Youssef Atlas', avatar: 'lion' },
];

const ROOM_WORDS = ['RIAD', 'ATAY', 'SAFI', 'FES', 'CASA', 'DARA', 'ZIN', 'ATLAS', 'SOUK', 'OUDA'];
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function randomRoomCode(existingCodes = new Set()) {
  for (let attempt = 0; attempt < 40; attempt++) {
    const prefix = ROOM_WORDS[Math.floor(Math.random() * ROOM_WORDS.length)].slice(0, 3);
    const suffix =
      CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)] +
      CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    const code = `${prefix}${suffix}`;
    if (!existingCodes.has(code)) return code;
  }
  return Math.random().toString(36).substring(2, 7).toUpperCase();
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Fill in sensible defaults so the AI answers accurately even when a card only
// declares the traits that make it special.
export function hydrateTraits(card) {
  const raw = card?.traits || {};
  const category = card?.category;
  const defaults = {
    living: category === 'animals' || category === 'celebrities',
    human: category === 'celebrities',
    edible: category === 'food',
    drink: false,
    sweet: false,
    hot: category === 'food',
    wearable: category === 'objects' && ['belgha', 'tarbouche', 'jellaba', 'palmhat'].includes(card?.artKey),
    household: category === 'objects' || category === 'food',
    metal: false,
    desert: false,
    flies: category === 'animals' && ['stork', 'seagull', 'ibis', 'flamingo'].includes(card?.artKey),
    sport: false,
    music: false,
    comedy: false,
  };
  return { ...defaults, ...raw };
}

// Smart AI Bot helper: evaluates a Yes/No question against a card's traits & text
export function evaluateBotVote(card, questionText = '') {
  if (!card) return 'maybe';
  const q = questionText.toLowerCase();
  const traits = hydrateTraits(card);

  if (/(animal|حيوان|animau|bête|creature)/i.test(q)) {
    return card.category === 'animals' ? 'yes' : 'no';
  }
  if (/(food|eat|edible|dish|meal|cook|ماكلة|كيتكال|كنتكال|أكل|طعام|mange|plat|cuisine)/i.test(q)) {
    return card.category === 'food' || traits.edible ? 'yes' : 'no';
  }
  if (/(drink|tea|beverage|شرب|كنتشرب|مشروب|boire|boisson)/i.test(q)) {
    return traits.drink ? 'yes' : 'no';
  }
  if (/(celebrit|famous|person|human|people|مشهور|إنسان|شخص|بنادم|personne|célébrité|humain)/i.test(q)) {
    return card.category === 'celebrities' || traits.human ? 'yes' : 'no';
  }
  if (/(object|thing|inanimate|جماد|حاجة|objet)/i.test(q)) {
    return card.category === 'objects' ? 'yes' : 'no';
  }
  if (/(living|alive|حي|كائن|vivant)/i.test(q)) {
    return traits.living ? 'yes' : 'no';
  }
  if (/(sweet|sugar|honey|حلو|سكر|عسل|sucré|miel)/i.test(q)) {
    return traits.sweet ? 'yes' : 'no';
  }
  if (/(friday|جمعة|vendredi)/i.test(q)) {
    return traits.friday || card.id === 'jellaba' || card.id === 'mbikhra-censer' ? 'yes' : 'no';
  }
  if (/(sport|football|soccer|world cup|كرة|رياضة|مونديال|foot)/i.test(q)) {
    return traits.sport ? 'yes' : 'no';
  }
  if (/(music|sing|rap|song|غناء|مغني|راب|موسيقى|chante|musique)/i.test(q)) {
    return traits.music || card.id === 'guembri-sintir' ? 'yes' : 'no';
  }
  if (/(comedy|funny|laugh|humor|كوميدي|ضحك|ممثل|humour|drôle|comédien)/i.test(q)) {
    return traits.comedy ? 'yes' : 'no';
  }
  if (/(woman|female|girl|امرأة|بنت|عيالات|femme|fille)/i.test(q)) {
    if (card.category !== 'celebrities') return 'no';
    return traits.gender === 'female' ? 'yes' : 'no';
  }
  if (/(man|male|رجل|راجل|homme)/i.test(q)) {
    if (card.category !== 'celebrities') return 'no';
    return traits.gender === 'male' ? 'yes' : 'no';
  }
  if (/(wear|clothes|hat|shoe|لبس|كتلبس|لباس|porter|vêtement)/i.test(q)) {
    return traits.wearable ? 'yes' : 'no';
  }
  if (/(house|home|salon|kitchen|دار|الدار|صالون|كوزينة|maison|cuisine)/i.test(q)) {
    return traits.household || card.category === 'food' ? 'yes' : 'no';
  }
  if (/(desert|sahara|صحراء|صحراوي|désert)/i.test(q)) {
    return traits.desert ? 'yes' : 'no';
  }
  if (/(fly|bird|wings|طير|كيطير|vole|oiseau)/i.test(q)) {
    return traits.flies ? 'yes' : 'no';
  }
  if (/(hot|warm|سخون|طايب|chaud)/i.test(q)) {
    return traits.hot || card.id === 'berrad-teapot' ? 'yes' : 'no';
  }

  return 'maybe';
}

// Single source of truth for turning a room into the JSON a given viewer may see.
// `revealAll` hides nothing; otherwise a player's own unguessed card is stripped
// and replaced by category + unlocked clues only (anti-cheat).
export function serializeRoom(room, viewerToken, getCardById) {
  const revealAll = room.status === 'round_end' || room.status === 'game_over';

  const players = room.players.map((p) => {
    const card = p.cardId ? getCardById(p.cardId) : null;
    const isViewer = p.token === viewerToken;
    const canSeeCard = revealAll || !isViewer || p.guessed;

    return {
      token: p.token,
      name: p.name,
      avatar: p.avatar,
      isBot: p.isBot,
      isHost: p.token === room.hostToken,
      connected: p.connected,
      score: p.score,
      roundScore: p.roundScore,
      guessed: p.guessed,
      guessRank: p.guessRank,
      cluesRevealed: p.cluesRevealed,
      penalty: p.penalty || 0,
      forfeit: revealAll ? p.forfeit || null : null,
      card: canSeeCard && card ? card : null,
      myHiddenMeta:
        isViewer && card
          ? {
              category: card.category,
              revealedClues: {
                en: card.clues.en.slice(0, p.cluesRevealed),
                fr: card.clues.fr.slice(0, p.cluesRevealed),
                ma: card.clues.ma.slice(0, p.cluesRevealed),
              },
              totalClues: card.clues.en.length,
            }
          : null,
    };
  });

  const activePlayer = room.players[room.currentTurnIndex] || null;

  return {
    code: room.code,
    viewerToken: viewerToken,
    status: room.status,
    settings: room.settings,
    currentRound: room.currentRound,
    totalRounds: room.settings.totalRounds,
    turnEndsAt: room.turnEndsAt,
    serverNow: Date.now(),
    activePlayerToken: activePlayer ? activePlayer.token : null,
    activeQuestion: room.activeQuestion,
    players,
    feed: room.feed.slice(-45),
  };
}

export function makeFeedItem(item) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now(),
    ...item,
  };
}
