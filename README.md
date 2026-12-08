# Chnu Ana? (شنو أنا؟) 🇲🇦

**Chnu Ana?** (*"What Am I?"* in Moroccan Darija) is a real-time multiplayer browser party game inspired by Morocco's culture. Every player gets a secret Moroccan card placed above their head — **everyone else in the room can see your card, except YOU!**

Ask clever Yes/No questions, get live votes from the Majlis, unlock cultural clues, cross suspects off your Elimination Helper, and be the first to shout **"Chnu Ana!"**

---

## ✨ Features

- **Real-Time Multiplayer (2–8 Players):** works on static hosting via **Firebase Realtime Database** (host-authoritative rooms, per-player redacted views, public room discovery) *and* via Express + Socket.IO when you run your own server. Private room codes, shareable `?room=CODE` invite links, and an automatic **Solo Majlis** fallback when no backend is present.
- **🔴 Live Show Mode (SAYS Challenge style):** a host toggle that turns the majlis into a show — the panel answers **Yes/No only**, anyone still unguessed when the round ends takes a point penalty (0/5/10/15) and draws a trilingual Moroccan **forfeit**, and the live screen adds a pulsing **LIVE** badge, a hot-seat spotlight with per-player status dots, and a forfeit reveal on the round recap. Inspired by [SAYS' *Who Am I?*](https://www.youtube.com/watch?v=-2Zf-Y-YtFo).
- **Anti-Cheat Server Secrecy:** The server serializes personalized game states per player — your own unguessed forehead card is never sent over the wire until you guess it or the round ends.
- **Moroccan AI Bots (*Hajj Mimoun, Lalla Kenza, Moul Atay...*):** Jump straight into a match solo or fill out a friend group with bots that answer Yes/No questions based on card traits and take turns guessing.
- **5 Moroccan Card Categories (79 Cards, all with real photography):** every card now shows a genuine, freely-licensed photo (Wikimedia Commons) instead of an illustration — always shown on the forehead card, so players get real faces, real dishes and real places.
  - 🐪 **Animals of Morocco (15):** Barbary Macaque, Sahara Camel, Fennec Fox, Argan Tree Goat, Atlas Lion, White Stork (*Bellarj*), Yellow-legged Gull, Tbourida Barb Horse, Spur-thighed Tortoise (*Fekroun*), Atlantic Sardine, Greater Flamingo, Sous Valley Mule (*Bghal*), Northern Bald Ibis, Dakhla Oyster, Sahara Scorpion.
  - 🍲 **Moroccan Food (15):** Chicken Tagine, Friday Couscous, Pastilla, Harira, Tanjia Marrakchia, Msemen, Rfissa, Chebakia, Moroccan Mint Tea (*Atay*), Sfenj, Mechoui Lamb Skewers, Bissara, Seffa Medfouna, Batbout, Orange Blossom Water (*Ma Zahra*).
  - ⭐ **Moroccan Celebrities (18):** Achraf Hakimi, Hakim Ziyech, Yassine Bounou, Walid Regragui, Hicham El Guerrouj, Mustapha El Haddaoui, Gad Elmaleh, Jamel Debbouze, Sofia Boutella, Nora Fatehi, Saad Lamjarred, Faudel, Amel Bent, Nawal El Moutawakel, Rachid El Ouali, Tahar Ben Jelloun, Leïla Slimani, Ibtissam Tiskat.
  - 🫖 **Moroccan Objects (18):** Berrad Teapot, Yellow Leather Babouche (*Belgha*), Red Tarbouche, Brass Fanous Lantern, Hooded Jellaba, Zellige Mosaic Tile, Hammam Kessa (*Kiis*), Amazigh Zarbia Carpet, Gnawa Guembri, Mbikhra Incense Burner, Doum Palm Hat, Beldi Couscous Steamer, Hammam Bucket (*Balta*), Tea Glass (*Charb*), Clay Water Jar (*Khabia*), Amazigh Silver Jewellery, Argan Oil, Ramadan Lanterns.
  - 🕌 **Moroccan Landmarks (13) — new:** Jemaa el-Fnaa, Chefchaouen Blue City, Aït Benhaddou, Koutoubia, Volubilis, Todgha Gorge, Chouara Tannery, Legzira Arches, Erg Chebbi Dunes, Bab Mansour, Kasbah of the Udayas, Bahia Palace, Chellah Necropolis.
  - `CREDITS.md` lists the source file and licence for every photo.
- **Friendly Moroccan Game Audio (100% synthesized — zero downloads):**
  - Warm **Hijaz/Andalusian** melodies played on an oud-style pluck, plus **bendir**, **darbuka (tek)** and **qraqeb** percussion.
  - Distinct friendly cues for: your turn, a new question, votes, clue reveals, correct guess, "so close!", gentle wrong guess, round start/end, and the final podium fanfare.
  - A soft generative **majlis ambience** loop (82 BPM) plays under the game, with separate **music** and **SFX** toggles in the header (both saved to your browser).
- **Full Multilingual Switcher (EN / FR / الدارجة):** Instant switching between **English**, **Français**, and **Moroccan Darija** (with RTL layout support), plus forgiving fuzzy-matching so guesses work in English, French, Arabic script, or Latin Darija!

---

## 🌐 Three backends, one codebase (auto-detected)

| Mode | When | What you get |
| --- | --- | --- |
| **🌍 Shared Majlis (Firebase)** | `src/lib/firebaseConfig.js` has a `databaseURL` | **Real multiplayer on static hosting** — room codes, guests, public room list, cross-device play. No server needed |
| **Online Majlis (Socket.IO)** | `/api/health` returns JSON | Real multiplayer from a Node server (`npm start`) |
| **Solo Majlis** | No backend configured | Instant play vs Moroccan AI bots, entirely in-browser |

Detection order: **Socket.IO server → Firebase → Solo**. Each mode runs the *same* rules engine and the same anti-cheat serialization.

👉 **Want rooms + public games on Vercel? → [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)** (2 minutes, free tier).
Configure it with **Vercel environment variables** — `VITE_FIREBASE_DATABASE_URL` is the switch — then **redeploy**.
Locally, copy `.env.example` to `.env`.

**Where is `VITE_FIREBASE_API_KEY`?** Firebase console → ⚙️ **Project settings** → **General** → scroll to *Your apps* → your Web app → **Config** → the `apiKey` field (`AIza…`). The `VITE_` prefix is added by you; it just tells Vite to expose the value to the browser. Full walkthrough: [FIREBASE_SETUP.md](./FIREBASE_SETUP.md#-where-exactly-do-i-find-vite_firebase_api_key).

> Vercel cannot run Socket.IO at all (no long-lived Node process). Firebase Realtime Database fills that gap; without it the game still plays perfectly against bots.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start unified dev server (Express + Socket.IO + Vite HMR on 0.0.0.0:3000)
npm run dev

# Run automated server & multiplayer tests
npm test

# Build & run for production
npm run build
npm start
```
