# Prompt Blender MCP

Prompt final untuk membuat diorama. Hasil acuan: `blender/island_bromo.py`.

## Prompt dasar (dipakai untuk semua pulau)

```text
Buat diorama wisata low-poly bergaya mainan lewat Blender MCP.

Keamanan file:
- Jangan menyentuh scene atau objek yang sudah ada. Kerjakan di scene baru lewat jp_lib.reset_scene.
- Jangan menyimpan, membuka, atau mengganti file .blend yang sedang terbuka.

Skrip:
- Tulis blender/island_<slug>.py dengan fungsi build() yang memakai helper blender/jp_lib.py.
- Skrip harus bisa dijalankan ulang dan menghasilkan model yang sama.

Bentuk:
- Dasar pulau 4 x 4 m dari jp_lib.island_base, sisi tebal seperti potongan tanah.
- Origin di tengah dasar pulau, semua transform identitas. Sisi depan menghadap -Y.
- Objek utama di belakang tengah, detail kecil (pohon, kendaraan, papan) di depan dan samping.
- Semua mesh smooth shaded dengan sharp edge di atas 35 derajat.
- Bentuk organik: Subdivision Surface level 1 lalu apply. Bentuk kotak: bevel kecil lalu apply.
- Maksimal 5 warna dari palet docs/STYLE.md, hanya material, tanpa texture.
- Penamaan: island_<slug>, mountain_01, tree_01, building_01, sign_01.
- Di bawah 15.000 segitiga.

Verifikasi:
- Jalankan jp_lib.report: cek jumlah segitiga, flat face 0, jumlah warna.
- Lihat dari 4 sudut dengan tool look, perbaiki bentuk yang kotak atau melayang.
- Export dengan jp_lib.export_glb ke public/models/island_<slug>.glb, ukuran di bawah 1 MB.
```

## Menjalankan skrip di Blender

```python
import sys, importlib
sys.dont_write_bytecode = True
sys.path.append(r"<folder proyek>\blender")
import jp_lib, island_bromo
importlib.reload(jp_lib); importlib.reload(island_bromo)
scene = island_bromo.build()
jp_lib.report(scene)
jp_lib.export_glb(scene, r"<folder proyek>\public\models\island_bromo.glb")
```

## Isi tiap pulau

| Skrip | Isi utama | Warna |
|---|---|---|
| `island_bromo.py` | kawah, gunung Batok, jeep, cemara | sun, terracotta, forest, mist, ink |
| `island_jodipan.py` | rumah berundak, sungai, jembatan | forest, terracotta, sun, sky, cream |
| `island_tumpak_sewu.py` | tebing melengkung, tirai air, kolam | forest, terracotta, sky, mist, ink |
| `island_ijen.py` | kawah terbuka, danau, belerang | forest, ink, mist, sky, sun |
| `island_pulau_merah.py` | pantai, pulau kecil, palem, payung | sun, sky, forest, terracotta, cream |

Warna sisi dasar pulau ikut dihitung. Atur lewat `side_color` bila totalnya melebihi 5.

## Catatan perbaikan

- Bentuk yang dipakai bersama (poligon, atap, pita, pohon bulat) ada di `blender/jp_shapes.py`.

- Gunung memakai `revolve` dengan gelombang radial (alur lereng) dan Subdivision Surface level 1.
- Pohon cemara tidak diberi subsurf agar bentuk tingkatnya tetap terbaca.
- Draco: level 6, posisi 14 bit, normal 12 bit.
- Semua pulau dibangun satu per satu. `reset_scene` menghapus pulau sebelumnya agar nama objek tidak bentrok.
