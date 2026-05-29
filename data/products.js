// =====================================================
// routes/products.js
// File ini berisi semua ENDPOINT (route) untuk produk.
// Setiap route menangani satu jenis request HTTP.
// =====================================================

const express = require("express");
const router = express.Router(); // Membuat router terpisah agar kode lebih rapi
const { products, getNextId } = require("../data/products");

// --------------------------------------------------
// GET /api/products
// Mengambil SEMUA produk
// Bisa difilter dengan query param: ?category=Makanan
// Contoh: GET /api/products?category=Minuman
// --------------------------------------------------
router.get("/", (req, res) => {
  const { category } = req.query; // Ambil query parameter "category" jika ada

  if (category) {
    // Filter produk berdasarkan kategori (tidak case-sensitive)
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.status(200).json({
      success: true,
      total: filtered.length,
      data: filtered,
    });
  }

  // Kembalikan semua produk jika tidak ada filter
  res.status(200).json({
    success: true,
    total: products.length,
    data: products,
  });
});

// --------------------------------------------------
// GET /api/products/:id
// Mengambil SATU produk berdasarkan ID
// Contoh: GET /api/products/1
// --------------------------------------------------
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id); // Ambil ID dari URL, ubah ke angka
  const product = products.find((p) => p.id === id); // Cari produk dengan ID tersebut

  if (!product) {
    // Jika produk tidak ditemukan, kirim response 404
    return res.status(404).json({
      success: false,
      message: `Produk dengan ID ${id} tidak ditemukan`,
    });
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});

// --------------------------------------------------
// POST /api/products
// Menambah produk BARU
// Body (JSON) yang dibutuhkan: name, price, stock, category
// --------------------------------------------------
router.post("/", (req, res) => {
  const { name, price, stock, category } = req.body; // Ambil data dari body request

  // --- Validasi: pastikan semua field terisi ---
  if (!name || price === undefined || stock === undefined || !category) {
    return res.status(400).json({
      success: false,
      message: "Semua field harus diisi: name, price, stock, category",
    });
  }

  // --- Validasi: price dan stock harus angka positif ---
  if (typeof price !== "number" || price < 0) {
    return res.status(400).json({
      success: false,
      message: "Price harus berupa angka positif",
    });
  }

  if (typeof stock !== "number" || stock < 0) {
    return res.status(400).json({
      success: false,
      message: "Stock harus berupa angka positif",
    });
  }

  // Buat objek produk baru
  const newProduct = {
    id: getNextId(), // ID otomatis bertambah
    name: name.trim(),
    price,
    stock,
    category: category.trim(),
  };

  products.push(newProduct); // Tambahkan ke array

  // Kirim response 201 (Created) dengan data produk baru
  res.status(201).json({
    success: true,
    message: "Produk berhasil ditambahkan",
    data: newProduct,
  });
});

// --------------------------------------------------
// PUT /api/products/:id
// Mengupdate produk berdasarkan ID
// Hanya bisa update: price dan/atau stock
// Contoh: PUT /api/products/1
// --------------------------------------------------
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex((p) => p.id === id); // Cari INDEX produk

  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan ID ${id} tidak ditemukan`,
    });
  }

  const { price, stock } = req.body;

  // Pastikan minimal salah satu field (price atau stock) dikirim
  if (price === undefined && stock === undefined) {
    return res.status(400).json({
      success: false,
      message: "Minimal satu field harus diisi untuk diupdate: price atau stock",
    });
  }

  // Validasi price jika dikirim
  if (price !== undefined) {
    if (typeof price !== "number" || price < 0) {
      return res.status(400).json({
        success: false,
        message: "Price harus berupa angka positif",
      });
    }
    products[productIndex].price = price;
  }

  // Validasi stock jika dikirim
  if (stock !== undefined) {
    if (typeof stock !== "number" || stock < 0) {
      return res.status(400).json({
        success: false,
        message: "Stock harus berupa angka positif",
      });
    }
    products[productIndex].stock = stock;
  }

  res.status(200).json({
    success: true,
    message: "Produk berhasil diupdate",
    data: products[productIndex],
  });
});

// --------------------------------------------------
// DELETE /api/products/:id
// Menghapus produk berdasarkan ID
// Contoh: DELETE /api/products/2
// --------------------------------------------------
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan ID ${id} tidak ditemukan`,
    });
  }

  const deletedProduct = products.splice(productIndex, 1)[0]; // Hapus dari array

  res.status(200).json({
    success: true,
    message: `Produk "${deletedProduct.name}" berhasil dihapus`,
    data: deletedProduct,
  });
});

module.exports = router;
