# CLAUDE.md — Wisata 3D Scroll

Katalog destinasi dan paket wisata lokal berbasis 3D scroll (pinned, horizontal, parallax).
Baca juga: `docs/PRD.md`, `docs/STYLE.md`, `docs/TASKS.md`. Kerjakan task sesuai urutan di `TASKS.md`.

## Stack
- Vite + React + TypeScript
- three, @react-three/fiber, @react-three/drei
- GSAP + ScrollTrigger (atau Lenis untuk smooth scroll)
- Tanpa backend. Semua konten dari `src/data/destinations.json`
- Output: build statis (`npm run build` -> `dist/`) yang bisa di-upload ke shared hosting

## Struktur folder
```
public/
  models/          # GLB hasil Blender (Draco)
  draco/           # decoder Draco (copy dari three/examples/jsm/libs/draco)
  .htaccess        # fallback untuk shared hosting
src/
  data/destinations.json
  components/      # UI (Hero, DestinationSection, PackageCards, CTA)
  three/           # Scene, CameraRig, IslandModel, loaders
  hooks/           # useScrollProgress, useIsMobile
  styles/          # tokens.css (warna, font, spacing)
docs/              # PRD, STYLE, TASKS
```

## Aturan umum
- Konten (nama, harga, WA, teks) hanya boleh ada di `destinations.json`. Jangan hardcode di komponen.
- Satu komponen satu tanggung jawab. Hindari file di atas 200 baris.
- TypeScript strict. Tidak ada `any` kecuali dijelaskan di komentar.
- Jangan memakai `localStorage` untuk data penting. Tidak ada tracking pihak ketiga.
- Setiap perubahan harus lolos `npm run build` tanpa warning TypeScript.
- Setelah selesai satu task, centang di `docs/TASKS.md` dan tulis ringkasan 1-2 baris.

## Aturan 3D / scroll
- Scroll progress (0-1) adalah satu-satunya sumber kebenaran animasi. Kamera, objek, dan teks membaca dari sana.
- Kamera bergerak lewat daftar checkpoint (`position`, `target`) per destinasi, diinterpolasi dengan easing halus (damp), bukan lompat.
- Jangan membuat objek, material, atau geometry baru di dalam render loop. Buat sekali, pakai ulang.
- Dispose geometry, material, dan texture saat komponen unmount.
- Pixel ratio maksimal 2 di desktop dan 1.5 di mobile. Matikan shadow berat di mobile.
- Render on demand (`frameloop="demand"`) bila memungkinkan, dan hentikan loop saat tab tidak aktif.
- Hormati `prefers-reduced-motion`: ganti animasi kamera dengan transisi sederhana.
- Tampilkan loading screen dengan progress sampai semua GLB siap.

## Aturan modeling Blender (untuk prompt Blender MCP)
- Semua mesh wajib **Shade Smooth**. Untuk tepi tajam pakai Shade Auto Smooth / modifier *Smooth by Angle* (30-40 derajat).
- Pakai **Subdivision Surface** level 1-2 untuk bentuk organik (gunung, pohon, ombak), lalu **apply**.
- Tambahkan **Bevel** kecil pada bentuk kotak (bangunan, papan) agar tepinya menangkap cahaya.
- Gaya low-poly stylized, palet maksimal 5 warna per diorama, tanpa texture besar (pakai warna material sederhana).
- Satu diorama = satu pulau datar 4x4 m dengan sisi tebal seperti potongan tanah. Ukuran dan origin seragam.
- Origin di tengah dasar pulau, skala 1, rotasi 0, semua transform di-apply.
- Penamaan: `island_<slug>`, `tree_01`, `building_01`, `sign_01`. Tanpa spasi.
- Batas: di bawah 15.000 segitiga per diorama, di bawah 1 MB per GLB (Draco). Total semua model di bawah 6 MB.
- Export GLB: Draco aktif, apply modifiers aktif, hanya mesh + material, tanpa kamera dan lampu. Jangan kompres normals terlalu agresif.
- Di Three.js pastikan `material.flatShading = false` dan normals ikut terbawa.

## Deploy ke shared hosting
- Gunakan `base: './'` di `vite.config.ts` agar path relatif.
- Upload isi `dist/` ke `public_html/` (atau subfolder).
- `.htaccess` berisi kompresi gzip/brotli dan cache header untuk `.glb`, `.js`, `.css`.
- Pastikan MIME type `.glb` (`model/gltf-binary`) dikenali server.

## Cara bekerja dengan saya
- Jelaskan rencana singkat sebelum mengubah banyak file.
- Jika ada ketidakpastian (ukuran model, posisi kamera, copy teks), tanyakan satu pertanyaan, jangan menebak diam-diam.
- Jangan menambah dependency baru tanpa alasan. Sebutkan ukuran bundle yang bertambah.
