import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';

// Firebase тохиргоо .env файлаас уншигдана (.env.example-ийг үзнэ үү).
export const isFirebaseConfigured = Boolean(
  process.env.REACT_APP_FIREBASE_API_KEY && process.env.REACT_APP_FIREBASE_PROJECT_ID
);

const app = initializeApp({
  // Хоосон түлхүүртэй үед getAuth алдаа шидэж хуудас цагаан болохоос сэргийлнэ.
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || 'not-configured',
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || 'not-configured',
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
});

export const auth = getAuth(app);
export const db = getFirestore(app);

// Жинхэнэ төсөлд хүрэхгүйгээр компьютер дээрээ турших горим.
if (process.env.REACT_APP_USE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}
