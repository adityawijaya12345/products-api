// =====================================================
// index.js
// File utama (entry point) aplikasi Express.js.
// Di sinilah server dibuat dan dijalankan.
// =====================================================

const express = require("express"); // Import framework Express

const app = express(); // Buat instance aplikasi Express
const PORT = 3000; // Port tempat server berjalan

// =====================================================
// MIDDLEWARE
// Middleware adalah fungsi yang dijalankan sebelum
// request sampai ke route handler.
// =====================================================

// Middleware untuk membaca JSON dari body request
// Tanpa ini, req.body akan selalu undefined
app.use(express.json());

// =====================================================
// ROUTES
// =====================================================

const productRoutes = require("./routes/products");

// Semua request ke /api/products akan ditangani oleh productRoutes
app.use("/api/products", productRoutes);

// --------------------------------------------------
// Route default: GET /
// Halaman selamat datang jika mengakses root URL
// --------------------------------------------------
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Selamat datang di Products API!",
    endpoints: {
      "GET /api/products": "Ambil semua produk",
      "GET /api/products/:id": "Ambil satu produk",
      "POST /api/products": "Tambah produk baru",
      "PUT /api/products/:id": "Update harga/stok produk",
      "DELETE /api/products/:id": "Hapus produk",
    },
  });
});

// --------------------------------------------------
// 404 Handler
// Jika endpoint yang diakses tidak ada
// --------------------------------------------------
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint '${req.originalUrl}' tidak ditemukan`,
  });
});

// =====================================================
// JALANKAN SERVER
// =====================================================
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
  console.log(`📦 Products API siap digunakan!`);
  console.log(`\nEndpoint tersedia:`);
  console.log(`  GET    http://localhost:${PORT}/api/products`);
  console.log(`  GET    http://localhost:${PORT}/api/products/:id`);
  console.log(`  POST   http://localhost:${PORT}/api/products`);
  console.log(`  PUT    http://localhost:${PORT}/api/products/:id`);
  console.log(`  DELETE http://localhost:${PORT}/api/products/:id`);
});
