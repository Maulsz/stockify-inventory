/* ==========================================================
   STOCKIFY — script.js

   Inventory dashboard dengan HTML, CSS, dan JavaScript murni.

   Prinsip utama:
   "products" adalah sumber kebenaran. Semua perubahan dilakukan
   pada array ini, lalu tampilan digambar ulang dari array tersebut.

   Alur singkat:
     loadProducts()  -> muat data dari localStorage (saat dibuka)
     applyFilters()  -> gambar tabel sesuai pencarian & filter
     updateStats()   -> hitung dan tampilkan kartu statistik
     saveProducts()  -> simpan array ke localStorage setelah berubah

   Penjelasan lengkap alur dan konsep ada di README.md.

   Daftar isi:
   1. Data & konstanta
   2. State
   3. DOM selectors
   4. Helper
   5. Menampilkan produk (Level 1)
   6. Menambah produk (Level 2)
   7. Menghapus produk (Level 3)
   8. Mengedit produk (Level 4)
   9. Pencarian & filter (Level 5)
   10. Statistik dashboard (Level 6)
   11. localStorage (Level 7)
   12. Refresh UI
   13. Event listeners
   14. Program start
   ========================================================== */

/* ==========================================================
   1. DATA & KONSTANTA
   ========================================================== */

// Batas stok rendah. Stok <= nilai ini dianggap "Low Stock".
const LOW_STOCK_LIMIT = 10;

// Key localStorage untuk menyimpan daftar produk.
const STORAGE_KEY = "stockify-products";

// Data awal (dummy). Dipakai kalau localStorage belum berisi data.
// Memakai let karena array ini diganti saat delete dan load.
let products = [
  {
    id: 1,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 450000,
    stock: 12,
  },
  {
    id: 2,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 150000,
    stock: 34,
  },
  {
    id: 3,
    name: "USB-C Hub 7-in-1",
    category: "Accessories",
    price: 275000,
    stock: 6,
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 1850000,
    stock: 4,
  },
  {
    id: 5,
    name: "Aluminium Laptop Stand",
    category: "Accessories",
    price: 220000,
    stock: 18,
  },
  {
    id: 6,
    name: "A5 Dotted Notebook",
    category: "Stationery",
    price: 35000,
    stock: 120,
  },
  {
    id: 7,
    name: "Gel Pen Set (12 pcs)",
    category: "Stationery",
    price: 48000,
    stock: 0,
  },
  {
    id: 8,
    name: "27-inch LED Monitor",
    category: "Electronics",
    price: 2350000,
    stock: 9,
  },
];

/* ==========================================================
   2. STATE
   Variabel untuk mengingat kondisi aplikasi saat ini.
   ========================================================== */

// ID produk yang sedang menunggu konfirmasi hapus.
// null berarti tidak ada dialog hapus yang aktif.
let productIdToDelete = null;

// ID produk yang sedang diedit.
// null berarti form dalam mode Add.
let editingProductId = null;

/* ==========================================================
   3. DOM SELECTORS
   Semua elemen HTML diambil sekali di sini, lalu disimpan
   ke variabel supaya tidak perlu query berulang.
   ========================================================== */

// Tabel & informasi hasil
const productTableBody = document.querySelector("#product-table-body");
const productCount = document.querySelector("#product-count");
const emptyState = document.querySelector("#empty-state");

// Statistics cards
const totalProductsElement = document.querySelector("#total-products");
const totalStockElement = document.querySelector("#total-stock");
const lowStockCountElement = document.querySelector("#low-stock-count");
const inventoryValueElement = document.querySelector("#inventory-value");

// Search & filter
const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");

// Modal Add / Edit
const addProductButton = document.querySelector("#add-product-btn");
const productModal = document.querySelector("#product-modal");
const modalTitle = document.querySelector("#modal-title");
const closeModalButton = document.querySelector("#close-modal-btn");
const cancelModalButton = document.querySelector("#cancel-modal-btn");
const submitProductButton = document.querySelector("#submit-product-btn");

// Form & input
const productForm = document.querySelector("#product-form");
const nameInput = document.querySelector("#product-name");
const categoryInput = document.querySelector("#product-category");
const priceInput = document.querySelector("#product-price");
const stockInput = document.querySelector("#product-stock");
const formError = document.querySelector("#form-error");

// Confirmation dialog (Delete)
const confirmModal = document.querySelector("#confirm-modal");
const confirmMessage = document.querySelector("#confirm-message");
const cancelDeleteButton = document.querySelector("#cancel-delete-btn");
const confirmDeleteButton = document.querySelector("#confirm-delete-btn");

