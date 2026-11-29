# PRD — Wisata 3D Scroll

**Versi:** 0.1 (draft) | **Status:** siap dikerjakan dengan Claude Code

## 1. Ringkasan
Situs katalog wisata lokal berbentuk satu halaman scroll. Satu peta isometrik low-poly 3D mengambang di tengah layar, kamera berpindah antar destinasi saat pengunjung scroll. Setiap destinasi menampilkan diorama, deskripsi, harga, dan tombol pesan via WhatsApp. Konten dikelola lewat satu file JSON sehingga proyek bisa dijadikan template untuk daerah atau klien lain.

## 2. Latar belakang dan masalah
- Brosur dan postingan media sosial wisata lokal terlihat generik dan sulit dibandingkan.
- Penyedia paket wisata kecil (desa wisata, travel lokal, pokdarwis) belum punya situs yang berkesan dan mudah dikelola.
- Pengunjung ingin tahu cepat: ada apa, berapa harga, bagaimana memesan.

## 3. Tujuan
1. Menampilkan 5-6 destinasi dan 3-4 paket wisata dengan pengalaman visual yang berbeda dari brosur biasa.
2. Mengubah pengunjung menjadi pemesan lewat tombol WhatsApp yang berisi pesan otomatis sesuai paket.
3. Membuat struktur yang mudah di-reskin: ganti `destinations.json` dan model GLB, tanpa mengubah kode.
4. Berjalan lancar di HP kelas menengah dan bisa di-hosting di shared hosting biasa.

## 4. Non-tujuan (v1)
- Tidak ada sistem pembayaran, login, atau database.
- Tidak ada CMS atau panel admin.
- Tidak ada multi-bahasa (v1 hanya Bahasa Indonesia).
- Tidak ada peta interaktif berbasis koordinat nyata.

## 5. Pengguna
| Pengguna | Kebutuhan |
|---|---|
| **Calon wisatawan** (utama) | Melihat destinasi, harga, dan cara memesan dengan cepat dari HP |
| **Pemilik usaha wisata** (klien) | Tampilan premium, mudah diperbarui, biaya hosting murah |
| **Pembuat situs** (Bayu) | Template yang bisa dipakai ulang untuk banyak klien |

## 6. Ruang lingkup fitur (v1)
### Must have
- **F1 Hero:** peta mengambang, parallax mengikuti mouse (desktop) atau gyro/touch (mobile), judul, tombol "Mulai Jelajah".
- **F2 Peta utuh:** section pinned, kamera zoom out, titik lokasi menyala bergantian, ringkasan jumlah destinasi dan paket.
- **F3 Section destinasi:** satu per destinasi, pinned, kamera terbang ke diorama, teks muncul bertahap. Isi: nama, deskripsi, durasi, jam buka, harga tiket, tag aktivitas.
- **F4 Paket wisata:** section horizontal scroll, kartu per paket (isi paket, durasi, harga, daftar destinasi).
- **F5 CTA WhatsApp:** tombol di tiap paket dan di akhir halaman, dengan pesan terisi otomatis (`wa.me/<nomor>?text=...`).
- **F6 Loading screen** dengan progress dan **fallback mobile** (efek dikurangi).
- **F7 Navigasi:** progress indicator scroll dan tombol lompat ke destinasi tertentu.

### Should have
- Section lokasi (tautan Google Maps per destinasi).
- Galeri foto singkat per destinasi (gambar WebP).
- Meta tag SEO dan Open Graph, favicon.

### Could have
- Musik ambient opsional (default mati).
- Mode gelap dan suasana waktu (pagi/sore) pada peta.

## 7. Struktur data (`destinations.json`)
```json
{
  "site": { "title": "...", "tagline": "...", "whatsapp": "62812xxxxxxx" },
  "destinations": [
    {
      "id": "bromo",
      "name": "Gunung Bromo",
      "model": "/models/island_bromo.glb",
      "camera": { "position": [4, 3, 6], "target": [0, 0.5, 0] },
      "description": "...",
      "duration": "6-8 jam",
      "openHours": "24 jam",
      "ticket": 35000,
      "tags": ["sunrise", "trekking"],
      "mapsUrl": "https://maps.google.com/..."
    }
  ],
  "packages": [
    {
      "id": "paket-1-hari",
      "name": "Paket 1 Hari",
      "price": 450000,
      "includes": ["Transport", "Tiket", "Pemandu"],
      "destinations": ["bromo", "jodipan"]
    }
  ]
}
```

## 8. Persyaratan non-fungsional
- **Performa:** target 60 fps di laptop biasa dan minimal 30 fps di HP menengah. LCP di bawah 3 detik pada 4G (loading screen tidak dihitung sebagai konten).
- **Ukuran aset:** tiap GLB di bawah 1 MB, total model di bawah 6 MB, JS bundle (gzip) di bawah 500 KB di luar three.
- **Kompatibilitas:** Chrome, Safari iOS 15+, Firefox, Edge terbaru. Butuh WebGL2. Jika WebGL gagal, tampilkan versi 2D statis (daftar destinasi biasa).
- **Aksesibilitas:** kontras teks memenuhi WCAG AA, `prefers-reduced-motion` dihormati, tombol bisa difokus lewat keyboard, ada teks alternatif.
- **Deployment:** build statis, tanpa Node di server, jalan di shared hosting (cPanel).
- **Privasi:** tanpa cookie dan tracker pihak ketiga pada v1.

## 9. Kriteria penerimaan
- [ ] Scroll dari atas ke bawah menjalankan seluruh storyboard tanpa lompatan kamera yang kasar.
- [ ] Mengganti isi `destinations.json` dan satu GLB langsung mengubah situs tanpa edit kode.
- [ ] Semua mesh tampil halus (tidak ada flat shading yang tidak disengaja).
- [ ] Tombol WhatsApp membuka chat dengan pesan sesuai paket yang dipilih.
- [ ] Lolos uji di HP Android menengah dan iPhone.
- [ ] Skor Lighthouse mobile: Performance minimal 70, Accessibility minimal 90.
- [ ] `npm run build` berhasil dan hasilnya jalan setelah di-upload ke shared hosting.

## 10. Risiko dan mitigasi
| Risiko | Mitigasi |
|---|---|
| Model Blender kotak-kotak atau terlalu berat | Aturan modeling di `CLAUDE.md`, cek ukuran tiap GLB sebelum lanjut |
| HP lambat tersendat | Pixel ratio rendah, kurangi bayangan, fallback 2D |
| Pin + horizontal scroll bermasalah di iOS Safari | Uji awal di perangkat nyata, hindari nested pin, gunakan `normalizeScroll` bila perlu |
| Foto dan data destinasi tidak lengkap | Siapkan konten placeholder, tandai yang perlu diganti |
| Hak cipta foto atau logo | Pakai foto sendiri atau berlisensi, jangan ambil dari internet sembarangan |

## 11. Model penggunaan ulang (opsional)
Satu repo dijadikan template. Untuk klien baru: ganti JSON, ganti 4-6 GLB, ganti warna di `tokens.css`, build, upload. Estimasi pengerjaan ulang 1-3 hari per klien setelah template matang.

## 12. Milestone
1. **M1 Prototype:** satu diorama + scroll satu destinasi.
2. **M2 Alpha:** semua section tersambung, konten placeholder.
3. **M3 Beta:** konten asli, optimasi mobile, uji perangkat.
4. **M4 Rilis:** deploy ke hosting dan dokumentasi template.
