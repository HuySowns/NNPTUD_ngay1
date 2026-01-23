// ===== CÂU 1 =====
class Product {
  constructor(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
  }
}
// ===== CÂU 2 =====
const products = [
  new Product(1, "iPhone 15 Pro", 35000000, 10, "Phone", true),
  new Product(2, "Samsung S24", 28000000, 0, "Phone", true),
  new Product(3, "MacBook Pro M3", 52000000, 5, "Laptop", true),
  new Product(4, "AirPods Pro", 6500000, 20, "Accessories", true),
  new Product(5, "Apple Watch", 12000000, 0, "Accessories", false),
  new Product(6, "Dell XPS", 42000000, 7, "Laptop", true)
];
// ===== CÂU 3 =====
const namePriceList = products.map(p => ({
  name: p.name,
  price: p.price
}));

console.log(namePriceList);
// ===== CÂU 4 =====
const inStockProducts = products.filter(p => p.quantity > 0);
console.log(inStockProducts);
// ===== CÂU 5 =====
const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log(hasExpensiveProduct);
// ===== CÂU 6 =====
const accessoriesAvailable = products
  .filter(p => p.category === "Accessories")
  .every(p => p.isAvailable === true);

console.log(accessoriesAvailable);
// ===== CÂU 7 =====
const totalInventoryValue = products.reduce(
  (sum, p) => sum + p.price * p.quantity,
  0
);

console.log(totalInventoryValue);
// ===== CÂU 8 =====
for (const p of products) {
  console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`);
}
// ===== CÂU 9 =====
for (const key in products[0]) {
  console.log(key + ": " + products[0][key]);
}
// ===== CÂU 10 =====
const sellingProducts = products
  .filter(p => p.isAvailable && p.quantity > 0)
  .map(p => p.name);

console.log(sellingProducts);