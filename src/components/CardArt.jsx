import React from 'react';
import { CATEGORIES } from '../shared/cards.js';

// Bespoke vector scenes for every Moroccan card without a raster photo,
// wrapped in a Moroccan arch + zellige frame so all 60 cards look cohesive and iconic!
function renderScene(artKey, c1, c2) {
  switch (artKey) {
    // --- ANIMALS ---
    case 'goat':
      return (
        <g>
          {/* Argan tree */}
          <path d="M100 185 V125 M100 135 L65 100 M100 130 L138 98 M100 148 L72 132" stroke="#78350F" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="62" cy="92" rx="30" ry="20" fill="#15803D" />
          <ellipse cx="138" cy="90" rx="32" ry="21" fill="#166534" />
          <ellipse cx="100" cy="78" rx="36" ry="22" fill="#15803D" />
          {/* Golden argan nuts */}
          <circle cx="52" cy="92" r="4" fill="#FBBF24" />
          <circle cx="146" cy="88" r="4" fill="#FBBF24" />
          <circle cx="96" cy="72" r="4" fill="#FBBF24" />
          {/* White goat perched on branch */}
          <ellipse cx="102" cy="62" rx="22" ry="13" fill="#FFFBEB" stroke="#78350F" strokeWidth="2" />
          <circle cx="122" cy="52" r="10" fill="#FFFBEB" stroke="#78350F" strokeWidth="2" />
          <path d="M118 43 Q112 31 104 35 M124 43 Q128 31 135 36" stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="125" cy="50" r="2" fill="#1E293B" />
          <path d="M126 61 L129 68" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M88 73 V86 M96 74 V86 M110 74 V86 M116 73 V85" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'lion':
      return (
        <g>
          {/* Atlas peaks */}
          <polygon points="30,180 75,115 120,180" fill="#991B1B" opacity="0.35" />
          <polygon points="85,180 135,108 180,180" fill="#7F1D1D" opacity="0.35" />
          {/* Dark majestic Atlas Lion mane */}
          <circle cx="100" cy="105" r="48" fill="#451A03" />
          <circle cx="100" cy="105" r="39" fill="#78350F" />
          {/* Face */}
          <ellipse cx="100" cy="107" rx="27" ry="29" fill="#F59E0B" />
          <circle cx="78" cy="82" r="8" fill="#D97706" />
          <circle cx="122" cy="82" r="8" fill="#D97706" />
          {/* Eyes & nose */}
          <circle cx="90" cy="101" r="3.5" fill="#1E293B" />
          <circle cx="110" cy="101" r="3.5" fill="#1E293B" />
          <polygon points="94,112 106,112 100,119" fill="#78350F" />
          <path d="M100 119 V126 M92 126 Q100 131 108 126" stroke="#451A03" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Crown star */}
          <polygon points="100,45 104,54 114,54 106,60 109,69 100,63 91,69 94,60 86,54 96,54" fill="#FBBF24" />
        </g>
      );
    case 'stork':
      return (
        <g>
          {/* Terracotta Chellah wall & nest */}
          <rect x="45" y="152" width="110" height="32" rx="4" fill="#C2410C" />
          <ellipse cx="100" cy="150" rx="46" ry="11" fill="#92400E" />
          <path d="M60 150 L140 146 M66 146 L132 153" stroke="#F59E0B" strokeWidth="2" />
          {/* Stork legs */}
          <path d="M95 145 L93 112 M106 145 L108 112" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
          {/* Body & black wing */}
          <ellipse cx="98" cy="98" rx="28" ry="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M74 95 Q98 86 118 106 Q92 114 74 95 Z" fill="#1E293B" />
          {/* Neck & head */}
          <path d="M116 90 Q126 68 118 54" stroke="#FFFFFF" strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="118" cy="52" r="9" fill="#FFFFFF" />
          <circle cx="120" cy="50" r="2.2" fill="#0F172A" />
          {/* Long orange beak */}
          <polygon points="126,49 162,56 126,56" fill="#EA580C" />
        </g>
      );
    case 'seagull':
      return (
        <g>
          {/* Atlantic waves & Essaouira blue boat */}
          <path d="M25 156 Q62 145 100 156 T175 156 V185 H25 Z" fill="#0284C7" />
          <path d="M55 152 L115 152 L105 166 L65 166 Z" fill="#1D4ED8" stroke="#FBBF24" strokeWidth="2" />
          {/* Flying seagull */}
          <path d="M42 88 Q74 56 100 84 Q126 56 158 88 Q126 76 100 96 Q74 76 42 88 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <ellipse cx="100" cy="92" rx="18" ry="10" fill="#FFFFFF" />
          <circle cx="116" cy="87" r="7" fill="#FFFFFF" />
          <polygon points="122,85 136,88 122,91" fill="#F59E0B" />
          <circle cx="118" cy="86" r="1.8" fill="#0F172A" />
        </g>
      );
    case 'horse':
      return (
        <g>
          {/* Noble Barb horse profile with ornate Tbourida bridle */}
          <path d="M62 175 L72 118 Q68 82 92 60 L90 44 L104 54 L116 43 L114 58 Q138 68 144 92 L124 102 L112 94 L116 135 L132 175 Z" fill="#7C2D12" />
          {/* Flowing dark mane */}
          <path d="M90 58 Q64 78 58 116" stroke="#1E293B" strokeWidth="10" fill="none" strokeLinecap="round" />
          {/* Gold & emerald Tbourida bridle */}
          <path d="M92 66 L138 90 M114 58 L122 96" stroke="#FBBF24" strokeWidth="3.5" />
          <circle cx="116" cy="76" r="5" fill="#10B981" stroke="#FBBF24" strokeWidth="2" />
          <circle cx="118" cy="68" r="2.8" fill="#FFFFFF" />
          {/* Decorative saddle blanket */}
          <path d="M65 135 Q92 126 116 138 L122 162 L62 162 Z" fill="#DC2626" stroke="#FBBF24" strokeWidth="3" />
        </g>
      );
    case 'tortoise':
      return (
        <g>
          <ellipse cx="100" cy="154" rx="58" ry="10" fill="#86EFAC" opacity="0.5" />
          {/* Legs & head */}
          <ellipse cx="66" cy="144" rx="9" ry="12" fill="#65A30D" />
          <ellipse cx="126" cy="144" rx="9" ry="12" fill="#65A30D" />
          <ellipse cx="146" cy="122" rx="14" ry="10" fill="#65A30D" />
          <circle cx="151" cy="119" r="2.3" fill="#0F172A" />
          {/* Geometric Moroccan-patterned shell */}
          <path d="M50 138 Q52 78 100 78 Q142 78 140 138 Z" fill="#CA8A04" stroke="#365314" strokeWidth="3" />
          <polygon points="100,86 116,104 108,128 92,128 84,104" fill="#15803D" stroke="#FEF08A" strokeWidth="2" />
          <line x1="50" y1="138" x2="140" y2="138" stroke="#FEF08A" strokeWidth="4" />
        </g>
      );
    case 'sardine':
      return (
        <g>
          {/* Three shimmering silver Atlantic sardines */}
          {[0, 1, 2].map((i) => {
            const y = 74 + i * 34;
            const dir = i === 1 ? -1 : 1;
            return (
              <g key={i} transform={`translate(100, ${y}) scale(${dir}, 1)`}>
                <path d="M-46 0 Q-12 -18 34 0 Q-12 18 -46 0 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
                <path d="M-42 0 Q-10 -8 30 0" stroke="#E0F2FE" strokeWidth="4" fill="none" />
                <polygon points="-44,0 -58,-11 -54,0 -58,11" fill="#0369A1" />
                <circle cx="20" cy="-2" r="2.5" fill="#0F172A" />
                <circle cx="2" cy="1" r="2" fill="#0369A1" />
                <circle cx="-10" cy="1" r="2" fill="#0369A1" />
              </g>
            );
          })}
        </g>
      );

    // --- FOOD ---
    case 'harira':
      return (
        <g>
          {/* Ornate Fassi Zaffa bowl */}
          <path d="M44 108 H156 Q152 162 100 164 Q48 162 44 108 Z" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3.5" />
          <path d="M48 124 H152" stroke="#1D4ED8" strokeWidth="3" strokeDasharray="6 4" />
          {/* Rich red-orange Harira soup */}
          <ellipse cx="100" cy="108" rx="54" ry="14" fill="#DC2626" />
          {/* Chickpeas, herbs & wooden ladle */}
          <circle cx="82" cy="107" r="4" fill="#FCD34D" />
          <circle cx="114" cy="111" r="4" fill="#FCD34D" />
          <circle cx="98" cy="104" r="3.5" fill="#FCD34D" />
          <circle cx="92" cy="112" r="3.5" fill="#16A34A" />
          <circle cx="108" cy="105" r="3.5" fill="#16A34A" />
          <path d="M124 104 L154 64" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
          {/* Steam */}
          <path d="M80 86 Q75 72 83 60 M102 82 Q97 68 105 56" stroke="#FDE68A" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'tanjia':
      return (
        <g>
          {/* glowing embers */}
          <ellipse cx="100" cy="166" rx="46" ry="9" fill="#EA580C" opacity="0.65" />
          {/* Clay Tanjia amphora urn */}
          <path d="M78 66 H122 L116 84 Q144 108 134 146 Q126 166 100 166 Q74 166 66 146 Q56 108 84 84 Z" fill="#C2410C" stroke="#7C2D12" strokeWidth="3" />
          {/* Handles */}
          <path d="M79 88 Q56 92 64 116" stroke="#9A3412" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M121 88 Q144 92 136 116" stroke="#9A3412" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Parchment paper tied with string */}
          <ellipse cx="100" cy="66" rx="24" ry="7" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <line x1="78" y1="73" x2="122" y2="73" stroke="#FDE68A" strokeWidth="3" />
        </g>
      );
    case 'msemen':
      return (
        <g>
          <ellipse cx="100" cy="146" rx="60" ry="18" fill="#1D4ED8" stroke="#FBBF24" strokeWidth="3" />
          {/* Stacked square golden Msemen flatbreads */}
          {[0, 1, 2].map((i) => (
            <polygon
              key={i}
              points={`100,${104 - i * 14} 145,${124 - i * 14} 100,${144 - i * 14} 55,${124 - i * 14}`}
              fill="#FCD34D"
              stroke="#B45309"
              strokeWidth="2.5"
            />
          ))}
          {/* Grilled spots & honey drizzle */}
          <path d="M84 96 Q100 106 116 94 Q102 114 96 106" stroke="#D97706" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="100" cy="92" r="8" fill="#FEF08A" stroke="#F59E0B" strokeWidth="2" />
        </g>
      );
    case 'rfissa':
      return (
        <g>
          {/* Large qasriya clay platter */}
          <ellipse cx="100" cy="144" rx="60" ry="22" fill="#B45309" stroke="#78350F" strokeWidth="3" />
          {/* Shredded trid & chicken & lentils */}
          <ellipse cx="100" cy="134" rx="50" ry="18" fill="#FDE68A" />
          <ellipse cx="100" cy="116" rx="28" ry="16" fill="#D97706" stroke="#92400E" strokeWidth="2" />
          {/* Quail eggs / dates garnish */}
          <ellipse cx="74" cy="130" rx="7" ry="5" fill="#FFFFFF" />
          <ellipse cx="126" cy="130" rx="7" ry="5" fill="#FFFFFF" />
          <circle cx="88" cy="138" r="3" fill="#78350F" />
          <circle cx="108" cy="140" r="3" fill="#78350F" />
          <circle cx="100" cy="136" r="3" fill="#78350F" />
        </g>
      );
    case 'chebakia':
      return (
        <g>
          {/* Honey flower Chebakia rosette */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="100"
              cy="115"
              rx="42"
              ry="19"
              fill="#B45309"
              stroke="#78350F"
              strokeWidth="2.5"
              transform={`rotate(${deg} 100 115)`}
            />
          ))}
          <circle cx="100" cy="115" r="18" fill="#D97706" />
          {/* Sesame seeds */}
          {[
            [88, 102], [112, 104], [100, 126], [84, 120], [116, 121],
            [98, 95], [105, 114], [94, 114], [75, 112], [125, 110],
          ].map(([x, y], idx) => (
            <circle key={idx} cx={x} cy={y} r="2.3" fill="#FEF08A" />
          ))}
        </g>
      );
    case 'atay':
      return (
        <g>
          {/* Decorated Moroccan tea glass with frothy rezza & fresh mint */}
          <polygon points="70,76 130,76 120,162 80,162" fill="#D97706" opacity="0.88" stroke="#FBBF24" strokeWidth="3" />
          {/* White foam crown */}
          <ellipse cx="100" cy="82" rx="28" ry="7" fill="#FEF9C3" />
          {/* Gold arabesque band */}
          <rect x="75" y="114" width="50" height="18" fill="none" stroke="#FDE047" strokeWidth="2.5" />
          {/* Fresh green mint leaves */}
          <ellipse cx="92" cy="70" rx="14" ry="7" transform="rotate(-25 92 70)" fill="#10B981" stroke="#065F46" strokeWidth="1.5" />
          <ellipse cx="110" cy="68" rx="14" ry="7" transform="rotate(20 110 68)" fill="#059669" stroke="#065F46" strokeWidth="1.5" />
        </g>
      );
    case 'sfenj':
      return (
        <g>
          {/* Two golden ring donuts threaded on palm string */}
          <path d="M65 56 Q100 35 135 58" stroke="#15803D" strokeWidth="3.5" fill="none" />
          <circle cx="88" cy="112" r="32" fill="none" stroke="#D97706" strokeWidth="16" />
          <circle cx="88" cy="112" r="32" fill="none" stroke="#FBBF24" strokeWidth="6" />
          <circle cx="116" cy="126" r="30" fill="none" stroke="#B45309" strokeWidth="15" />
          <circle cx="116" cy="126" r="30" fill="none" stroke="#F59E0B" strokeWidth="5" />
        </g>
      );

    // --- CELEBRITIES ---
    case 'bounou':
      return (
        <g>
          {/* Goalkeeper gloves + smiling Bono in green keeper kit */}
          <path d="M56 175 Q58 134 100 134 Q142 134 144 175 Z" fill="#059669" />
          <circle cx="100" cy="96" r="28" fill="#FDBA74" />
          <path d="M73 88 Q100 60 127 88 Q122 72 100 70 Q78 72 73 88 Z" fill="#1E293B" />
          <circle cx="90" cy="94" r="3" fill="#1E293B" />
          <circle cx="110" cy="94" r="3" fill="#1E293B" />
          {/* Famous big smile */}
          <path d="M86 106 Q100 119 114 106 Z" fill="#FFFFFF" stroke="#9A3412" strokeWidth="2" />
          {/* Keeper gloves */}
          <circle cx="54" cy="132" r="14" fill="#FBBF24" stroke="#047857" strokeWidth="3" />
          <circle cx="146" cy="132" r="14" fill="#FBBF24" stroke="#047857" strokeWidth="3" />
        </g>
      );
    case 'regragui':
      return (
        <g>
          {/* Coach suit + bald head + Dir Niya tactics */}
          <path d="M54 175 Q58 132 100 132 Q142 132 146 175 Z" fill="#1E293B" />
          <polygon points="92,134 108,134 103,168 97,168" fill="#DC2626" />
          <circle cx="100" cy="95" r="28" fill="#FDBA74" />
          {/* Neat beard */}
          <path d="M75 102 Q100 130 125 102 Q118 118 100 118 Q82 118 75 102 Z" fill="#1E293B" />
          <circle cx="90" cy="93" r="3" fill="#1E293B" />
          <circle cx="110" cy="93" r="3" fill="#1E293B" />
          <path d="M91 107 Q100 113 109 107" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Football badge */}
          <circle cx="122" cy="152" r="9" fill="#10B981" stroke="#FBBF24" strokeWidth="2" />
        </g>
      );
    case 'gad':
    case 'jamal':
      return (
        <g>
          {/* Spotlight comedy stage & microphone */}
          <polygon points="100,40 45,175 155,175" fill="#FDE047" opacity="0.18" />
          <path d="M58 175 Q62 134 100 134 Q138 134 142 175 Z" fill={artKey === 'gad' ? '#312E81' : '#B91C1C'} />
          <circle cx="100" cy="94" r="27" fill="#FDBA74" />
          <path d="M74 84 Q100 62 126 84" stroke="#1E293B" strokeWidth="10" fill="none" strokeLinecap="round" />
          <circle cx="90" cy="93" r="3" fill="#1E293B" />
          <circle cx="110" cy="93" r="3" fill="#1E293B" />
          <path d="M88 106 Q100 116 112 106" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Stand-up mic */}
          <line x1="136" y1="118" x2="136" y2="175" stroke="#94A3B8" strokeWidth="4" />
          <ellipse cx="136" cy="112" rx="8" ry="11" fill="#334155" stroke="#FBBF24" strokeWidth="2" />
        </g>
      );
    case 'saad':
    case 'toto':
      return (
        <g>
          {/* Pop / Rap star with stylish sunglasses & music notes */}
          <path d="M56 175 Q60 134 100 134 Q140 134 144 175 Z" fill={artKey === 'saad' ? '#7C3AED' : '#0F172A'} />
          <circle cx="100" cy="96" r="27" fill="#FDBA74" />
          <path d="M74 80 Q100 56 126 80" stroke="#1E293B" strokeWidth="12" fill="none" strokeLinecap="round" />
          {/* Cool shades */}
          <rect x="78" y="86" width="19" height="12" rx="3" fill="#111827" stroke="#FBBF24" strokeWidth="2" />
          <rect x="103" y="86" width="19" height="12" rx="3" fill="#111827" stroke="#FBBF24" strokeWidth="2" />
          <line x1="97" y1="91" x2="103" y2="91" stroke="#FBBF24" strokeWidth="2" />
          <path d="M90 109 Q100 116 110 109" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <text x="52" y="76" fontSize="22" fill="#FBBF24">♪</text>
          <text x="138" y="72" fontSize="22" fill="#10B981">♫</text>
        </g>
      );
    case 'samira':
      return (
        <g>
          {/* Moroccan Pop Diva with golden gown & flowing hair */}
          <path d="M56 88 Q54 142 68 160 L132 160 Q146 142 144 88 Q100 52 56 88 Z" fill="#451A03" />
          <path d="M58 175 Q64 136 100 136 Q136 136 142 175 Z" fill="#DB2777" stroke="#FBBF24" strokeWidth="2.5" />
          <circle cx="100" cy="96" r="25" fill="#FDBA74" />
          <circle cx="91" cy="94" r="3" fill="#1E293B" />
          <circle cx="109" cy="94" r="3" fill="#1E293B" />
          <path d="M91 107 Q100 114 109 107" stroke="#BE123C" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="74" cy="102" r="4" fill="#FBBF24" />
          <circle cx="126" cy="102" r="4" fill="#FBBF24" />
        </g>
      );
    case 'nawal':
      return (
        <g>
          {/* Olympic Champion with 1984 Gold Medal & Moroccan jersey */}
          <path d="M58 175 Q62 134 100 134 Q138 134 142 175 Z" fill="#DC2626" />
          <path d="M84 135 L100 158 L116 135" stroke="#059669" strokeWidth="5" fill="none" />
          <circle cx="100" cy="162" r="10" fill="#FBBF24" stroke="#FEF08A" strokeWidth="2" />
          <circle cx="100" cy="94" r="25" fill="#FDBA74" />
          <path d="M74 90 Q78 62 100 64 Q122 62 126 90" fill="#1E293B" />
          <circle cx="91" cy="94" r="3" fill="#1E293B" />
          <circle cx="109" cy="94" r="3" fill="#1E293B" />
          <path d="M90 106 Q100 114 110 106" stroke="#9A3412" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'kebbour':
      return (
        <g>
          {/* Kebbour: iconic yellow Rezza turban + thick mustache */}
          <path d="M56 175 Q60 136 100 136 Q140 136 144 175 Z" fill="#78350F" />
          <circle cx="100" cy="102" r="26" fill="#FDBA74" />
          {/* Big wrapped Rezza turban */}
          <ellipse cx="100" cy="76" rx="34" ry="18" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          <path d="M70 76 Q100 64 130 78 M74 84 Q100 74 126 84" stroke="#D97706" strokeWidth="2.5" fill="none" />
          <circle cx="90" cy="100" r="3" fill="#1E293B" />
          <circle cx="110" cy="100" r="3" fill="#1E293B" />
          {/* Iconic thick Kebbour mustache */}
          <path d="M80 114 Q100 105 120 114 Q100 120 80 114 Z" fill="#1E293B" />
        </g>
      );

    // --- OBJECTS ---
    case 'belgha':
      return (
        <g>
          {/* Pair of pointed canary-yellow Moroccan Babouches */}
          <g transform="rotate(-14 82 115)">
            <path d="M62 152 Q58 88 82 60 Q106 88 102 152 Q82 160 62 152 Z" fill="#FACC15" stroke="#A16207" strokeWidth="3" />
            <ellipse cx="82" cy="132" rx="13" ry="20" fill="#78350F" />
            <path d="M74 84 L82 72 L90 84" stroke="#B45309" strokeWidth="2.5" fill="none" />
          </g>
          <g transform="rotate(12 122 118)">
            <path d="M102 155 Q98 91 122 63 Q146 91 142 155 Q122 163 102 155 Z" fill="#EAB308" stroke="#A16207" strokeWidth="3" />
            <ellipse cx="122" cy="135" rx="13" ry="20" fill="#78350F" />
            <path d="M114 87 L122 75 L130 87" stroke="#FEF08A" strokeWidth="2.5" fill="none" />
          </g>
        </g>
      );
    case 'tarbouche':
      return (
        <g>
          {/* Crimson Fez hat with black silk tassel */}
          <polygon points="68,74 132,74 142,148 58,148" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <ellipse cx="100" cy="74" rx="32" ry="8" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <ellipse cx="100" cy="148" rx="42" ry="9" fill="#991B1B" />
          {/* Black silk tassel (choucha) */}
          <path d="M100 72 Q134 68 146 112" stroke="#111827" strokeWidth="4" fill="none" />
          <polygon points="142,108 154,108 158,136 138,136" fill="#111827" />
        </g>
      );
    case 'fanous':
      return (
        <g>
          {/* Glowing pierced brass Moroccan lantern */}
          <circle cx="100" cy="115" r="48" fill="#FDE047" opacity="0.25" />
          <line x1="100" y1="38" x2="100" y2="58" stroke="#FBBF24" strokeWidth="3" />
          <polygon points="100,56 124,78 76,78" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <rect x="76" y="78" width="48" height="62" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
          <polygon points="84,86 100,86 92,132 84,132" fill="#EC4899" opacity="0.8" />
          <polygon points="100,86 116,86 116,132 108,132" fill="#06B6D4" opacity="0.8" />
          <polygon points="92,132 100,86 108,132" fill="#FEF08A" />
          <polygon points="76,140 124,140 100,164" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
        </g>
      );
    case 'jellaba':
      return (
        <g>
          {/* Traditional hooded Moroccan Jellaba with golden sfifa */}
          <polygon points="100,46 120,68 80,68" fill="#0F766E" stroke="#FBBF24" strokeWidth="2" />
          <path d="M74 68 L44 108 L58 118 L72 98 V168 H128 V98 L142 118 L156 108 L126 68 Z" fill="#0D9488" stroke="#115E59" strokeWidth="2.5" />
          {/* Golden Sfifa trim down center */}
          <line x1="100" y1="68" x2="100" y2="168" stroke="#FBBF24" strokeWidth="5" />
          {[82, 94, 106, 118, 130].map((y) => (
            <circle key={y} cx="100" cy={y} r="2.5" fill="#FEF08A" />
          ))}
        </g>
      );
    case 'zellige':
      return (
        <g>
          {/* 8-pointed Khatem Zellige geometric star */}
          <rect x="56" y="71" width="88" height="88" fill="#1D4ED8" stroke="#FBBF24" strokeWidth="3" />
          <rect x="56" y="71" width="88" height="88" fill="#059669" stroke="#FEF3C7" strokeWidth="3" transform="rotate(45 100 115)" />
          <circle cx="100" cy="115" r="24" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="3" />
          <polygon points="100,97 105,110 118,115 105,120 100,133 95,120 82,115 95,110" fill="#FFFFFF" />
        </g>
      );
    case 'kessa':
      return (
        <g>
          {/* Hammam scrubbing mitt + soap bubbles */}
          <rect x="68" y="72" width="64" height="76" rx="28" fill="#1F2937" stroke="#E11D48" strokeWidth="3" />
          <rect x="72" y="144" width="56" height="16" rx="3" fill="#E11D48" />
          <line x1="74" y1="152" x2="126" y2="152" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Bubbles */}
          <circle cx="58" cy="84" r="9" fill="#E0F2FE" opacity="0.85" />
          <circle cx="144" cy="96" r="11" fill="#E0F2FE" opacity="0.85" />
          <circle cx="136" cy="74" r="6" fill="#E0F2FE" opacity="0.85" />
        </g>
      );
    case 'zarbia':
      return (
        <g>
          {/* Amazigh red & saffron diamond carpet with fringes */}
          <rect x="58" y="62" width="84" height="106" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          {/* Fringes */}
          {[64, 76, 88, 100, 112, 124, 136].map((x) => (
            <g key={x}>
              <line x1={x} y1="52" x2={x} y2="62" stroke="#FEF3C7" strokeWidth="2.5" />
              <line x1={x} y1="168" x2={x} y2="178" stroke="#FEF3C7" strokeWidth="2.5" />
            </g>
          ))}
          <polygon points="100,76 128,115 100,154 72,115" fill="none" stroke="#FBBF24" strokeWidth="4" />
          <polygon points="100,94 114,115 100,136 86,115" fill="#1E293B" stroke="#FEF3C7" strokeWidth="2.5" />
        </g>
      );
    case 'guembri':
      return (
        <g>
          {/* Gnawa 3-string Guembri lute */}
          <line x1="100" y1="44" x2="100" y2="112" stroke="#451A03" strokeWidth="9" strokeLinecap="round" />
          <rect x="74" y="106" width="52" height="64" rx="14" fill="#D97706" stroke="#78350F" strokeWidth="3.5" />
          <circle cx="100" cy="132" r="9" fill="#451A03" />
          {/* 3 strings */}
          <line x1="96" y1="50" x2="96" y2="156" stroke="#FEF3C7" strokeWidth="1.5" />
          <line x1="100" y1="50" x2="100" y2="156" stroke="#FEF3C7" strokeWidth="1.5" />
          <line x1="104" y1="50" x2="104" y2="156" stroke="#FEF3C7" strokeWidth="1.5" />
        </g>
      );
    // --- NEW ANIMALS ---
    case 'flamingo':
      return (
        <g>
          {/* Lagoon water */}
          <path d="M20 158 Q60 148 100 158 T180 158 V206 H20 Z" fill="#0E7490" opacity="0.55" />
          {/* Two flamingos */}
          {[
            { x: 78, s: 1 },
            { x: 128, s: 0.82 },
          ].map((f, i) => (
            <g key={i} transform={`translate(${f.x} 0) scale(${f.s}) translate(${-f.x} 22)`}>
              <path d="M70 150 L74 108" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" />
              <path d="M82 150 L80 110" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="80" cy="104" rx="20" ry="14" fill="#F9A8D4" stroke="#DB2777" strokeWidth="2" />
              <path d="M94 96 Q108 84 104 62 Q100 50 90 52" stroke="#F9A8D4" strokeWidth="8" fill="none" strokeLinecap="round" />
              <circle cx="89" cy="50" r="7" fill="#FBCFE8" stroke="#DB2777" strokeWidth="1.6" />
              <path d="M84 48 Q74 46 74 54 Q78 54 83 53" fill="#111827" />
              <circle cx="90" cy="48" r="1.6" fill="#111827" />
              <path d="M62 102 Q78 92 92 106 Q78 114 62 102 Z" fill="#F472B6" />
            </g>
          ))}
        </g>
      );
    case 'mule':
      return (
        <g>
          <ellipse cx="100" cy="166" rx="52" ry="9" fill="#A8A29E" opacity="0.45" />
          {/* Pack sacks */}
          <rect x="76" y="76" width="30" height="30" rx="7" fill="#CA8A04" stroke="#78350F" strokeWidth="2.5" />
          <rect x="104" y="80" width="26" height="26" rx="7" fill="#B45309" stroke="#78350F" strokeWidth="2.5" />
          {/* Mule body */}
          <ellipse cx="100" cy="112" rx="40" ry="24" fill="#78716C" />
          <path d="M74 130 V166 M98 132 V166 M118 130 V166 M136 126 V164" stroke="#57534E" strokeWidth="8" strokeLinecap="round" />
          {/* Long-necked head */}
          <path d="M132 100 Q146 74 140 52" stroke="#78716C" strokeWidth="17" fill="none" strokeLinecap="round" />
          <ellipse cx="139" cy="50" rx="14" ry="11" fill="#A8A29E" stroke="#57534E" strokeWidth="2" />
          <path d="M128 41 L126 29 M145 40 L149 28" stroke="#57534E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="143" cy="48" r="2.4" fill="#1C1917" />
          <path d="M152 55 Q158 57 152 60" stroke="#44403C" strokeWidth="2.5" fill="none" />
          {/* Big ears */}
          <ellipse cx="128" cy="34" rx="4" ry="11" transform="rotate(-18 128 34)" fill="#57534E" />
          <ellipse cx="152" cy="33" rx="4" ry="11" transform="rotate(18 152 33)" fill="#57534E" />
          {/* Tail */}
          <path d="M60 104 Q46 118 50 138" stroke="#57534E" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'ibis':
      return (
        <g>
          {/* Souss cliffs */}
          <path d="M20 176 L60 148 L100 172 L140 144 L182 176 V206 H20 Z" fill="#B45309" opacity="0.5" />
          {/* Glossy green-black ibis body */}
          <ellipse cx="98" cy="112" rx="30" ry="18" fill="#0F766E" />
          <path d="M74 108 Q98 98 120 120 Q94 128 74 108 Z" fill="#134E4A" />
          {/* Legs */}
          <path d="M92 128 V160 M106 128 V158" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
          <path d="M86 162 H98 M100 160 H112" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
          {/* Neck & bald red head */}
          <path d="M112 100 Q124 82 122 66" stroke="#0F766E" strokeWidth="11" fill="none" strokeLinecap="round" />
          <circle cx="122" cy="62" r="10" fill="#DC2626" />
          <circle cx="126" cy="59" r="2.2" fill="#111827" />
          {/* Long decurved beak */}
          <path d="M130 68 Q150 74 154 96" stroke="#9F1239" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Shaggy crest */}
          <path d="M114 54 Q118 44 126 48" stroke="#134E4A" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'oyster':
      return (
        <g>
          <ellipse cx="100" cy="164" rx="54" ry="10" fill="#0E7490" opacity="0.35" />
          {/* Open shell halves */}
          <path d="M56 156 Q60 112 100 104 Q140 112 144 156 Q100 172 56 156 Z" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
          <path d="M62 106 Q66 74 100 66 Q134 74 138 106 Q100 118 62 106 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
          {/* Pearl / oyster flesh */}
          <ellipse cx="100" cy="112" rx="34" ry="16" fill="#E2E8F0" />
          <circle cx="100" cy="110" r="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="96" cy="106" r="2.5" fill="#FFFFFF" />
          {/* Shell ridges */}
          {[-3, -1, 1, 3].map((i) => (
            <line key={i} x1={100 + i * 12} y1="70" x2={100 + i * 20} y2="104" stroke="#94A3B8" strokeWidth="1.6" opacity="0.7" />
          ))}
          {/* Lemon wedge */}
          <path d="M146 148 A16 16 0 0 1 172 148 Z" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <path d="M150 148 L168 148 M159 138 L159 148" stroke="#FACC15" strokeWidth="1.6" />
        </g>
      );
    case 'scorpion':
      return (
        <g>
          {/* Desert sand */}
          <path d="M18 168 Q60 152 100 166 T182 160 V206 H18 Z" fill="#FBBF24" opacity="0.45" />
          {/* Curled tail */}
          <path d="M68 132 Q40 128 44 100 Q48 74 74 76 Q92 80 90 96" stroke="#B45309" strokeWidth="10" fill="none" strokeLinecap="round" />
          <polygon points="90,96 100,74 78,80" fill="#B45309" />
          <polygon points="86,88 96,70 76,76" fill="#0F172A" />
          {/* Body */}
          <ellipse cx="112" cy="132" rx="26" ry="18" fill="#C2410C" stroke="#7C2D12" strokeWidth="2.5" />
          <ellipse cx="126" cy="120" rx="12" ry="9" fill="#9A3412" />
          {/* Pincers */}
          <path d="M92 122 Q74 112 66 122" stroke="#B45309" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M64 118 Q54 108 62 100 Q72 104 70 118" fill="#B45309" />
          <path d="M104 148 Q88 158 82 152" stroke="#B45309" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M82 156 Q72 164 66 156 Q72 148 82 156 Z" fill="#B45309" />
          {/* Legs */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path d={`M${106 + i * 8} 146 Q${100 + i * 8} 162 ${110 + i * 8} 168`} stroke="#92400E" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
          ))}
          {/* Glow ring */}
          <circle cx="140" cy="82" r="6" fill="#4ADE80" opacity="0.75" />
          <circle cx="156" cy="96" r="3.5" fill="#4ADE80" opacity="0.55" />
        </g>
      );

    // --- NEW FOOD ---
    case 'mechoui':
      return (
        <g>
          {/* Brass platter */}
          <ellipse cx="100" cy="152" rx="58" ry="22" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <ellipse cx="100" cy="146" rx="46" ry="16" fill="#FBBF24" opacity="0.7" />
          {/* Roasted lamb haunch */}
          <ellipse cx="98" cy="126" rx="34" ry="26" fill="#92400E" />
          <ellipse cx="92" cy="118" rx="24" ry="16" fill="#B45309" />
          {/* Bone */}
          <path d="M128 132 L152 116" stroke="#FFFBEB" strokeWidth="8" strokeLinecap="round" />
          <circle cx="154" cy="113" r="6" fill="#FEF3C7" />
          {/* Cumin & almonds */}
          {[[80, 138], [96, 144], [112, 136], [86, 128], [104, 152]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill="#78350F" />
          ))}
          {[[70, 144], [126, 146], [94, 154]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="5" ry="3" fill="#FCD34D" />
          ))}
          {/* Smoke wisps */}
          <path d="M74 96 Q68 82 76 70 M104 92 Q98 78 106 66" stroke="#E7E5E4" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
        </g>
      );
    case 'bissara':
      return (
        <g>
          {/* Deep clay bowl */}
          <path d="M42 104 H158 Q152 158 100 160 Q48 158 42 104 Z" fill="#7C2D12" stroke="#431407" strokeWidth="3" />
          {/* Green fava purée */}
          <ellipse cx="100" cy="104" rx="56" ry="16" fill="#65A30D" />
          <ellipse cx="100" cy="102" rx="44" ry="11" fill="#84CC16" />
          {/* Olive oil pool */}
          <ellipse cx="100" cy="101" rx="24" ry="7" fill="#FACC15" opacity="0.85" />
          {/* Cumin dust */}
          {[[78, 100], [90, 106], [112, 98], [124, 104], [100, 96]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.8" fill="#78350F" />
          ))}
          {/* Steam */}
          <path d="M84 84 Q78 70 86 58 M116 82 Q110 68 118 56" stroke="#D9F99D" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Bread wedge */}
          <path d="M140 140 Q160 128 172 148 Q156 162 140 150 Z" fill="#FCD34D" stroke="#B45309" strokeWidth="2.5" />
        </g>
      );
    case 'seffa':
      return (
        <g>
          {/* Mound of vermicelli */}
          <ellipse cx="100" cy="150" rx="58" ry="18" fill="#1D4ED8" stroke="#FBBF24" strokeWidth="3" />
          <path d="M52 148 Q56 92 100 80 Q144 92 148 148 Q100 166 52 148 Z" fill="#FCD34D" stroke="#B45309" strokeWidth="2.5" />
          {/* Noodle strands */}
          <path d="M62 132 Q80 116 98 130 Q116 144 136 128 M70 108 Q88 94 104 106 Q120 118 138 104" stroke="#F59E0B" strokeWidth="2.2" fill="none" />
          {/* Cinnamon & powdered sugar crown */}
          <path d="M74 96 Q100 78 126 96 Q100 88 74 96 Z" fill="#FEF3C7" />
          <circle cx="100" cy="86" r="6" fill="#FEF9C3" />
          <circle cx="84" cy="94" r="4" fill="#92400E" />
          <circle cx="116" cy="94" r="4" fill="#92400E" />
          {/* Toasted almonds */}
          {[[90, 90], [110, 89], [100, 100], [78, 84], [124, 84]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="4.5" ry="3" fill="#FDE68A" stroke="#B45309" strokeWidth="1" />
          ))}
        </g>
      );
    case 'batbout':
      return (
        <g>
          {/* Griddle */}
          <ellipse cx="100" cy="156" rx="58" ry="16" fill="#52525B" stroke="#3F3F46" strokeWidth="3" />
          {/* Puffed round breads */}
          <circle cx="80" cy="120" r="32" fill="#FCD34D" stroke="#B45309" strokeWidth="3" />
          <circle cx="126" cy="126" r="28" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
          {/* Char spots */}
          {[[70, 108], [88, 124], [76, 132], [120, 116], [134, 132]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.2" fill="#92400E" opacity="0.75" />
          ))}
          {/* Steam */}
          <path d="M80 78 Q74 64 82 52 M126 88 Q120 74 128 62" stroke="#FEF3C7" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'orangeblossom':
      return (
        <g>
          {/* Bitter orange blossoms on branch */}
          <path d="M30 158 Q74 132 108 104 Q132 86 158 74" stroke="#15803D" strokeWidth="5" fill="none" strokeLinecap="round" />
          <ellipse cx="66" cy="136" rx="17" ry="9" transform="rotate(-25 66 136)" fill="#16A34A" />
          <ellipse cx="112" cy="100" rx="16" ry="8" transform="rotate(-30 112 100)" fill="#15803D" />
          {/* Five-petal white blossoms */}
          {[[92, 118], [132, 88], [56, 150]].map(([cx, cy], i) => (
            <g key={i}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse key={deg} cx={cx} cy={cy - 9} rx="6" ry="9" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.2" transform={`rotate(${deg} ${cx} ${cy})`} />
              ))}
              <circle cx={cx} cy={cy} r="4" fill="#FBBF24" />
            </g>
          ))}
          {/* Distilled bottle */}
          <path d="M140 104 h18 v14 l10 22 v26 a8 8 0 0 1 -8 8 h-22 a8 8 0 0 1 -8 -8 v-26 l10 -22 Z" fill="#A5F3FC" opacity="0.8" stroke="#0E7490" strokeWidth="2.5" />
          <rect x="141" y="94" width="16" height="12" rx="3" fill="#CA8A04" />
        </g>
      );

    // --- NEW CELEBRITIES (music / comedy / literature) ---
    case 'dizzy': {
      return (
        <g>
          {/* Rap star: dark hoodie, shades, mic & Casablanca skyline */}
          <path d="M50 175 Q56 130 100 130 Q144 130 150 175 Z" fill={artKey === 'dizzy' ? '#111827' : '#0F172A'} />
          <path d="M74 132 Q100 150 126 132" stroke="#374151" strokeWidth="6" fill="none" />
          <circle cx="100" cy="94" r="27" fill="#FDBA74" />
          <path d="M73 84 Q100 58 127 84 Q124 66 100 64 Q76 66 73 84 Z" fill="#1E293B" />
          {/* Shades */}
          <rect x="76" y="86" width="20" height="13" rx="3" fill="#111827" stroke="#FBBF24" strokeWidth="2" />
          <rect x="104" y="86" width="20" height="13" rx="3" fill="#111827" stroke="#FBBF24" strokeWidth="2" />
          <line x1="96" y1="91" x2="104" y2="91" stroke="#FBBF24" strokeWidth="2" />
          <path d="M90 108 Q100 115 110 108" stroke="#7C2D12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Gold chain */}
          <path d="M84 132 Q100 148 116 132" stroke="#FBBF24" strokeWidth="3" fill="none" />
          {/* Mic */}
          <line x1="146" y1="116" x2="146" y2="176" stroke="#94A3B8" strokeWidth="4" />
          <ellipse cx="146" cy="110" rx="7" ry="10" fill="#334155" stroke="#FBBF24" strokeWidth="2" />
          <text x="46" y="72" fontSize="20" fill="#FBBF24">♪</text>
        </g>
      );
    }
    case 'soultan':
    case 'tiskat': {
      const female = artKey !== 'soultan';
      return (
        <g>
          {/* Soul / pop singer with flowing hair, gown and floating notes */}
          {female ? (
            <path d="M56 86 Q52 142 66 162 L134 162 Q148 142 144 86 Q100 48 56 86 Z" fill="#3B0764" />
          ) : (
            <path d="M72 86 Q100 58 128 86 Q124 66 100 64 Q76 66 72 86 Z" fill="#1E293B" />
          )}
          <path d="M58 175 Q64 136 100 136 Q136 136 142 175 Z" fill={female ? '#DB2777' : '#0E7490'} stroke="#FBBF24" strokeWidth="2.5" />
          <circle cx="100" cy="96" r="25" fill="#FDBA74" />
          <circle cx="91" cy="94" r="3" fill="#1E293B" />
          <circle cx="109" cy="94" r="3" fill="#1E293B" />
          <path d="M91 107 Q100 115 109 107" stroke="#BE123C" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Gold earrings & necklace */}
          <circle cx="75" cy="104" r="4" fill="#FBBF24" />
          <circle cx="125" cy="104" r="4" fill="#FBBF24" />
          <path d="M86 136 Q100 150 114 136" stroke="#FBBF24" strokeWidth="3.5" fill="none" />
          <text x="42" y="74" fontSize="20" fill="#FBBF24">♪</text>
          <text x="152" y="96" fontSize="16" fill="#10B981">♫</text>
        </g>
      );
    }
    case 'ouali': {
      return (
        <g>
          {/* Sitcom actor: suit, expressive raised eyebrow & clapperboard */}
          <path d="M54 175 Q58 132 100 132 Q142 132 146 175 Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth="2" />
          <polygon points="92,134 108,134 103,166 97,166" fill="#F8FAFC" />
          <circle cx="100" cy="96" r="27" fill="#FDBA74" />
          <path d="M73 86 Q100 58 127 86 Q122 70 100 68 Q78 70 73 86 Z" fill="#1E293B" />
          <circle cx="91" cy="95" r="3" fill="#1E293B" />
          <circle cx="109" cy="95" r="3" fill="#1E293B" />
          <path d="M88 108 Q100 117 112 108" stroke="#9A3412" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Raised eyebrow */}
          <path d="M84 86 Q91 79 98 85" stroke="#1E293B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Clapperboard */}
          <rect x="60" y="140" width="32" height="24" rx="3" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <path d="M62 146 L90 140 M70 142 L78 148 M80 140 L88 146" stroke="#0F172A" strokeWidth="2" />
        </g>
      );
    }
    case 'tahar': {
      return (
        <g>
          {/* Novelist with glasses, scarf & stack of books */}
          <path d="M54 175 Q58 132 100 132 Q142 132 146 175 Z" fill="#78350F" />
          <path d="M84 132 Q100 148 116 132" stroke="#0D9488" strokeWidth="9" fill="none" strokeLinecap="round" />
          <circle cx="100" cy="96" r="27" fill="#FDBA74" />
          <path d="M73 84 Q100 60 127 84 Q122 68 100 66 Q78 68 73 84 Z" fill="#E2E8F0" />
          {/* Reading glasses */}
          <circle cx="90" cy="96" r="9" fill="none" stroke="#78350F" strokeWidth="2.5" />
          <circle cx="110" cy="96" r="9" fill="none" stroke="#78350F" strokeWidth="2.5" />
          <line x1="99" y1="96" x2="101" y2="96" stroke="#78350F" strokeWidth="2.5" />
          <path d="M92 111 Q100 117 108 111" stroke="#9A3412" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Books */}
          <rect x="56" y="152" width="34" height="8" rx="2" fill="#DC2626" />
          <rect x="60" y="144" width="30" height="8" rx="2" fill="#0D9488" />
          <rect x="116" y="146" width="30" height="8" rx="2" fill="#FBBF24" />
        </g>
      );
    }

    // --- NEW OBJECTS ---
    case 'palmhat':
      return (
        <g>
          {/* Woven doum palm sun hat */}
          <ellipse cx="100" cy="150" rx="66" ry="20" fill="#CA8A04" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="100" cy="146" rx="56" ry="15" fill="#EAB308" />
          <path d="M62 108 Q100 62 138 108 Q100 128 62 108 Z" fill="#D97706" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="100" cy="106" rx="38" ry="12" fill="#EAB308" />
          {/* Weave lines */}
          {[86, 96, 106, 116, 126].map((y) => (
            <path key={y} d={`M${40 + (y - 86) * 4} ${y + 34} Q100 ${y + 10} ${160 - (y - 86) * 4} ${y + 34}`} stroke="#A16207" strokeWidth="1.8" fill="none" opacity="0.8" />
          ))}
          {[70, 90, 110, 130].map((x) => (
            <path key={x} d={`M${x} ${118 + Math.abs(100 - x) * 0.12} Q${x + 4} 138 ${x + 10} 158`} stroke="#A16207" strokeWidth="1.6" fill="none" opacity="0.75" />
          ))}
          <circle cx="100" cy="104" r="4" fill="#84CC16" />
        </g>
      );
    case 'coussousplate':
      return (
        <g>
          {/* Two-tier couscoussier */}
          <path d="M62 96 H138 Q136 128 100 128 Q64 128 62 96 Z" fill="#0EA5E9" stroke="#075985" strokeWidth="3" />
          <ellipse cx="100" cy="96" rx="38" ry="10" fill="#38BDF8" />
          <path d="M56 128 H144 Q140 168 100 168 Q60 168 56 128 Z" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <path d="M60 142 Q100 150 140 142" stroke="#FBBF24" strokeWidth="3" fill="none" />
          {/* Handles */}
          <path d="M58 108 Q38 112 46 128" stroke="#92400E" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M142 108 Q162 112 154 128" stroke="#92400E" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Steam */}
          <path d="M84 84 Q78 70 86 58 M112 84 Q106 70 114 58" stroke="#E0F2FE" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case 'baltahammam':
      return (
        <g>
          {/* Colorful plastic hammam bucket */}
          <path d="M60 100 H140 L130 162 Q100 174 70 162 Z" fill="#0891B2" stroke="#0E7490" strokeWidth="3" />
          <ellipse cx="100" cy="100" rx="40" ry="11" fill="#22D3EE" stroke="#0E7490" strokeWidth="3" />
          <ellipse cx="100" cy="100" rx="28" ry="7" fill="#0E7490" />
          {/* Handle */}
          <path d="M64 100 Q100 66 136 100" stroke="#F97316" strokeWidth="5" fill="none" />
          <path d="M96 66 H104" stroke="#F97316" strokeWidth="5" />
          {/* Soap bubbles & kessa glove */}
          <circle cx="160" cy="96" r="10" fill="#E0F2FE" opacity="0.9" />
          <circle cx="40" cy="112" r="7" fill="#E0F2FE" opacity="0.85" />
          <circle cx="150" cy="76" r="5" fill="#E0F2FE" opacity="0.8" />
          <rect x="64" y="108" width="20" height="6" rx="3" fill="#F97316" opacity="0.9" />
        </g>
      );
    case 'chacha':
      return (
        <g>
          {/* Painted Moroccan tea glass with amber tea & foam */}
          <path d="M72 74 H128 L120 158 Q100 168 80 158 Z" fill="#D97706" opacity="0.9" stroke="#FBBF24" strokeWidth="3" />
          <ellipse cx="100" cy="76" rx="28" ry="7" fill="#FEF9C3" />
          <ellipse cx="100" cy="76" rx="20" ry="4.5" fill="#FDE047" />
          {/* Gold zellige band */}
          <rect x="76" y="112" width="48" height="16" fill="none" stroke="#FDE047" strokeWidth="2.5" />
          {[84, 94, 104, 114].map((x) => (
            <circle key={x} cx={x} cy={120} r="2" fill="#FEF08A" />
          ))}
          {/* Mint sprig & high-pour stream */}
          <ellipse cx="92" cy="66" rx="15" ry="7" transform="rotate(-22 92 66)" fill="#10B981" stroke="#065F46" strokeWidth="1.5" />
          <path d="M150 34 Q136 56 128 70" stroke="#FCD34D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="152" cy="30" rx="10" ry="6" fill="#E2E8F0" opacity="0.8" />
        </g>
      );
    case 'jar':
      return (
        <g>
          {/* Terracotta khabia water jar */}
          <path d="M74 66 H126 L118 86 Q150 108 142 142 Q134 170 100 170 Q66 170 58 142 Q50 108 82 86 Z" fill="#C2410C" stroke="#7C2D12" strokeWidth="3" />
          <path d="M60 128 Q100 140 140 128" stroke="#FBBF24" strokeWidth="3" fill="none" />
          {/* Painted zellige motif */}
          <polygon points="100,100 116,120 100,140 84,120" fill="#0D9488" stroke="#FEF3C7" strokeWidth="2.5" />
          <circle cx="100" cy="120" r="5" fill="#FBBF24" />
          {/* Lid & cup */}
          <ellipse cx="100" cy="64" rx="26" ry="7" fill="#0D9488" stroke="#134E4A" strokeWidth="2.5" />
          <circle cx="100" cy="55" r="5" fill="#FBBF24" stroke="#92400E" strokeWidth="2" />
          {/* Water droplets */}
          <path d="M150 116 Q158 126 150 132 Q142 126 150 116 Z" fill="#38BDF8" opacity="0.9" />
          <path d="M46 128 Q52 136 46 140 Q40 136 46 128 Z" fill="#38BDF8" opacity="0.75" />
        </g>
      );
    case 'mbikhra':
    default:
      return (
        <g>
          {/* Brass Mbikhra incense burner with fragrant Oud smoke */}
          <path d="M94 68 Q84 52 98 40 M108 70 Q118 54 104 42" stroke="#E2E8F0" strokeWidth="3" fill="none" strokeLinecap="round" />
          <polygon points="74,98 126,98 114,74 86,74" fill="#F59E0B" stroke="#92400E" strokeWidth="2.5" />
          <path d="M70 98 H130 L116 130 H84 Z" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
          <rect x="94" y="130" width="12" height="24" fill="#B45309" />
          <ellipse cx="100" cy="158" rx="28" ry="8" fill="#D97706" stroke="#78350F" strokeWidth="2.5" />
        </g>
      );
  }
}

