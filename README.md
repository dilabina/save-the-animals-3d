# SAVE THE ANIMALS – 3D PUZZLE ADVENTURE 🐾

**Save The Animals – 3D Puzzle Adventure** adalah game teka-teki petualangan 3D interaktif untuk Android dengan karakter hewan lucu dan menggemaskan. Tujuan utama pemain adalah menyelamatkan hewan yang terjebak di dalam ruangan, gua es, lembah permen, gurun, dan pulau ajaib dengan cara menarik pin atau membuka penghalang menggunakan urutan yang benar.

---

## 🌟 FITUR UTAMA GAME

### 1. Desain & Grafik Kartun 3D Pastel
- Palet warna lembut dan menenangkan: *Baby Blue*, *Pastel Pink*, *Lavender*, *Mint Green*, dan *Cream*.
- Karakter hewan 3D bergaya kartun chibi dengan ekspresi wajah ceria, pipi merona (*blush*), mata berbinar, dan telinga yang bergerak.
- Tampilan UI modern, tombol membulat (*rounded buttons*) dengan efek sentuh bouncy, serta ikon visual imut.
- Tampilan responsif optimal untuk ponsel dan tablet Android.

### 2. Audio & Efek Suara Prosedural
- Musik latar (*BGM*) ceria dan menenangkan yang disintesis secara langsung menggunakan Web Audio API (100% *self-contained*, tanpa dependensi file eksternal yang rentan gagal dimuat).
- Efek suara interaktif: tarikan pin logam, gemericik air, desisan uap lahar padam, gelinding batu berat, suara gembira hewan, dan jingle kemenangan.
- Opsi Pengaturan (*Settings*) lengkap untuk mengaktifkan/menonaktifkan musik & SFX serta mengatur volume secara mandiri.

### 3. 10 Karakter Hewan 3D Lengkap
Setiap hewan memiliki model karakter 3D unik, proporsi tubuh khas, serta animasi (*idle*, berjalan, melompat, bahagia, tidur, dan sorak kemenangan):
1. **Mimi Si Kucing (Cat)** – Kucing lincah penyuka susu hangat (*Pastel Peach*).
2. **Cici Si Kelinci (Rabbit)** – Kelinci bertelinga panjang yang gemar melompat (*Snow White & Pink*).
3. **Bao Bao Si Panda (Panda)** – Panda gembul penyuka bambu manis (*Monochrome Pastel*).
4. **Lucky Si Puppy (Dog)** – Anak anjing setia yang selalu ceria (*Caramel Gold*).
5. **Koda Si Beruang (Bear)** – Beruang bertubuh hangat dan ramah (*Honey Brown*).
6. **Rusty Si Rubah (Fox)** – Rubah cerdik berekor lebat berujung salju (*Coral Amber*).
7. **Pippo Si Penguin (Penguin)** – Penguin pemberani penyuka seluncur es (*Navy & Bright Orange*).
8. **Mochi Si Koala (Koala)** – Koala lembut penyuka tidur siang (*Lavender Slate*).
9. **Nugget Si Hamster (Hamster)** – Hamster bulat dengan pipi tembem (*Butter Cream*).
10. **Bambi Si Rusa (Deer)** – Rusa anggun berbintik dengan mata bening (*Soft Fawn*).

### 4. Gameplay Pin Rescue Puzzle & Sistem Fisika Nyata
- **Mekanika Tarik Pin:** Sentuh atau geser pin emas untuk menariknya keluar dari chamber 3D.
- **Interaksi Elemen Cairan (Air & Lava):** 
  - Alirkan partikel **Air** ke arah **Lava Panas** untuk memadamkannya secara seketika menjadi batu obsidian padat yang aman dipijak!
- **Batu Gelinding (Boulders):** Jatuhkan batu besar untuk menimbun lubang duri atau menggencet monster nakal.
- **Rintangan & Musuh:** Jebakan duri merah tajam dan monster goblin ungu nakal yang menghalangi jalan.
- **Suaka Penyelamatan:** Pintu keluar bercahaya hijau (*Sanctuary Gate*) di mana hewan akan melangkah keluar dengan sorak-sorai dan pesta konfeti bintang.

### 5. 30 Level Teka-Teki Bertahap (5 Dunia)
Seluruh 30 level memiliki solusi logis yang telah dirancang dan teruji secara cermat:
- **Dunia 1: Green Forest (Level 1–6)** – Pengenalan dasar tarik pin, penimbunan duri dengan batu, dan penyelamatan hewan hutan.
- **Dunia 2: Frozen Land (Level 7–12)** – Penggunaan air dingin untuk membekukan lahar dan luncuran es.
- **Dunia 3: Candy Valley (Level 13–18)** – Melawan monster nakal dengan batu permen dan strategi multi-pin.
- **Dunia 4: Desert World (Level 19–24)** – Teka-teki piramida bertingkat, aliran oasis, dan jebakan pasir.
- **Dunia 5: Magic Island (Level 25–30)** – Level puncak penyelamatan kembar (dua hewan sekaligus), kristal sihir, dan pesta kemenangan akbar!

### 6. Galeri Suaka Satwa 3D (Animal Collection)
- Penampil 3D interaktif di mana pemain dapat memutar (*orbit drag*) model hewan 360 derajat.
- Tombol aksi animasi interaktif: **Lompat**, **Ceria**, dan **Tidur**.
- Menampilkan status koleksi, nama hewan, jenis, habitat, dan kisah latar belakangnya.

