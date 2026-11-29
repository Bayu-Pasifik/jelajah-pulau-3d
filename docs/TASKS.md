# TASKS — Wisata 3D Scroll

Kerjakan berurutan. Centang `[x]` setelah selesai dan uji. Jangan lompat fase.

## Fase 0 — Persiapan
- [x] Siapkan konten placeholder: 5 destinasi, 3 paket, nomor WhatsApp uji
- [x] Tulis storyboard final (section, urutan destinasi, posisi kamera kasar)
- [x] Siapkan Blender + Blender MCP, uji koneksi dengan objek kubus sederhana
- [x] Inisialisasi repo, salin `CLAUDE.md` dan folder `docs/`

## Fase 1 — Prototype modeling (M1)
- [x] Buat **satu** diorama pulau 4x4 m (misal gunung) lewat Blender MCP
- [x] Cek: Shade Smooth, tidak kotak-kotak, di bawah 15k segitiga
- [x] Export GLB + Draco, cek ukuran di bawah 1 MB
- [x] Perbaiki prompt Blender MCP bila hasil kurang halus, simpan prompt final di `docs/BLENDER_PROMPTS.md`

## Fase 2 — Setup proyek
- [x] Inisialisasi Vite + React + TypeScript
- [x] Pasang three, @react-three/fiber, drei, gsap
- [x] Buat `tokens.css` dari `STYLE.md`
- [x] Buat `destinations.json` dengan struktur dari PRD dan tipe TypeScript-nya
- [x] Salin decoder Draco ke `public/draco/` dan konfigurasi loader

## Fase 3 — Scene dan kamera
- [x] Tampilkan satu diorama dengan pencahayaan sesuai `STYLE.md`
- [x] Buat `useScrollProgress` (0-1)
- [x] Buat `CameraRig` yang membaca checkpoint dan interpolasi dengan damping
- [x] Uji scroll satu destinasi: kamera masuk dan keluar tanpa patah
- [x] Loading screen dengan progress

## Fase 4 — Section dan konten
- [x] Hero + parallax mouse/gyro
- [x] Section peta utuh (titik lokasi menyala bergantian)
- [x] Section destinasi (pinned, teks stagger) membaca dari JSON
- [x] Section paket (horizontal scroll, kartu per paket)
- [x] Section CTA + tombol WhatsApp dengan pesan otomatis
- [x] Navigasi: progress indicator dan lompat ke destinasi

## Fase 5 — Model lengkap (M2)
- [x] Buat diorama destinasi 2-5 dengan dasar pulau yang sama
- [x] Buat peta utama yang menyusun semua pulau
- [x] Export semua GLB, total di bawah 6 MB
- [x] Pasang semua model dan atur checkpoint kamera tiap destinasi

## Fase 6 — Mobile dan performa (M3)
- [x] `useIsMobile` dan fallback: pixel ratio 1.5, bayangan dimatikan, partikel dikurangi
- [ ] Uji pin + horizontal scroll di Android dan iOS Safari
- [x] Fallback tanpa WebGL (versi 2D statis)
- [x] Hormati `prefers-reduced-motion`
- [x] Optimasi: lazy load model, kompres gambar WebP, cek bundle
- [x] Lighthouse mobile: Performance minimal 70, Accessibility minimal 90

## Fase 6b — Konten asli
- [ ] Ganti teks, harga, dan foto dengan data asli
- [ ] Pastikan foto milik sendiri atau berlisensi
- [x] Tambah meta SEO, Open Graph, favicon

## Fase 7 — Deploy (M4)
- [x] `vite.config.ts` dengan `base: './'`
- [x] Siapkan `.htaccess` (gzip/brotli, cache, MIME `.glb`)
- [ ] `npm run build`, upload isi `dist/` ke shared hosting
- [ ] Uji di domain asli (desktop + HP)
- [x] Tulis README singkat: cara ganti konten dan model

## Backlog (opsional)
- [ ] Galeri foto per destinasi
- [ ] Musik ambient opsional
- [ ] Suasana waktu (pagi/sore) di peta
- [ ] Versi bahasa Inggris
- [ ] Ubah jadi template untuk klien lain (skrip ganti tema)

