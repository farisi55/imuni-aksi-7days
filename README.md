# 7 Days Imuni Aksi Challenge — Node.js

Landing page dari file HTML sumber yang dibungkus menjadi project Node.js menggunakan Express. Konten, styling, animasi, navigasi, tabs kurikulum, toast, dan lightbox tetap menggunakan implementasi frontend sumber.

## Persyaratan

- Node.js 18 atau lebih baru
- npm

## Menjalankan project

```bash
npm install
npm start
```

Buka:

- Website: http://localhost:3000
- Health check: http://localhost:3000/health

Untuk menggunakan port lain:

```bash
PORT=8080 npm start
```

Pada Windows PowerShell:

```powershell
$env:PORT=8080
npm start
```

## Struktur folder

```text
7-days-imuni-aksi-nodejs/
├── public/
│   ├── assets/
│   │   └── images/          # Upload gambar manual ke folder ini
│   ├── js/
│   │   ├── app.js           # Interaksi dan data kurikulum 7 hari
│   │   └── assets.js        # Mapping path gambar
│   └── index.html           # Landing page
├── asset.md                 # Daftar gambar yang perlu diunggah
├── package.json
├── server.js                # Express server
└── README.md
```

## Upload gambar

Ikuti nama file dan lokasi persis yang tertulis di [`asset.md`](./asset.md). Jangan mengubah nama file tanpa memperbarui mapping di `public/js/assets.js`.

## Catatan teknis

- Project ini adalah website frontend statis yang disajikan oleh Node.js/Express; belum ada database atau API backend.
- Tailwind CSS dan Google Fonts masih dimuat melalui CDN, sehingga koneksi internet diperlukan untuk memuat styling dan font tersebut.
- Jika file gambar belum diunggah, elemen gambar akan mencoba menampilkan fallback placeholder yang sudah ada di HTML sumber.