// Toast notification
const toast = document.querySelector("#toast");

/* ==========================================================
   4. HELPER
   ========================================================== */

// Mengubah angka menjadi format Rupiah.
// Contoh: formatCurrency(450000) -> "Rp 450.000"
function formatCurrency(number) {
  return number.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });
}

// Menampilkan notifikasi singkat, lalu menyembunyikannya
// lagi setelah 2,5 detik.
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");

  // Hentikan timer sebelumnya kalau toast dipanggil berkali-kali.
  clearTimeout(toastTimer);

  toastTimer = setTimeout(function () {
    toast.classList.remove("is-visible");
  }, 2500);
}

/* ==========================================================
   5. MENAMPILKAN PRODUK (Level 1)
   ========================================================== */

// Menentukan label dan class badge berdasarkan jumlah stok.
// Urutan pengecekan penting: stok 0 harus dicek sebelum batas Low Stock.
function getStockStatus(stock) {
  if (stock === 0) {
    return {
      label: "Out of Stock",
      className: "badge-danger",
    };
  } else if (stock <= LOW_STOCK_LIMIT) {
    return {
      label: "Low Stock",
      className: "badge-warning",
    };
  } else {
    return {
      label: "In Stock",
      className: "badge-success",
    };
  }
}

// Menampilkan productList sebagai baris tabel.
// Parameter dipakai (bukan langsung products) supaya function ini juga
// bisa menampilkan hasil pencarian/filter.
// data-id pada tombol dipakai setupActionButtons() untuk tahu produk mana
// yang harus diedit atau dihapus.
function renderProducts(productList) {
  // Hapus baris lama dulu supaya tidak menumpuk saat render ulang.
  productTableBody.innerHTML = "";

  productList.forEach((product) => {
    const statusStock = getStockStatus(product.stock);
    productTableBody.innerHTML += `
    
  <tr>
    <td>
      <div class="product-cell"> 
        <span class="product-name">${product.name}</span>
        <span class="product-id">ID: ${product.id}</span>
      </div>
    </td>
    
    <td><span class="category-tag">${product.category}</span></td>
    <td class="text-right num">${formatCurrency(product.price)}</td>
    <td class="text-right num">${product.stock}</td>
    <td><span class="badge ${statusStock.className}">${statusStock.label}</span></td>
    
        <td class="text-right">
          <div class="row-actions">
            <button type="button" class="btn-action btn-edit" data-id="${product.id}">Edit</button>
            <button type="button" class="btn-action btn-delete" data-id="${product.id}">Delete</button>
          </div>
        </td>
  </tr>
    `;
  });

  setupActionButtons();
}

/* ==========================================================
   6. MENAMBAH PRODUK (Level 2)
   ========================================================== */

// Menampilkan modal form (dipakai untuk Add dan Edit).
function openProductModal() {
  productModal.classList.add("is-open");
}

// Menutup modal sekaligus mengembalikan form ke mode Add.
// Reset ini penting karena Add dan Edit memakai modal yang sama.
function closeProductModal() {
  productModal.classList.remove("is-open");
  productForm.reset();
  editingProductId = null;
  modalTitle.textContent = "Add Product";
  submitProductButton.textContent = "Save Product";
  formError.hidden = true;
}

// Mengambil nilai input form dan mengembalikannya sebagai satu object.
// .value selalu string, jadi price dan stock diubah dengan Number().
function getFormData() {
  return {
    name: nameInput.value.trim(),
    category: categoryInput.value,
    price: Number(priceInput.value),
    stock: Number(stockInput.value),
  };
}

// Mengecek data form.
// Mengembalikan pesan error (string) kalau tidak valid,
// atau string kosong "" kalau semuanya valid.
function validateProduct(productData) {
  if (productData.name === "") {
    return "Product name is required.";
  } else if (productData.category === "") {
    return "Please select a category.";
  } else if (priceInput.value === "") {
    return "Price must be 0 or more.";
  } else if (productData.price < 0) {
    return "Price must be 0 or more.";
  } else if (stockInput.value === "") {
    return "Stock must be 0 or more.";
  } else if (productData.stock < 0) {
    return "Stock must be 0 or more.";
  }

  return "";
}

