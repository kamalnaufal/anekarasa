const CONFIG = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbxrAVCbIk-5n8hXrT_EdYtp0NtmWi-4x4OUuoaTfxXP5M4s9VnBcAMfB1gBCpdQKOCygA/exec',
  ADMIN_WA: '628112341055', // Ganti dengan nomor WA Admin (awali 62)
  ADMIN_PASS: 'anekarasa2027', // Password halaman admin
  MIN_RESELLER_QTY: 24 // >= 24 pcs harga reseller, < 24 pcs harga normal
};

// Harga normal = Harga Reseller + 5.000 per toples
const PRODUCTS = [
  // Toples Reguler 500gram
  { id: 1, nama: 'Triple Cheese', kategori: 'Toples Reguler 500gram', hargaReseller: 75000, hargaNormal: 80000 },
  { id: 2, nama: 'Spicy Floss', kategori: 'Toples Reguler 500gram', hargaReseller: 75000, hargaNormal: 80000 },
  { id: 3, nama: 'Nestum Bomb', kategori: 'Toples Reguler 500gram', hargaReseller: 72500, hargaNormal: 77500 },
  { id: 4, nama: 'Choco Almond', kategori: 'Toples Reguler 500gram', hargaReseller: 65000, hargaNormal: 70000 },
  { id: 5, nama: 'Milk Almond', kategori: 'Toples Reguler 500gram', hargaReseller: 65000, hargaNormal: 70000 },
  { id: 6, nama: 'Kastangel', kategori: 'Toples Reguler 500gram', hargaReseller: 62500, hargaNormal: 67500 },
  { id: 7, nama: 'Donut Almond', kategori: 'Toples Reguler 500gram', hargaReseller: 60000, hargaNormal: 65000 },
  { id: 8, nama: 'Hazel Choho Crunch', kategori: 'Toples Reguler 500gram', hargaReseller: 60000, hargaNormal: 65000 },
  { id: 9, nama: 'Greentea Nutball', kategori: 'Toples Reguler 500gram', hargaReseller: 60000, hargaNormal: 65000 },
  { id: 10, nama: 'Coffe Bueno', kategori: 'Toples Reguler 500gram', hargaReseller: 60000, hargaNormal: 65000 },
  { id: 11, nama: 'Black Caramel', kategori: 'Toples Reguler 500gram', hargaReseller: 60000, hargaNormal: 65000 },
  { id: 12, nama: 'Milk Cornflakes', kategori: 'Toples Reguler 500gram', hargaReseller: 60000, hargaNormal: 65000 },
  { id: 13, nama: 'Tiramisu', kategori: 'Toples Reguler 500gram', hargaReseller: 60000, hargaNormal: 65000 },
  { id: 14, nama: 'Nutella', kategori: 'Toples Reguler 500gram', hargaReseller: 57500, hargaNormal: 62500 },
  { id: 15, nama: 'Nastar Choco', kategori: 'Toples Reguler 500gram', hargaReseller: 57500, hargaNormal: 62500 },
  { id: 16, nama: 'Brownies Almond', kategori: 'Toples Reguler 500gram', hargaReseller: 57500, hargaNormal: 62500 },
  { id: 17, nama: 'Nastar Cheese', kategori: 'Toples Reguler 500gram', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 18, nama: 'Banana', kategori: 'Toples Reguler 500gram', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 19, nama: 'Banana Raw', kategori: 'Toples Reguler 500gram', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 20, nama: 'Almond Stick', kategori: 'Toples Reguler 500gram', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 21, nama: 'Choco Stick', kategori: 'Toples Reguler 500gram', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 22, nama: 'Salju Mede', kategori: 'Toples Reguler 500gram', hargaReseller: 52500, hargaNormal: 57500 },
  { id: 23, nama: 'Rakkasei', kategori: 'Toples Reguler 500gram', hargaReseller: 50000, hargaNormal: 55000 },
  { id: 24, nama: 'Coklat Kurma', kategori: 'Toples Reguler 500gram', hargaReseller: 50000, hargaNormal: 55000 },
  { id: 25, nama: 'Sagu Cheese', kategori: 'Toples Reguler 500gram', hargaReseller: 50000, hargaNormal: 55000 },
  // Toples Jar 600ml
  { id: 26, nama: 'Royal ALmod', kategori: 'Toples Jar 600ml', hargaReseller: 62500, hargaNormal: 67500 },
  { id: 27, nama: 'Rendang Floss', kategori: 'Toples Jar 600ml', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 28, nama: 'Rich Choho', kategori: 'Toples Jar 600ml', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 29, nama: 'Swiss Tart Almond', kategori: 'Toples Jar 600ml', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 30, nama: 'Red Been', kategori: 'Toples Jar 600ml', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 31, nama: 'Milky Milo', kategori: 'Toples Jar 600ml', hargaReseller: 55000, hargaNormal: 60000 },
  { id: 32, nama: 'Dancow Cheese', kategori: 'Toples Jar 600ml', hargaReseller: 52500, hargaNormal: 57500 },
  { id: 33, nama: 'Creamy Oreo', kategori: 'Toples Jar 600ml', hargaReseller: 50000, hargaNormal: 55000 },
  { id: 34, nama: 'Salju Cheese', kategori: 'Toples Jar 600ml', hargaReseller: 50000, hargaNormal: 55000 },
  { id: 35, nama: 'Nastar Clasic', kategori: 'Toples Jar 600ml', hargaReseller: 50000, hargaNormal: 55000 },
  { id: 36, nama: 'Berry Cheese Bar', kategori: 'Toples Jar 600ml', hargaReseller: 50000, hargaNormal: 55000 },
  // Cemilan
  { id: 37, nama: 'Sasagon 1kg', kategori: 'Cemilan', hargaReseller: 80000, hargaNormal: 85000 }
];