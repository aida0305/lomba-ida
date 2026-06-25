# 🥈 DETEKTIF ALGORITMA
**"Temukan Kesalahan, Susun Solusi!"**

Media Pembelajaran Interaktif (KID) Muatan Keterampilan Koding dan Kecerdasan Artifisial (KKA) Fase A (Kelas 1–2 SD), Elemen Berpikir Komputasional, Subunit Pemanfaatan Algoritma Sederhana.

## ✨ Fitur Unggulan
- **100% Offline Capable**: Berjalan tanpa server lokal maupun instalasi rumit, cukup klik ganda `index.html`.
- **Desain UI Edukasi Premium**: Replikasi antarmuka cerah ceria dengan standar *Professional Polish* (Glassmorphism, Bento Grid, Kartun Ramah Anak Usia 6–8 Tahun).
- **Pembelajaran Berbasis Game (Gamification)**:
  - 📚 **Dashboard Materi**: Mengamati urutan vs acak, konsep dasar algoritma kehidupan sehari-hari (gosok gigi, buat susu, cuci tangan), logika pemecahan masalah (tanaman layu, buku basah, mainan berantakan).
  - 🎮 **Dashboard Game**: 5 Arena permainan seru (Detektif Algoritma 20 Level, Susun Langkah Drag & Drop, Robot Mengikuti Perintah Grid 5x5, Puzzle Urutan Gambar, Pilih Solusi Tepat) dilengkapi XP, Nyawa ❤️, dan Bintang ⭐.
  - 📝 **Dashboard Latihan**: 20 Soal interaktif dengan Timer, Progress Bar, Umpan Balik langsung, dan Penilaian Otomatis (Perlu Bimbingan hingga Istimewa).
- **Rekam Jejak & Apresiasi Otomatis**:
  - 🏅 **Koleksi Badge Digital**: Penghargaan bertingkat (Agen Pemula, Detektif Algoritma, Master Algoritma) + efek Confetti.
  - 📜 **Sertifikat Digital**: Pembuatan otomatis bergambar badge resmi dengan fitur unduh gambar siap cetak (PNG).
  - 🌟 **Jurnal Refleksi**: Penilaian mandiri sikap dan pemahaman peserta didik.
- **Penyimpanan Lokal (localStorage)**: Semua XP, level terjawab, identitas, dan status tersimpan otomatis di perangkat secara aman.
- **Dukungan Responsif & Dark Mode**: Mengikuti layar Desktop (Sidebar), Tablet, hingga Smartphone (Bottom Navigation) serta mode gelap malam hari yang nyaman bagi mata.

## 📁 Struktur Kode
```text
detektif-algoritma/
├── index.html          # Gerbang utama aplikasi interaktif
├── README.md           # Dokumentasi proyek
├── manifest.json       # Web App Manifest
├── css/
│   ├── style.css       # Gaya visual utama & bentukan komponen premium
│   ├── responsive.css  # Penyesuaian tata letak berbagai resolusi layar
│   └── darkmode.css    # Variasi tema gelap (Dark Mode)
├── js/
│   ├── app.js          # Inisialisasi awal, Splash Screen & Identitas Acak
│   ├── storage.js      # Pengelola database lokal (localStorage)
│   ├── navigation.js   # Kontrol navigasi tab & sidebar
│   ├── theme.js        # Pengelola Dark Mode & Fullscreen
│   ├── material.js     # Modul penggerak konten & animasi observasi materi
│   ├── game1.js        # Mesin permainan 1: Cari Kesalahan (20 Level)
│   ├── game2.js        # Mesin permainan 2: Susun Kartu Langkah
│   ├── game3.js        # Mesin permainan 3: Robot Grid 5x5 (10 Level)
│   ├── game4.js        # Mesin permainan 4: Puzzle Urutan Gambar
│   ├── game5.js        # Mesin permainan 5: Pilih Solusi Tepat
│   ├── quiz.js         # Evaluasi latihan 20 soal ganda & kalkulator skor
│   ├── badge.js        # Pengecek syarat kelulusan & pemberi badge
│   ├── certificate.js  # Generator sertifikat kanvas PNG beresolusi tinggi
│   └── confetti.js     # Mesin partikel perayaan kemenangan
└── assets/             # Penyimpanan aset suara dan ilustrasi cadangan
```

## 🚀 Cara Menjalankan
1. Ekstrak file ZIP proyek ke dalam folder komputer atau smartphone Anda.
2. Buka file `index.html` menggunakan aplikasi browser apa saja (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).
3. Isi Nama dan pilih Kelas Anda (Kelas 1 atau Kelas 2), lalu mulai berpetualang!
