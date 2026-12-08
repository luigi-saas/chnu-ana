// ⚠️  Firebase configuration
// ---------------------------------------------------------------------------
// Paste the config object from
//   Firebase console → Project settings → General → Your apps → Web app
// (it looks like the object below, just with your own values).
//
// Then enable Realtime Database:
//   Firebase console → Build → Realtime Database → Create database
//   → Start in *test mode* (fine for a party game) or use the rules below.
//
// Recommended database rules (public party game, no personal data):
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
// Leave `apiKey` empty to keep the game in Solo Majlis (bots) mode.

export const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  databaseURL: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
};

/** True when a Realtime Database URL is configured. */
export function isFirebaseConfigured() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.databaseURL);
}