// Membuat produk baru dengan id unik, lalu menyegarkan tampilan.
function addProduct(productData) {
  const newObject = {
    id: Date.now(),
    name: productData.name,
    category: productData.category,
    price: productData.price,
    stock: productData.stock,
  };

  products.push(newObject);
  // Dulu tiga baris ini dipanggil terpisah:
  //   applyFilters();
  //   updateStats();
  //   saveProducts();
  // Diganti refreshUI() karena ketiganya selalu dipanggil berurutan
  // setelah products berubah. Cukup ditulis sekali di satu function.
  refreshUI();
  showToast("Product added successfully");
}

// Dijalankan saat form disubmit.
// Menghubungkan getFormData() -> validateProduct() -> add/update.
function handleFormSubmit(event) {
  event.preventDefault();

  const newData = getFormData();
  const validasiData = validateProduct(newData);

  if (validasiData) {
    formError.textContent = validasiData;
    formError.hidden = false;
    return;
  } else if (editingProductId !== null) {
    updateProduct(editingProductId, newData);
  } else {
    addProduct(newData);
  }

  closeProductModal();
}

/* ==========================================================
   7. MENGHAPUS PRODUK (Level 3)
   ========================================================== */

// Memasang event listener pada semua tombol Edit dan Delete.
// Harus dipanggil setiap kali tabel digambar ulang, karena tombolnya
// dibuat ulang oleh renderProducts().
function setupActionButtons() {
  const btnDelete = document.querySelectorAll(".btn-delete");
  btnDelete.forEach((btn) =>
    btn.addEventListener("click", () => {
      const dataId = Number(btn.dataset.id);
      openDeleteConfirm(dataId);
    }),
  );

  const btnEdit = document.querySelectorAll(".btn-edit");
  btnEdit.forEach((btn) => {
    btn.addEventListener("click", () => {
      const dataId = Number(btn.dataset.id);
      openEditModal(dataId);
    });
  });
}

// Menyimpan id yang akan dihapus dan menampilkan dialog konfirmasi.
function openDeleteConfirm(productId) {
  productIdToDelete = productId;

  const product = products.find((p) => p.id === productIdToDelete);
  confirmMessage.textContent = `${product.name} will be permanently removed from your inventory.`;
  confirmModal.classList.add("is-open");
}

// Menutup dialog konfirmasi.
// productIdToDelete dikosongkan supaya dialog tidak menyimpan id lama.
function closeDeleteConfirm() {
  confirmModal.classList.remove("is-open");
  productIdToDelete = null;
}

// Menghapus produk berdasarkan id, lalu menyegarkan tampilan.
// filter() membuat array baru, jadi hasilnya di-assign ulang ke products.
function deleteProduct(productId) {
  products = products.filter((p) => p.id !== productId);

  // Dulu: applyFilters(); updateStats(); saveProducts();
  // Sekarang cukup refreshUI() karena ketiganya selalu dipanggil berurutan
  // setelah products berubah.
  refreshUI();
  showToast("Product deleted");
}

/* ==========================================================
   8. MENGEDIT PRODUK (Level 4)
   ========================================================== */

// Membuka modal Edit dan mengisi form dengan data produk.
// editingProductId disimpan supaya handleFormSubmit() tahu
// bahwa submit ini harus update, bukan add.
function openEditModal(productId) {
  editingProductId = productId;

  const produk = products.find((p) => p.id === productId);
  modalTitle.textContent = "Edit Product";
  submitProductButton.textContent = "Update Product";
  nameInput.value = produk.name;
  categoryInput.value = produk.category;
  priceInput.value = produk.price;
  stockInput.value = produk.stock;

  openProductModal();
}

// Mengubah data produk yang sudah ada.
// map() membuat array baru; produk yang id-nya cocok diganti dengan
// object hasil spread (property lama + data baru dari form).
// Cara lain (mengubah object langsung dengan find) dibahas di README.
function updateProduct(productId, productData) {
  products = products.map((p) => {
    if (p.id === productId) {
      return { ...p, ...productData };
    } else {
      return p;
    }
  });

  // Dulu: applyFilters(); updateStats(); saveProducts();
  // Sekarang cukup refreshUI() karena ketiganya selalu dipanggil berurutan
  // setelah products berubah.
  refreshUI();
  showToast("Product updated");
}

/* ==========================================================
   9. PENCARIAN & FILTER (Level 5)
   ========================================================== */

// Menyaring products berdasarkan kata kunci nama dan kategori,
// lalu menggambar hasilnya.
function applyFilters() {
  const word = searchInput.value.toLowerCase().trim();
  const kategori = categoryFilter.value;

  const hasil = products.filter(
    (product) =>
      product.name.toLowerCase().includes(word) &&
      (kategori === "all" || kategori === product.category),
  );

  renderProducts(hasil);
  updateResultInfo(hasil.length);
}