### 7. Booster & Bantuan Permainan
- **💡 Hint:** Menampilkan panah 3D bercahaya emas yang menunjuk pin yang harus ditarik berikutnya.
- **↩️ Undo:** Membatalkan tarikan pin terakhir dan mengembalikannya ke posisi semula.
- **⏭️ Skip:** Melewati level teka-teki yang sulit.
- **🛡️ Shield (Extra Heart):** Memberikan perisai magis yang melindungi hewan dari 1 kali sentuhan bahaya.

### 8. Sistem Ekonomi, Hadiah Harian & Prestasi
- Dapatkan koin dan rating 1–3 bintang berdasarkan performa di setiap level.
- **Kalender Hadiah Harian (Daily Rewards):** Hadiah bertingkat 7 hari dengan koin dan booster gratis.
- **Pencapaian (Achievements):** 6 misi tantangan dengan hadiah koin melimpah.
- Penyimpanan lokal otomatis (*LocalStorage*) untuk level terakhir, koleksi hewan, inventaris item, bintang, dan koin.

---

## 📁 STRUKTUR FOLDER PROYEK

```
save-the-animals-3d/
├── index.html                   # Halaman utama aplikasi game
├── manifest.json                # Web App Manifest Android PWA
├── sw.js                        # Service Worker untuk mode offline penuh
├── README.md                    # Dokumentasi lengkap proyek
├── css/
│   └── style.css                # Desain tema kartun pastel responsif
├── js/
│   ├── vendor/
│   │   └── three.min.js         # Engine 3D Three.js mandiri offline
│   ├── audio.js                 # Generator musik & SFX Web Audio API
│   ├── characters.js            # 10 Model 3D hewan & animasi prosedural
│   ├── puzzles.js               # Konfigurasi 30 level di 5 dunia
│   ├── engine.js                # Chamber 3D, fisika partikel, pin & AI
│   ├── storage.js               # Pengelola penyimpanan data permainan
│   └── app.js                   # Kontroler UI, navigasi & alur game
├── assets/
│   └── icons/
│       ├── icon-192.png         # Ikon aplikasi 192x192 px
│       └── icon-512.png         # Ikon aplikasi 512x512 px
└── android/
    ├── capacitor.config.json    # Konfigurasi Capacitor Android
    ├── AndroidManifest.xml      # Manifest izin & konfigurasi Android
    └── build.gradle             # Skrip build Gradle Android Studio
```

---

## 🚀 CARA MENJALANKAN & MENGUJI GAME

Game ini dirancang murni berbasis standar web modern (HTML5, Canvas/WebGL, CSS3, ES6) sehingga dapat langsung diuji di berbagai browser komputer maupun ponsel tanpa perlu kompilasi rumit:

### Opsi 1: Buka Langsung di Browser
Cukup buka file `index.html` menggunakan browser Chrome, Edge, atau Firefox:
```powershell
Start-Process "C:\Users\YOGA\.gemini\antigravity\scratch\save-the-animals-3d\index.html"
```

### Opsi 2: Menggunakan Local Web Server (Direkomendasikan)
Jika ingin menguji fitur Service Worker atau PWA:
```powershell
# Menggunakan Node npx serve (jika ada):
npx serve "C:\Users\YOGA\.gemini\antigravity\scratch\save-the-animals-3d"

# Atau menggunakan ekstensi Live Server di Antigravity IDE / VS Code
```

---

## 📱 CARA MEMBANGUN MENJADI APK ANDROID

Proyek ini telah dilengkapi dengan struktur dan konfigurasi Android bawaan. Anda dapat mem-build APK melalui salah satu metode berikut:

### Metode 1: Menggunakan Capacitor CLI (Paling Cepat & Modern)
1. Buka terminal di folder proyek:
   ```bash
   cd "C:\Users\YOGA\.gemini\antigravity\scratch\save-the-animals-3d"
   ```
2. Inisialisasi dan pasang dependensi Capacitor:
   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap add android
   npx cap sync
   ```
3. Buka proyek di Android Studio untuk build APK:
   ```bash
   npx cap open android
   ```
4. Di Android Studio, klik menu **Build > Build Bundle(s) / APK(s) > Build APK(s)**. File APK siap dipasang di smartphone Android!

### Metode 2: Menggunakan Android Studio Standalone WebView
1. Buka Android Studio, pilih **Open an Existing Project** dan arahkan ke folder `android/`.
2. Salin seluruh isi folder proyek (`index.html`, `css/`, `js/`, `assets/`) ke dalam folder `android/app/src/main/assets/`.
3. Buat sebuah `MainActivity.java` dengan komponen `WebView` yang memuat `file:///android_asset/index.html`.
4. Klik **Build > Generate Signed Bundle / APK**.

### Metode 3: Install Langsung sebagai PWA (Progressive Web App)
Aplikasi telah dilengkapi dengan `manifest.json` dan `sw.js`. Cukup buka URL game di browser Google Chrome pada Android, lalu ketuk menu titik tiga (⋮) dan pilih **"Tambahkan ke Layar Utama" (Add to Home screen)** atau **"Instal Aplikasi"**. Game akan terpasang di smartphone seperti aplikasi APK native dengan layar penuh (*standalone*).
