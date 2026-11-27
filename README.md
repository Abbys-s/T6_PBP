# LPK 4A — RESTful API Sederhana dengan Express

## Deskripsi
Proyek ini membuat REST API sederhana untuk mengelola data barang menggunakan Express.js. Data disimpan sementara di memori (array), bukan database. Data akan kembali ke data awal ketika server dihentikan dan dijalankan ulang.

## Teknologi
- Node.js
- Express.js
- Nodemon (untuk pengembangan)
- Postman (pengujian API)

## Struktur folder
```text
LPK_4A_REST_API_Express/
├── package.json
├── server.js
├── README.md
└── postman/
    └── LPK_4A_REST_API.postman_collection.json
```

## Instalasi dan menjalankan
Pastikan Node.js dan npm sudah terpasang. Buka terminal pada folder proyek, lalu jalankan:

```bash
npm install
```

Menjalankan server biasa:
```bash
npm start
```

Menjalankan server mode pengembangan dengan nodemon:
```bash
npm run dev
```

Jika PowerShell Windows memblokir `npm.ps1`, gunakan:
```powershell
npm.cmd install
npm.cmd run dev
```

Jika berhasil, terminal menampilkan:
```text
SERVER berjalan di http://localhost:3000
```

Biarkan terminal tetap terbuka selama API digunakan.

## Daftar endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `http://localhost:3000/api/items` | Menampilkan semua item |
| GET | `http://localhost:3000/api/items/1` | Menampilkan item berdasarkan ID |
| POST | `http://localhost:3000/api/items` | Menambahkan item |
| PUT | `http://localhost:3000/api/items/1` | Memperbarui item berdasarkan ID |
| DELETE | `http://localhost:3000/api/items/2` | Menghapus item berdasarkan ID |

## Pengujian menggunakan Postman

### 1. GET semua item
- Method: `GET`
- URL: `http://localhost:3000/api/items`
- Klik **Send**.

Respons awal:
```json
{
  "sukses": true,
  "data": [
    { "id": 1, "nama": "Laptop", "harga": 8000000 },
    { "id": 2, "nama": "Mouse", "harga": 150000 }
  ]
}
```

### 2. GET item berdasarkan ID
- Method: `GET`
- URL: `http://localhost:3000/api/items/1`
- Klik **Send**.

### 3. POST menambahkan item
- Method: `POST`
- URL: `http://localhost:3000/api/items`
- Pilih **Body → raw → JSON**.
- Masukkan:
```json
{
  "nama": "Keyboard",
  "harga": 300000
}
```
- Klik **Send**. Respons sukses menggunakan status `201 Created`.

### 4. PUT memperbarui item
- Method: `PUT`
- URL: `http://localhost:3000/api/items/1`
- Pilih **Body → raw → JSON**.
- Masukkan:
```json
{
  "harga": 7500000
}
```
- Klik **Send**.

### 5. DELETE menghapus item
- Method: `DELETE`
- URL: `http://localhost:3000/api/items/2`
- Klik **Send**.

Catatan: Lakukan GET, POST, PUT, dan DELETE secara berurutan jika ingin mengikuti contoh. Setelah DELETE item ID 2, item tersebut tidak ada lagi sampai server dimulai ulang.

## Validasi
- `nama` harus berupa teks dan tidak boleh kosong.
- `harga` harus berupa angka nol atau lebih.
- ID yang tidak ditemukan menghasilkan status `404`.
- Data POST menghasilkan status `201` jika berhasil.

## Dokumentasi screenshot
Ambil 5 screenshot dari Postman setelah masing-masing request berhasil:
1. GET semua item.
2. GET item berdasarkan ID.
3. POST menambahkan item.
4. PUT memperbarui item.
5. DELETE menghapus item.

Simpan screenshot pada folder `screenshots/` jika diperlukan untuk pengumpulan.

## Catatan endpoint dan penyimpanan
Aplikasi menggunakan penyimpanan in-memory sesuai instruksi praktikum. Karena belum menggunakan database, perubahan data tidak permanen setelah proses server berhenti.
