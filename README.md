# Jelajah Pulau 3D

Katalog destinasi dan paket wisata dalam satu halaman scroll 3D. Dibuat dengan Vite, React, TypeScript, Three.js, dan GSAP. Tanpa backend: hasilnya file statis.

## Menjalankan

Butuh Node.js 22.13 atau lebih baru.

```bash
npm install
npm run dev             # http://localhost:5173
npm run dev -- --host   # juga bisa dibuka dari HP di Wi-Fi yang sama
npm run build           # hasil di folder dist/
npm run preview         # cek hasil build
npm run lint
```

## Mengganti konten

Semua teks, harga, dan nomor ada di `src/data/destinations.json`. Komponen tidak perlu diubah. Build gagal bila ada field yang hilang atau salah tipe.

| Bagian | Isi |
|---|---|
| `site.title`, `site.tagline` | Nama situs dan kalimat pendek di hero |
| `site.description` | Teks untuk mesin pencari dan pratinjau tautan |
| `site.url` | Alamat publik, diakhiri `/` (contoh `https://domainanda.com/`). Selama kosong, gambar pratinjau tautan belum aktif |
| `site.themeColor` | Warna toolbar browser, samakan dengan `--sky` |
| `site.whatsapp` | Nomor format internasional tanpa `+`, contoh `62812...`. Nilai bawaan sengaja tidak valid |
| `site.whatsappMessage` | Pesan otomatis. `{name}` diganti nama paket |
| `ui` | Label tombol dan judul bagian |
| `ui.demoNotice` | Label peringatan di atas halaman. Kosongkan bila data sudah asli |
| `destinations` | Satu entri per destinasi |
| `packages` | Satu entri per paket. `destinations` berisi `id` destinasi |

Field destinasi yang mengatur tampilan 3D:

- `model`: path GLB tanpa `/` di depan, misalnya `models/island_bromo.glb`.
- `mapPosition`: letak pulau di peta `[x, y, z]`. Lebar pulau 4 meter, jadi beri jarak minimal 4,5 meter pada sumbu `x` atau `z`.
- `camera.position` dan `camera.target`: posisi kamera dan titik yang dilihat, relatif terhadap pulau. Mulai dari `[3, 4, 6]` dan `[0, 0.7, 0]`, lalu setel agar pulau lain tidak menghalangi.

Jumlah destinasi boleh berubah. Section, navigasi, pin peta, dan jalur antar pulau mengikuti isi JSON.

## Mengganti model

1. Buat pulau 4 x 4 meter, origin di tengah dasar, semua transform sudah di-apply.
2. Batas: di bawah 15.000 segitiga dan 1 MB per file, maksimal 5 warna, tanpa texture besar.
3. Export GLB dengan Draco, tanpa kamera dan lampu, ke `public/models/`.
4. Isi field `model` di JSON.

Model bawaan dibuat dari skrip di `blender/` lewat Blender MCP. Prompt dan cara menjalankannya ada di [`docs/BLENDER_PROMPTS.md`](docs/BLENDER_PROMPTS.md). Pulau yang modelnya gagal dimuat tampil sebagai dasar kosong.

## Mengganti tampilan

- Warna, font, dan jarak: `src/styles/tokens.css`.
- Favicon: `public/favicon.svg`.
- Gambar pratinjau tautan: `public/og.jpg` (1200 x 630). Ganti dengan tangkapan layar hero yang baru setelah konten atau model berubah.

## Demo di GitHub Pages

Setiap push ke `main` menjalankan `.github/workflows/deploy.yml` (lint, build, deploy) ke <https://bayu-pasifik.github.io/jelajah-pulau-3d/>. Di repo baru, pilih **Settings > Pages > Source: GitHub Actions** sekali saja. `.htaccess` tidak dipakai oleh GitHub Pages.

Untuk dipakai klien: isi data asli, kosongkan `ui.demoNotice`, dan ganti `site.url`.

## Deploy ke shared hosting

1. Isi `site.url` dan nomor WhatsApp asli.
2. Jalankan `npm run build`.
3. Upload **isi** folder `dist/` ke `public_html/` atau ke sebuah subfolder. Sertakan `.htaccess`; aktifkan "Show hidden files" di File Manager cPanel.
4. Buka situs dengan HTTPS, lalu uji di desktop dan HP.

Bila ada masalah:

| Gejala | Periksa |
|---|---|
| Error 500 setelah upload | Hosting mungkin melarang `Options` di `.htaccess`. Hapus baris `Options -Indexes` |
| Pulau tampil kosong | File `.glb` ikut ter-upload dan MIME-nya `model/gltf-binary` |
| Halaman versi 2D yang muncul | Browser tidak mendukung WebGL2, atau scene 3D gagal. Cek console |
| Perubahan model belum terlihat | Model disimpan di cache 1 hari. Muat ulang paksa atau ganti nama file |

## Struktur

```text
blender/        skrip pembuat diorama
public/         model GLB, decoder Draco, favicon, .htaccess
src/components  antarmuka
src/three       scene, kamera, lampu, pemuat model
src/hooks       progress scroll, parallax, media query
src/data        konten dan tipe
docs/           PRD, STYLE, TASKS, STORYBOARD
vite/           plugin meta halaman
```
