// =====================================================
// data/products.js
// File ini berfungsi sebagai "database" sementara.
// Data disimpan di memori (array), bukan di database sungguhan.
// Artinya data akan hilang setiap kali server di-restart.
// =====================================================

// Simulasi auto-increment ID
let nextId = 4;

// Data awal produk (seed data)
const products = [
  {
    id: 1,
    name: "Nasi Goreng Spesial",
    price: 25000,
    stock: 50,
    category: "Makanan",
  },
  {
    id: 2,
    name: "Es Teh Manis",
    price: 5000,
    stock: 100,
    category: "Minuman",
  },
  {
    id: 3,
    name: "Pulpen Pilot",
    price: 8000,
    stock: 200,
    category: "Alat Tulis",
  },
];

// Fungsi untuk mendapatkan ID berikutnya (auto-increment)
const getNextId = () => nextId++;

module.exports = { products, getNextId };
