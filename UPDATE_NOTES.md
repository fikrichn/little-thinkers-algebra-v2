# Update v2 — Marker + Brainrot

## 1. Fitur Marker — gambar di mana saja
File baru: `src/components/MarkerLayer.tsx`
Diubah: `src/App.tsx`, `src/index.css`

Cara pakai:
- Klik tombol **🖍️ Marker** di header, atau tombol bulat 🖍️ di pojok kanan bawah, atau kartu "Marker — Gambar di mana saja!" di hero.
- Setelah aktif, kursor jadi crosshair dan kamu bisa menggambar di **seluruh halaman** — di atas apel, kotak misteri, teks, di mana saja. Bisa pakai mouse maupun jari (touch).
- Toolbar muncul di bawah:
  - **Warna:** merah, oranye, kuning, hijau, biru, pink, ungu, hitam (8 warna)
  - **Ukuran:** Tipis / Sedang / Tebal / Stabilo
  - **Pen / Stabilo / Penghapus** — stabilo tembus pandang, penghapus benar-benar menghapus coretan
  - **Undo, Hapus semua, Sembunyikan/Tampilkan, Simpan PNG, Selesai**
- Coretan menempel di posisi halaman (ikut scroll), bukan cuma di layar. Kalau mode Marker dimatikan, coretan tetap ada dan bisa ditampilkan lagi.
- Simpan PNG mengunduh `coretan-aljabar.png` dengan latar krem seperti halaman.
- Catatan: saat Marker aktif, klik link/tombol di halaman tertahan dulu — klik **✅ Selesai** untuk kembali klik normal.

## 2. Penjelasan Brainrot / Meme — lebih kekinian
Diubah: `src/App.tsx` (copy ID + EN), `src/index.css`

Yang ditambah:
- Toggle **🧠 Brainrot ON/OFF** di header. Default ON. Kalau mau versi kalem untuk orang tua/guru, matikan saja — semua meme hilang, materi aslinya tetap utuh.
- Hero: "POV: kotak misteri nyimpen angka 2. Aura +1000, no cap. 🧠" + chip meme: Tung Tung Sahur, Tralalero Tralala, Bombardiro Crocodilo, Chill Guy, Sigma Boy, Skibidi.
- Tiap langkah apel (3 langkah) + tiap ide dasar (3 kartu) + tiap contoh sehari-hari dapat baris brainrot, contoh: "1 + 2 = 3. Let him cook, matematikanya gacor. 🔥"
- Section baru: **🧠 Kamus Brainrot Aljabar** — 6 kartu (x / Kotak Misteri, =, +, 3 apel, 1+2=3, Aljabar). Tiap kartu ada versi brainrot + arti aslinya, biar anak tebak dulu baru baca artinya.
- Versi "read-aloud" brainrot: "Woy, 3 apel. Hitung dong. Satu, dua, tiga. No cap."
- Bahasa default diubah dari EN ke ID, karena kamu pakai Bahasa Indonesia. Toggle EN/ID tetap ada.

## Build
- `npx tsc --noEmit` — lolos (0 error)
- `npm run build` — berhasil, `dist/` ter-build
- Tambahan: `.figma/make/site.json` (stub judul "Little Thinkers — Algebra") supaya `npm run build` bisa jalan di lokal — file ini tidak ada di zip aslinya dan bikin build lokal gagal sebelumnya.

## Fix GitHub Pages kosong (2026-11-28)
- Penyebab: Pages menyajikan source mentah (index.html 440 byte, script /src/main.tsx, placeholder <!-- figma:title --> belum diganti), bukan hasil build Vite. Repo di GitHub juga belum ada folder dist/ dan .github/.
- Perbaikan di v2 ini: base di vite.config.ts diubah jadi '/little-thinkers-algebra-v2/' (Figma tetap diutamakan kalau FIGMA_PUBLIC_URL diset), dan workflow .github/workflows/deploy.yml sudah dimasukkan ke project.
- Cara deploy yang benar: Settings > Pages > Source: GitHub Actions, lalu push. Jangan pakai "Deploy from a branch" dengan branch main / root.
- URL live: https://fikrichn.github.io/little-thinkers-algebra-v2/

## Shared Marker Online — Firebase (2026-11-28, v2-shared)
- Sebelumnya marker cuma lokal (hilang saat refresh, tidak terlihat orang lain).
- Sekarang: src/firebase.ts + MarkerLayer sync ke Firebase Realtime Database
  path drawings/little-thinkers-algebra-v2/strokes. Tiap goresan di-push
  dengan createdAt, semua pengunjung yang membuka web memuat list yang
  sama via onValue, live. Undo menghapus goresan terakhir di DB, Hapus
  Semua menghapus node itu untuk SEMUA orang (ada konfirmasi khusus).
- Kalau config masih PLACEHOLDER, otomatis fallback ke localStorage
  (mode Lokal, status kuning). Tidak crash.
- Status terlihat di bawah hint Marker: hijau Online / kuning Lokal / merah Offline.
- Yang HARUS dilakukan user sekali saja (lihat src/firebase.ts):
  1) console.firebase.google.com > Add project
  2) Realtime Database > Create > Test mode, asia-southeast1
  3) Settings > Web app > copy firebaseConfig > paste ke FIREBASE_CONFIG
  4) Realtime Database > Rules > paste isi firebase-rules.json, Publish
  5) git add . && git commit -m "shared marker firebase" && git push
  GitHub Actions akan build ulang, situs live tetap
  https://fikrichn.github.io/little-thinkers-algebra-v2/
- Peringatan: rules demo ini terbuka (.read/.write true) — siapa saja bisa
  menggambar dan menghapus. Jangan pakai untuk data sensitif.
- Dependensi baru: firebase ^13.4.0 (sudah ada di package.json).
