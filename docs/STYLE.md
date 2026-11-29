# STYLE — Wisata 3D Scroll

## 1. Arah visual
Hangat, ramah, dan "mainan diorama": low-poly halus (smooth shaded), warna pastel yang kaya, cahaya lembut seperti sore hari. Kesan: premium tapi tidak dingin, cocok untuk wisata keluarga.

Kata kunci: **hangat, lembut, playful, bersih, sinematik ringan**.

## 2. Palet warna (`src/styles/tokens.css`)
| Token | Hex | Pemakaian |
|---|---|---|
| `--sky` | `#BFE3F2` | Latar utama, langit |
| `--cream` | `#FFF6E5` | Kartu, permukaan teks |
| `--forest` | `#3E7C59` | Aksen utama, tombol, vegetasi |
| `--terracotta` | `#E07A5F` | Aksen hangat, highlight, CTA sekunder |
| `--sun` | `#F4C95D` | Sorotan kecil, badge harga |
| `--ink` | `#1F2A37` | Teks utama |
| `--mist` | `#E8EEF2` | Garis, pembatas, latar sekunder |

Aturan: satu aksen dominan per section, jangan memakai lebih dari 3 warna aksen sekaligus. Kontras teks terhadap latar minimal 4.5:1.

## 3. Tipografi
- **Judul:** Plus Jakarta Sans, 700-800
- **Isi:** Inter, 400-500
- Skala (rem): 0.875 / 1 / 1.25 / 1.75 / 2.5 / 4
- Judul section besar dan singkat (maksimal 4 kata). Paragraf maksimal 3 baris di mobile.
- Gunakan font dari Google Fonts dengan `font-display: swap` dan fallback `system-ui`.

## 4. Layout dan komponen
- Grid 12 kolom di desktop, 4 kolom di mobile. Padding horizontal 20 px (mobile), 64 px (desktop).
- Teks ditempatkan di samping atau bawah diorama, tidak menutupi objek utama.
- **Kartu:** latar `--cream`, radius 20 px, bayangan lembut (`0 10px 30px rgba(31,42,55,.12)`).
- **Tombol utama:** latar `--forest`, teks `--cream`, radius pill, tinggi minimal 48 px.
- **Tombol WhatsApp:** hijau WhatsApp `#25D366` dengan ikon, hanya untuk CTA pesan.
- **Badge harga:** latar `--sun`, teks `--ink`, tebal.
- Target sentuh minimal 44x44 px.

## 4b. Gaya 3D
- Pencahayaan: satu directional light hangat (`#FFE8C2`), satu hemisphere light lembut, environment sederhana. Bayangan lembut dan murah.
- Material: `MeshStandardMaterial`, roughness tinggi (0.7-0.9), metalness 0. Tanpa texture besar.
- Latar scene: gradient langit (`--sky` ke `--cream`), fog tipis di jarak jauh untuk kedalaman.
- Semua mesh smooth shaded. Tepi bangunan diberi bevel kecil.
- Warna tiap diorama dibatasi 5 warna dan harus berasal dari palet di atas.

## 5. Motion
- Easing default: `power3.out` untuk masuk, `power2.inOut` untuk perpindahan kamera.
- Durasi: teks masuk 0.6-0.9 s, stagger 0.08 s, kamera mengikuti scroll dengan damping (sekitar 0.08-0.12).
- Objek diorama muncul dengan scale 0.8 ke 1 dan fade, bertahap per objek.
- Parallax hero: gerak maksimum 20 px untuk UI, 0.3 unit untuk objek 3D.
- Hindari gerakan yang terus-menerus tanpa alasan. Satu animasi ambient halus per scene (awan atau bendera) sudah cukup.
- `prefers-reduced-motion`: matikan parallax dan ganti perpindahan kamera dengan fade antar section.

## 6. Nada tulisan (copywriting)
- Bahasa Indonesia santai tapi sopan, kalimat pendek, hindari jargon.
- Fokus pada pengalaman: apa yang dilihat, dirasakan, dan dibawa pulang.
- Harga selalu ditulis jelas: `Rp 450.000 / orang`.
- Contoh judul: "Sunrise di atas awan", "Kampung penuh warna", "Sejuk di kaki gunung".
- Pesan WhatsApp otomatis: "Halo, saya mau tanya Paket 1 Hari untuk [jumlah] orang tanggal [..]".

## 7. Gaya kode
- TypeScript strict, komponen fungsional, hooks untuk logika scroll.
- Penamaan: komponen `PascalCase`, hook `useXxx`, file data `kebab-case.json`, konstanta `UPPER_SNAKE`.
- Pakai CSS variables dari `tokens.css`. Tidak ada warna hex yang ditulis langsung di komponen.
- Komentar hanya untuk "kenapa", bukan "apa".
- Format: Prettier + ESLint, jalankan sebelum commit. Commit message singkat dalam format `feat:`, `fix:`, `chore:`.
