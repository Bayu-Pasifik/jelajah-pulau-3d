# Storyboard — Jelajah Pulau 3D

Versi 1. Posisi kamera masih kasar dan akan disetel ulang setelah semua model terpasang.

## Konvensi

- Satuan meter, sumbu Y ke atas (koordinat Three.js).
- Tiap pulau berukuran 4 x 4, origin di tengah dasar pulau.
- `mapPosition` (di `destinations.json`) adalah letak pulau di peta utama.
- `camera.position` dan `camera.target` bersifat **relatif** terhadap pulau. Posisi dunia = `mapPosition` + nilai tersebut.
- Panjang section ditulis dalam kelipatan tinggi layar. Progress 0-1 dihitung dari total panjang.
- FOV vertikal 40 derajat. Pada layar potret, jarak kamera ke target diperbesar agar pulau tetap utuh.

## Urutan section

| No | Section | Panjang | Kamera | Isi dan gerak |
|---|---|---|---|---|
| 1 | Hero | 1 | tampilan hero (rendah dan jauh), dihitung dari letak semua pulau | Peta mengambang, judul, tagline, tombol "Mulai Jelajah", parallax mouse atau gyro |
| 2 | Peta utuh (pinned) | 1.5 | tampilan peta (tinggi), dihitung dari letak semua pulau | Titik lokasi menyala bergantian sesuai urutan destinasi, ringkasan jumlah destinasi dan paket |
| 3 | Gunung Bromo (pinned) | 2 | checkpoint `bromo` | Teks masuk bertahap di samping diorama |
| 4 | Kampung Jodipan (pinned) | 2 | checkpoint `jodipan` | Sama |
| 5 | Air Terjun Tumpak Sewu (pinned) | 2 | checkpoint `tumpak-sewu` | Sama |
| 6 | Kawah Ijen (pinned) | 2 | checkpoint `ijen` | Sama |
| 7 | Pantai Pulau Merah (pinned) | 2 | checkpoint `pulau-merah` | Sama |
| 8 | Paket wisata (pinned, horizontal) | 2 | posisi peta, bidikan di depan peta agar peta naik di layar | Kartu paket bergeser ke samping, tiap kartu punya tombol WhatsApp |
| 9 | CTA | 1 | tampilan hero | Ajakan pesan dan tombol WhatsApp |

## Letak pulau di peta

| Destinasi | `mapPosition` | Checkpoint dunia (posisi / target) |
|---|---|---|
| `bromo` | `[-6, 0, 1]` | `[-2, 3, 7]` / `[-6, 0.8, 1]` |
| `jodipan` | `[-3, 0, -4]` | `[-7, 3.5, 1.5]` / `[-3, 0.6, -4]` |
| `tumpak-sewu` | `[1, 0, 2]` | `[4, 2.5, 8.5]` / `[1, 1, 2]` |
| `ijen` | `[5, 0, -3]` | `[1.5, 4, 2.5]` / `[5, 0.7, -3]` |
| `pulau-merah` | `[7, 0, 2]` | `[11.5, 2.5, 7.5]` / `[7, 0.5, 2]` |

## Gerak kamera

- Kamera diam di checkpoint selama section ter-pin, ditambah 0,15 layar sebelum dan sesudahnya (teks tampil di fase ini).
- Terbang ke destinasi berikutnya terjadi di sisa scroll antar dua section.
- Perpindahan antar destinasi melengkung naik sedikit agar kamera tidak menembus pulau lain.
- Easing `power2.inOut`, ditambah damping 0.1.
- `prefers-reduced-motion`: tanpa terbang. Kamera pindah langsung saat layar memudar.