// Menampilkan teks jumlah produk dan empty state kalau hasilnya 0.
function updateResultInfo(count) {
  productCount.textContent = `Showing ${count} of ${products.length} products`;
  emptyState.hidden = count !== 0;
}

/* ==========================================================
   10. STATISTIK DASHBOARD (Level 6)
   ========================================================== */

// Menjumlahkan seluruh stok.
function calculateTotalStock() {
  return products.reduce((total, item) => {
    return total + item.stock;
  }, 0);
}

// Menjumlahkan nilai inventaris (harga x stok).
function calculateInventoryValue() {
  return products.reduce((total, item) => {
    return total + item.price * item.stock;
  }, 0);
}

// Menghitung jumlah produk dengan stok rendah (termasuk stok 0).
function countLowStock() {
  const lowStockItem = products.filter(
    (item) => item.stock <= LOW_STOCK_LIMIT || item.stock === 0,
  );

  return lowStockItem.length;
}

// Menampilkan semua statistik ke kartu.
function updateStats() {
  totalProductsElement.textContent = products.length;
  totalStockElement.textContent = calculateTotalStock();
  lowStockCountElement.textContent = countLowStock();
  inventoryValueElement.textContent = formatCurrency(calculateInventoryValue());
}

/* ==========================================================
   11. LOCALSTORAGE (Level 7)
   ========================================================== */

// Menyimpan array products ke localStorage.
// localStorage hanya menerima string, jadi array diubah dengan
// JSON.stringify() terlebih dahulu.
function saveProducts() {
  const data = JSON.stringify(products);
  localStorage.setItem(STORAGE_KEY, data);
}

// Memuat data dari localStorage saat halaman dibuka.
// Kalau belum ada data (null), dummy data tetap dipakai.
function loadProducts() {
  const data = localStorage.getItem(STORAGE_KEY);

  if (data !== null) {
    products = JSON.parse(data);
  }
}

/* ==========================================================
   12. REFRESH UI
   ========================================================== */

// Menyimpan data, menggambar ulang tabel, dan memperbarui statistik.
// Dipakai setelah products berubah dan saat halaman pertama dibuka.
function refreshUI() {
  // loadProducts() sengaja TIDAK dipanggil di sini. Function itu mengganti
  // products dengan data lama dari localStorage, sehingga perubahan yang
  // baru saja dilakukan bisa hilang sebelum sempat disimpan.
  saveProducts();
  applyFilters();
  updateStats();
}

/* ==========================================================
   13. EVENT LISTENERS
   ========================================================== */

// Modal Add / Edit
addProductButton.addEventListener("click", openProductModal);
closeModalButton.addEventListener("click", closeProductModal);
cancelModalButton.addEventListener("click", closeProductModal);

// Submit form
productForm.addEventListener("submit", handleFormSubmit);

// Dialog konfirmasi hapus
cancelDeleteButton.addEventListener("click", closeDeleteConfirm);
confirmDeleteButton.addEventListener("click", function () {
  deleteProduct(productIdToDelete);
  closeDeleteConfirm();
});

// Pencarian & filter
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
// Close modal lewat overlay

// Tes: membedakan target dan currentTarget
productModal.addEventListener("click", function (event) {
  // event.target = elemen yang benar-benar diklik (bisa overlay, input, atau tombol).
  // event.currentTarget = elemen tempat listener ini dipasang, yaitu #product-modal.
  // console.log("target:", event.target);
  // console.log("currentTarget:", event.currentTarget);

  if (event.target === event.currentTarget) {
    // === mengecek elemen yang sama persis, bukan "termasuk di dalam".
    // Jadi klik input/judul (target-nya elemen lain) tidak ikut menutup modal.
    closeProductModal();
  }
});

document.addEventListener("keydown", (event) => {
  // console.log(event.key);
  if (event.key === "Escape") {
    closeProductModal();
  }
});

// document.addEventListener("keydown", (event) => {
//   console.log(event);
//   console.log(event.constructor.name);
//   console.log(event.type);
// });

/* ==========================================================
   14. PROGRAM START
   Kode di bagian ini langsung dijalankan saat halaman dibuka.
   ========================================================== */

// Urutan penting: muat data dulu, baru gambar tabel dan statistik.
// Kalau loadProducts() ditaruh setelah applyFilters(), tabel akan
// terlanjur digambar dari data dummy.
loadProducts();
refreshUI();
