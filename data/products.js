let nextId = 4;

const products = [
  { id: 1, name: "Nasi Goreng Spesial", price: 25000, stock: 50, category: "Makanan" },
  { id: 2, name: "Es Teh Manis", price: 5000, stock: 100, category: "Minuman" },
  { id: 3, name: "Pulpen Pilot", price: 8000, stock: 200, category: "Alat Tulis" },
];

const getNextId = () => nextId++;

module.exports = { products, getNextId };