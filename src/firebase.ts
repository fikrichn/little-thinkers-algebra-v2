// Firebase — shared marker (nomor 2: coretan dilihat semua orang online)
//
// CARA AKTIFKAN (5 menit, sekali saja):
// 1. Buka https://console.firebase.google.com > Add project
//    Nama bebas, misal "little-thinkers-marker". Analytics boleh dimatikan.
// 2. Di project itu: Build > Realtime Database > Create Database
//    Pilih "Start in test mode", lokasi asia-southeast1 (Singapore).
// 3. Project settings (ikon gerigi) > Your apps > Web app </> > Register
//    Copy objek firebaseConfig yang muncul.
// 4. Paste config itu ke FIREBASE_CONFIG di bawah, ganti yang PLACEHOLDER.
//    Lalu commit + push seperti biasa. GitHub Actions akan build ulang.
//    Catatan: apiKey Firebase Web BUKAN password rahasia — dia identifier
//    publik. Yang melindungi data adalah Realtime Database Rules, bukan apiKey.
//    Untuk demo ini rules dibuka (baca/tulis semua orang) — lihat
//    firebase-rules.json. Siapa saja bisa menggambar DAN menghapus.
//    Kalau mau dibatasi nanti, ubah rules-nya di Firebase Console.
//
// Kalau config masih PLACEHOLDER, marker jalan dalam mode LOKAL saja
// (coretan tersimpan di localStorage perangkat itu, tidak dishare).
// Tidak ada error, tidak ada crash — cuma statusnya "Lokal".

import { initializeApp, type FirebaseApp } from "firebase/app";
import { getDatabase, type Database } from "firebase/database";

// GANTI BAGIAN INI dengan config dari Firebase Console kamu.
// Contoh bentuknya:
// {
//   apiKey: "AIzaSy...",
//   authDomain: "little-thinkers-marker.firebaseapp.com",
//   databaseURL: "https://little-thinkers-marker-default-rtdb.asia-southeast1.firebasedatabase.app",
//   projectId: "little-thinkers-marker",
//   storageBucket: "little-thinkers-marker.appspot.com",
//   messagingSenderId: "1234567890",
//   appId: "1:1234567890:web:abcdef...",
// }
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCBE9ag5K8shCM_OGR4uw1fy0TE8gTBfmw",
  authDomain: "little-thinkers-marker.firebaseapp.com",
  databaseURL: "https://little-thinkers-marker-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "little-thinkers-marker",
  storageBucket: "little-thinkers-marker.firebasestorage.app",
  messagingSenderId: "341195696342",
  appId: "1:341195696342:web:d46e4b143ea0fe6d964177",
} as const;

export const SHARED_DRAWING_PATH = "drawings/little-thinkers-algebra-v2/strokes";

function isPlaceholder(cfg: typeof FIREBASE_CONFIG): boolean {
  return (
    !cfg.apiKey ||
    cfg.apiKey.includes("PASTE_") ||
    !cfg.databaseURL ||
    cfg.databaseURL.includes("PASTE_")
  );
}

export const firebaseEnabled = !isPlaceholder(FIREBASE_CONFIG);

let app: FirebaseApp | null = null;
let db: Database | null = null;

if (firebaseEnabled) {
  try {
    app = initializeApp({ ...FIREBASE_CONFIG });
    db = getDatabase(app);
  } catch (e) {
    console.warn("[marker] Firebase gagal di-init, pakai mode lokal:", e);
    app = null;
    db = null;
  }
}

export function getSharedDb(): Database | null {
  return firebaseEnabled ? db : null;
}
