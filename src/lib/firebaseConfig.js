// ⚠️  Firebase configuration
// ---------------------------------------------------------------------------
// Values are read from environment variables at BUILD time (Vite inlines
// `import.meta.env.VITE_*`), so nothing secret ever needs to be committed.
//
// On Vercel:  Project → Settings → Environment Variables   (add for Production,
//             Preview and Development), then **redeploy** — Vite bakes env vars
//             into the bundle, so a running deployment will not pick up changes.
//
// Local dev:  copy `.env.example` to `.env` and fill it in (`.env` is ignored
//             by git). `npm run dev` reads it automatically.
//
// Required keys (Firebase console → Project settings → General → Your apps):
//   VITE_FIREBASE_API_KEY        = AIza…
//   VITE_FIREBASE_DATABASE_URL   = https://<project>-default-rtdb.<region>.firebasedatabase.app
//   VITE_FIREBASE_PROJECT_ID     = <project>
// Optional:
//   VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_STORAGE_BUCKET,
//   VITE_FIREBASE_MESSAGING_SENDER_ID, VITE_FIREBASE_APP_ID
//
// Alternative: put the whole Firebase config object in ONE variable as JSON:
//   VITE_FIREBASE_CONFIG = {"apiKey":"…","databaseURL":"…","projectId":"…"}
//
// Then enable Realtime Database (Build → Realtime Database → Create database)
// with these rules:
// {
//   "rules": {
//     "rooms": {
//       ".read": true,
//       ".write": true,
//       "$room": { ".validate": "newData.hasChildren(['code','status'])" }
//     }
//   }
// }
//
// Without a databaseURL the game simply runs in Solo Majlis (bots) mode.

// `import.meta.env` is replaced statically by Vite — properties must be written
// out literally (no dynamic `env[key]` lookups) or they will not be inlined.
const env = import.meta.env || {};

let fromJson = {};
if (env.VITE_FIREBASE_CONFIG) {
  try {
    fromJson = JSON.parse(env.VITE_FIREBASE_CONFIG);
  } catch {
    console.warn('[firebase] VITE_FIREBASE_CONFIG is not valid JSON — ignoring it.');
  }
}

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || fromJson.apiKey || '',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || fromJson.authDomain || '',
  databaseURL: env.VITE_FIREBASE_DATABASE_URL || fromJson.databaseURL || '',
  projectId: env.VITE_FIREBASE_PROJECT_ID || fromJson.projectId || '',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || fromJson.storageBucket || '',
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || fromJson.messagingSenderId || '',
  appId: env.VITE_FIREBASE_APP_ID || fromJson.appId || '',
};

/** True when a Realtime Database URL is configured (this is the on/off switch). */
export function isFirebaseConfigured() {
  return Boolean(firebaseConfig.databaseURL);
}

/** Human-readable reason the backend is off — surfaced in the UI. */
export function firebaseConfigIssue() {
  if (isFirebaseConfigured()) return null;
  return 'missing_database_url';
}
