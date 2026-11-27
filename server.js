const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

// Data sementara (in-memory)
let items = [
  { id: 1, nama: 'Laptop', harga: 8000000 },
  { id: 2, nama: 'Mouse', harga: 150000 }
];

let nextId = 3;

// GET semua item
app.get('/api/items', (req, res) => {
  res.json({ sukses: true, data: items });
});

// GET item berdasarkan ID
app.get('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((data) => data.id === id);

  if (!item) {
    return res.status(404).json({
      sukses: false,
      pesan: 'Item tidak ditemukan'
    });
  }

  res.json({ sukses: true, data: item });
});

// POST menambahkan item
app.post('/api/items', (req, res) => {
  const { nama, harga } = req.body;

  if (typeof nama !== 'string' || nama.trim() === '' ||
      harga === undefined || harga === null ||
      harga === '' || !Number.isFinite(Number(harga)) ||
      Number(harga) < 0) {
    return res.status(400).json({
      sukses: false,
      pesan: 'Nama dan harga yang valid wajib diisi'
    });
  }

  const itemBaru = {
    id: nextId++,
    nama: nama.trim(),
    harga: Number(harga)
  };

  items.push(itemBaru);
  res.status(201).json({
    sukses: true,
    pesan: 'Item berhasil ditambahkan',
    data: itemBaru
  });
});

// PUT memperbarui item
app.put('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      sukses: false,
      pesan: 'Item tidak ditemukan'
    });
  }

  const { nama, harga } = req.body;

  if (nama !== undefined &&
      (typeof nama !== 'string' || nama.trim() === '')) {
    return res.status(400).json({
      sukses: false,
      pesan: 'Nama tidak boleh kosong'
    });
  }

  if (harga !== undefined &&
      (harga === '' || !Number.isFinite(Number(harga)) || Number(harga) < 0)) {
    return res.status(400).json({
      sukses: false,
      pesan: 'Harga harus berupa angka nol atau lebih'
    });
  }

  if (nama !== undefined) items[index].nama = nama.trim();
  if (harga !== undefined) items[index].harga = Number(harga);

  res.json({
    sukses: true,
    pesan: 'Item berhasil diperbarui',
    data: items[index]
  });
});

// DELETE menghapus item
app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      sukses: false,
      pesan: 'Item tidak ditemukan'
    });
  }

  const itemTerhapus = items.splice(index, 1)[0];

  res.json({
    sukses: true,
    pesan: 'Item berhasil dihapus',
    data: itemTerhapus
  });
});

// Endpoint untuk alamat yang tidak tersedia
app.use((req, res) => {
  res.status(404).json({
    sukses: false,
    pesan: 'Endpoint tidak ditemukan'
  });
});

app.listen(PORT, () => {
  console.log(`SERVER berjalan di http://localhost:${PORT}`);
});