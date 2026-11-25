# Panduan Asset Gambar

Semua gambar diunggah manual ke folder:

```text
public/assets/images/
```

Gunakan nama file **persis** seperti tabel berikut. Path di kolom kedua adalah lokasi relatif dari root project.

| Key | Nama file | Path lengkap dalam project | Keterangan |
|---|---|---|---|
| `binar` | `logo-gerakan-binar.webp` | `public/assets/images/logo-gerakan-binar.webp` | Logo Gerakan Binar untuk header dan footer |
| `imuni` | `logo-imuni-aksi.webp` | `public/assets/images/logo-imuni-aksi.webp` | Logo Imuni Aksi untuk header dan footer |
| `journal` | `paket-jurnal-imuni-aksi.webp` | `public/assets/images/paket-jurnal-imuni-aksi.webp` | Gambar paket jurnal dan printable; digunakan pada bagian program, lightbox, dan kartu kurikulum |
| `flyerElis` | `flyer-pendampingan-elis-yulia.jpg` | `public/assets/images/flyer-pendampingan-elis-yulia.jpg` | Flyer Pendampingan Expert Hari 2 — Elis Yulia, M.Psi., Psikolog |
| `flyerSendi` | `flyer-pendampingan-sendi-kenia.jpg` | `public/assets/images/flyer-pendampingan-sendi-kenia.jpg` | Flyer Pendampingan Expert Hari 3 — Sendi Kenia Savitri |

## Format yang disarankan

- Logo: WebP atau PNG dengan background transparan.
- Flyer: JPG atau WebP dengan kualitas yang tetap menjaga keterbacaan teks.
- Jurnal: WebP atau PNG.
- Pertahankan rasio/aspect ratio gambar sumber agar layout tidak terdistorsi.

## Contoh struktur setelah gambar diunggah

```text
public/
└── assets/
    └── images/
        ├── logo-gerakan-binar.webp
        ├── logo-imuni-aksi.webp
        ├── paket-jurnal-imuni-aksi.webp
        ├── flyer-pendampingan-elis-yulia.jpg
        └── flyer-pendampingan-sendi-kenia.jpg
```

## Mapping path

Mapping nama file berada di `public/js/assets.js` pada objek `window.ASSETS`. Bila Anda mengganti nama atau format file, perbarui mapping tersebut dan seluruh referensi akan mengikuti.