## Catatan kerja
<!-- Claude Code: tulis ringkasan singkat tiap task selesai di sini -->
- **Fase 0, inisialisasi repo:** repo Git dibuat dan dihubungkan ke `Bayu-Pasifik/jelajah-pulau-3d` (branch `main`). `PRD.md`, `STYLE.md`, dan `TASKS.md` dipindahkan ke `docs/`.
- **Fase 0, konten placeholder:** `src/data/destinations.json` berisi 5 destinasi Jawa Timur dan 3 paket. Harga, jam, dan nomor WhatsApp (`620000000000`, sengaja tidak valid) masih contoh.
- **Fase 0, storyboard:** `docs/STORYBOARD.md` memuat 9 section, panjang scroll, letak pulau, dan checkpoint kamera kasar.
- **Fase 0, Blender MCP:** Blender 5.3 tersambung, kubus uji 1 m dibuat di scene terpisah lalu dihapus. **Fase 0 selesai.**
- **Fase 1, diorama Bromo:** dibuat lewat skrip `blender/island_bromo.py` (helper di `blender/jp_lib.py`) dalam scene terpisah.
- **Fase 1, cek mesh:** 7.556 segitiga, 5 warna, 0 flat face, tampilan halus pada 4 sudut pandang.
- **Fase 1, export:** `public/models/island_bromo.glb` 50 KB, Draco, normals ikut, tanpa kamera, lampu, atau texture, ukuran 4 x 2,32 x 4 m.
- **Fase 1, prompt:** prompt final disimpan di `docs/BLENDER_PROMPTS.md`. **Fase 1 (M1) selesai.**
- **Fase 2, init:** Vite 8, React 19, TypeScript 6 strict, ESLint, Prettier. `base: './'` dan judul halaman diisi dari JSON.
- **Fase 2, dependency:** three 0.187, fiber 9, drei 10, gsap 3.15. Dampak ukuran bundle diukur setelah scene dipakai (awal: 69,7 KB gzip untuk React saja).
- **Fase 2, token:** `src/styles/tokens.css` dan `base.css`. Font di-host sendiri lewat `@fontsource-variable` agar IP pengunjung tidak terkirim ke Google (hanya file font, tanpa JS).
- **Fase 2, tipe data:** `src/data/types.ts` dan `content.ts`. Build gagal bila ada field JSON yang hilang atau salah tipe. Tambahan dari PRD: `headline`, `mapPosition`, `whatsappMessage`.
- **Fase 2, Draco:** decoder gltf disalin ke `public/draco/`, `src/three/loaders.ts` memakai path lokal (bukan CDN). **Fase 2 selesai.**
- **Fase 3, scene:** Bromo tampil dengan cahaya hangat, bayangan PCF, fog, dan langit gradien. Bundle gzip: app 146 KB, three 187 KB.
- **Fase 3, progress:** `src/hooks/useScrollProgress.ts` memakai ScrollTrigger dan mengembalikan ref 0-1 tanpa re-render React.
- **Fase 3, kamera:** `CameraRig` membaca checkpoint dari `data/sections.ts`, easing `power2.inOut`, damping 0,1, lengkung naik, mundur otomatis di layar potret.
- **Fase 3, uji scroll:** diuji di Chromium (desktop dan 390 x 844). Langkah kamera terbesar 0,077 m per 0,1% scroll (tanpa lompatan). Render berhenti saat diam dan jalan saat scroll. Belum diuji di HP asli.
- **Fase 3, loading:** layar muat dengan bar dan persen (dihitung per file), diuji dengan model diperlambat. Tidak ada request ke domain lain. **Fase 3 selesai.**
- **Fase 4, hero:** judul, tombol "Mulai Jelajah", parallax mouse (UI 20 px, kamera 0,3 m). Gyro sudah dipasang tetapi belum diuji di HP asli. Pulau tanpa GLB tampil sebagai dasar kosong.
- **Fase 4, peta utuh:** pin 3D dan daftar nama menyala bergantian (5 dari 5 teruji), ringkasan jumlah destinasi dan paket.
- **Fase 4, destinasi:** pin memakai `position: sticky`, teks muncul bertahap mengikuti scroll, semua isi dari JSON, termasuk tautan Google Maps. Dicek pada 1280 x 800, 390 x 844, dan 360 x 640.
- **Fase 4, paket:** scroll vertikal menggeser baris kartu saat section ter-pin; kartu terakhir teruji terlihat penuh pada tiga ukuran layar.
- **Fase 4, CTA:** 4 tautan `wa.me` (3 paket dan 1 penutup) berisi pesan sesuai paket; tombol bisa difokus keyboard dan kartunya ikut bergeser. Nomor masih contoh.
- **Fase 4, navigasi:** bar progress di atas dan 9 titik lompat di kanan, semua teruji menuju section yang benar. **Fase 4 selesai.** Catatan untuk Fase 5: di layar potret kecil, kamera Jodipan melewati pulau Bromo sehingga checkpoint perlu disetel.
- **Fase 5, diorama 2-5:** Jodipan (6.488 segitiga), Tumpak Sewu (7.980), Ijen (4.970), Pulau Merah (2.764), masing-masing 5 warna, tanpa flat face. Bentuk bersama ada di `blender/jp_shapes.py`.
- **Fase 5, peta utama:** disusun di kode dari `mapPosition` tiap pulau, dihubungkan jalur titik (`MapRoute`). Tidak ada GLB peta terpisah, agar ganti JSON tetap tanpa edit kode dan geometri tidak digandakan.
- **Fase 5, export:** 5 GLB Draco, total 234 KB (terbesar Jodipan 64 KB), semua selebar 4 x 4 m, normals ikut, tanpa texture, kamera, atau lampu.
- **Fase 5, pemasangan:** 5 model tampil tanpa error. Checkpoint Jodipan, Ijen, dan Pulau Merah disetel ulang; jalur kamera tidak menembus pulau (4.000 sampel). Dicek pada 1280 x 800, 390 x 844, dan 360 x 640. **Fase 5 (M2) selesai.**
- **Fase 6, mobile:** `useIsMobile` membatasi pixel ratio 1,5 dan mematikan shadow map (terukur di emulasi HP; desktop tetap 2 dengan bayangan). Tidak ada sistem partikel, jadi tidak ada yang dikurangi.
- **Fase 6, tanpa WebGL:** `StaticSite` menampilkan 5 destinasi, 3 paket, dan CTA tanpa canvas; juga dipakai bila scene 3D error. Diuji dengan WebGL diblokir.
- **Fase 6, reduced motion:** kamera pindah langsung dengan fade 0,4 s saat ganti section, parallax dan stagger teks mati, lompat navigasi tanpa animasi. Geser paket tetap mengikuti scroll pengguna.
- **Fase 6, optimasi:** kode 3D (beserta model) baru diunduh bila WebGL tersedia. Gzip: entry 73 KB, 3D 126 KB, three 187 KB. Kelima model tetap dimuat sekaligus karena hero menampilkan seluruh peta (total 234 KB). Belum ada gambar yang perlu dikompres.
- **Fase 6, Lighthouse:** satu kali jalan mode mobile terhadap build lokal: Performance 84, Accessibility 100, FCP 2,6 s, TBT 180 ms, CLS 0. LCP 3,6 s masih di atas target PRD 3 s (tagline hero menunggu bundle 3D). Ulangi di domain asli.
- **Fase 6, belum selesai:** uji pin dan scroll horizontal di Android dan iOS Safari perlu perangkat asli. Titik rawan: tinggi section memakai `vh`, sedangkan area pin memakai `svh`.
- **Fase 6b, SEO:** judul, deskripsi, tag Open Graph, `favicon.svg`, dan `og.jpg` dibuat dari render sendiri. `og:image`, `og:url`, dan canonical baru muncul setelah `site.url` diisi domain asli. Teks asli dan foto masih menunggu data (dikerjakan lebih dulu atas persetujuan).
- **Fase 7, base path:** `base: './'` sudah aktif. Build diuji dari subfolder `/liburan/`: model, decoder Draco, dan favicon termuat tanpa request gagal.
- **Fase 7, .htaccess:** `public/.htaccess` mengatur MIME `.glb` dan `.wasm`, brotli atau gzip, serta cache (1 tahun untuk file ber-hash, 1 hari untuk model). Pola nama file sudah dicocokkan dengan hasil build, tetapi belum diuji di server Apache.
- **Fase 7, README:** cara menjalankan, mengganti konten, model, dan tampilan, serta deploy. Upload dan uji di domain asli belum dikerjakan (menunggu hosting).
- **Tambahan, demo GitHub Pages:** deploy otomatis lewat GitHub Actions ke `https://bayu-pasifik.github.io/jelajah-pulau-3d/`, `site.url` diisi, dan label demo (`ui.demoNotice`) ditambahkan karena harga dan kontak masih contoh. Task shared hosting tetap terbuka.