export default function CardArt({ card, hidden = false, lang = 'en', compact = false, showName = true }) {
  if (hidden || !card) {
    return (
      <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-xl bg-[#0F256E] select-none">
        <img
          src="/cards/mystery-back.jpg"
          alt="Mystery Moroccan Card"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent flex flex-col items-center justify-center p-3 text-center">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-400 text-slate-950 font-display font-bold text-2xl sm:text-3xl flex items-center justify-center shadow-lg animate-bounce">
            ؟
          </div>
          <span className="mt-2 font-display font-bold text-amber-300 text-sm sm:text-base drop-shadow">
            شنو أنا؟
          </span>
          <span className="text-[11px] text-amber-100/90 font-semibold tracking-wide">
            CHNU ANA?
          </span>
        </div>
      </div>
    );
  }

  const categoryMeta = CATEGORIES.find((c) => c.id === card.category) || CATEGORIES[0];
  const [c1, c2, bgLight] = card.palette || ['#1D4ED8', '#F59E0B', '#FEF3C7'];
  const displayName = card.names?.[lang] || card.names?.en;

  return (
    <div
      className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border-2 shadow-xl flex flex-col justify-between bg-slate-900 select-none group"
      style={{ borderColor: categoryMeta.accent || '#F59E0B' }}
    >
      {/* Artwork area */}
      <div className="relative flex-1 w-full overflow-hidden">
        {card.image ? (
          <>
            <img
              src={card.image}
              alt={displayName}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Moroccan arch vignette so photos sit inside the card language */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: `inset 0 0 0 3px ${categoryMeta.accent || '#F59E0B'}55, inset 0 -34px 34px -18px rgba(2,6,23,0.75)`,
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 opacity-30 mix-blend-soft-light"
              style={{ background: `linear-gradient(to top, ${c1}, transparent)` }}
            />
          </>
        ) : (
          <svg
            viewBox="0 0 200 220"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          >
            <defs>
              <linearGradient id={`grad-${card.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={c1} />
                <stop offset="100%" stopColor={c2} />
              </linearGradient>
            </defs>
            {/* Outer Zellige frame */}
            <rect width="200" height="220" fill={`url(#grad-${card.id})`} />
            <rect x="8" y="8" width="184" height="204" rx="10" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="6 4" />
            {/* Moroccan Keyhole / Moorish Arch */}
            <path
              d="M24 204 V96 C24 52 62 24 100 18 C138 24 176 52 176 96 V204 Z"
              fill={bgLight}
              stroke="#FBBF24"
              strokeWidth="4"
            />
            {renderScene(card.artKey, c1, c2)}
          </svg>
        )}

        {/* Category badge */}
        <div
          className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-md flex items-center gap-1 backdrop-blur-sm"
          style={{ backgroundColor: `${categoryMeta.color}E6` }}
        >
          <span>{categoryMeta.icon}</span>
          {!compact && <span className="truncate max-w-[110px]">{categoryMeta.label[lang]?.split('(')[0]}</span>}
        </div>
      </div>

      {/* Card nameplate */}
      {showName && (
        <div className="bg-slate-950/95 border-t border-amber-400/40 px-2.5 py-2 text-center">
          <div className={`font-display font-bold text-amber-100 leading-tight ${compact ? 'text-xs line-clamp-1' : 'text-xs sm:text-sm line-clamp-2'}`}>
            {displayName}
          </div>
        </div>
      )}
    </div>
  );
}
