/* ==========================================================
   STOCKIFY — script.js

   File ini adalah KERANGKA latihan JavaScript.
   Data, selector DOM, dan nama function sudah disiapkan.
   Isi logikanya adalah tugasmu, mengikuti TODO dan CLUE.

   CARA MENGERJAKAN:
   1. Kerjakan TODO berurutan sesuai level. Jangan melompat.
   2. Setelah setiap TODO, simpan file lalu cek di browser
      dan buka Console (F12) untuk melihat error.
   3. Gunakan console.log() untuk melihat isi variabel
      kapan pun kamu bingung.
   4. Materi untuk setiap TODO dijelaskan di README.md bagian D.

   PROGRES:
   [x] Level 1 — Display Products
   [x] Level 2 — Add Products
   [x] Level 3 — Delete Products
   [x] Level 4 — Edit Products
   [x] Level 5 — Search and Filter
   [x] Level 6 — Dashboard Statistics
   [ ] Level 7 — localStorage

   Daftar isi file:
   1. Data & konstanta
   2. State (variabel penanda kondisi aplikasi)
   3. DOM selectors
   4. Helper siap pakai (BUKAN bagian latihan)
   5. Level 1 — Display Products
   6. Level 2 — Add Products
   7. Level 3 — Delete Products
   8. Level 4 — Edit Products
   9. Level 5 — Search and Filter
   10. Level 6 — Dashboard Statistics
   11. Level 7 — localStorage
   12. Event listeners
   13. Program start
   ========================================================== */

/* ==========================================================
   1. DATA & KONSTANTA
   ========================================================== */

// Batas stok rendah. Produk dengan stok <= angka ini dianggap "Low Stock".
// Disimpan di satu konstanta supaya kalau ingin diganti, cukup ubah di sini.
const LOW_STOCK_LIMIT = 10;

// Nama "kunci" untuk menyimpan data di localStorage (dipakai di Level 7)
const STORAGE_KEY = "stockify-products";

// Dummy data: array of objects.
// Setiap object adalah satu produk.
// Menggunakan "let" (bukan const) karena pada Level 3 dan Level 7
// array ini akan DIGANTI dengan array baru.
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
   Variabel untuk "mengingat" kondisi aplikasi saat ini.
   ========================================================== */

// Menyimpan ID produk yang akan dihapus (Level 3).
// null artinya "belum ada produk yang dipilih".
let productIdToDelete = null;

// Menyimpan ID produk yang sedang diedit (Level 4).
// null artinya form sedang dalam mode "Add", bukan "Edit".
let editingProductId = null;

/* ==========================================================
   3. DOM SELECTORS
   Semua elemen HTML yang dibutuhkan JavaScript diambil di sini,
   sekali saja, lalu disimpan ke dalam variabel.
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
   4. HELPER SIAP PAKAI
   Function di bagian ini SUDAH JADI dan BUKAN bagian latihan.
   Kamu cukup MEMANGGILNYA. Penjelasannya ada di README.md.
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

// Menampilkan notifikasi singkat di pojok kanan bawah,
// lalu menyembunyikannya lagi setelah 2,5 detik.
// Contoh: showToast("Product added successfully")
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");

  // Hentikan timer sebelumnya (kalau toast dipanggil berkali-kali)
  clearTimeout(toastTimer);

  toastTimer = setTimeout(function () {
    toast.classList.remove("is-visible");
  }, 2500);
}

/* ==========================================================
   5. LEVEL 1 — DISPLAY PRODUCTS
   Materi: array of objects, property access, function,
           return, if/else, forEach(), template literals,
           innerHTML
   ========================================================== */

// ----------------------------------------------------------
// TODO 1.1 — getStockStatus(stock)
// ----------------------------------------------------------
// Tujuan:
//   Menentukan status stok sebuah produk berdasarkan jumlah stoknya.
//
// Function ini menerima 1 parameter: stock (number).
// Function ini harus RETURN sebuah object berisi 2 property:
//   - label     : teks yang tampil di badge
//   - className : class CSS untuk warna badge
//
// Aturannya:
//   stock sama dengan 0               -> "Out of Stock", "badge-danger"
//   stock kurang dari / sama dengan
//   LOW_STOCK_LIMIT                   -> "Low Stock",    "badge-warning"
//   selain itu                        -> "In Stock",     "badge-success"
//
// CLUE:
// - Gunakan if / else if / else.
// - Urutan pengecekan PENTING. Pikirkan: kalau stock = 0,
//   apakah 0 juga <= LOW_STOCK_LIMIT? Maka mana yang harus dicek dulu?
// - Gunakan === untuk membandingkan, bukan =.
// - Bentuk object yang di-return: { label: "...", className: "..." }
//
// Cara mengetes (tulis sementara di bawah function, lalu hapus):
//   console.log(getStockStatus(0));   // harus Out of Stock
//   console.log(getStockStatus(5));   // harus Low Stock
//   console.log(getStockStatus(50));  // harus In Stock
function getStockStatus(stock) {
  // Tulis kode kamu di sini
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
// console.log(getStockStatus(0)); // harus Out of Stock
// console.log(getStockStatus(5)); // harus Low Stock
// console.log(getStockStatus(50)); // harus In Stock

// ----------------------------------------------------------
// TODO 1.2 — renderProducts(productList)
// ----------------------------------------------------------
// Tujuan:
//   Menampilkan setiap produk di dalam productList sebagai
//   satu baris <tr> di tabel.
//
// Kenapa pakai parameter productList, bukan langsung "products"?
//   Karena nanti (Level 5) function ini juga dipakai untuk
//   menampilkan HASIL PENCARIAN, bukan hanya semua produk.
//
// Langkah-langkah:
//   a. Kosongkan isi productTableBody terlebih dahulu.
//      (Kenapa? Kalau tidak, baris lama akan menumpuk setiap kali
//       function ini dipanggil.)
//   b. Lakukan perulangan untuk setiap produk di productList.
//   c. Untuk setiap produk:
//      - panggil getStockStatus() dengan stok produk tersebut
//      - buat string HTML satu baris <tr> menggunakan template literal
//      - tambahkan string tersebut ke dalam productTableBody
//   d. (Tunggu Level 3) Di akhir function nanti akan ada satu baris tambahan.
//
// CLUE:
// - Mengosongkan elemen: elemen.innerHTML = ""
// - Perulangan: productList.forEach(function (product) { ... })
// - Akses data: product.name, product.category, product.stock, dst.
// - Harga: gunakan helper formatCurrency(product.price)
// - Template literal memakai backtick ` ` dan ${ } untuk memasukkan nilai.
// - Menambah isi TANPA menghapus isi lama: elemen.innerHTML += `...`
// - Struktur HTML satu baris (lengkap dengan class-nya) sudah ada
//   sebagai komentar di index.html, di atas <tbody>. Contek strukturnya!
// - Jangan lupa atribut data-id="${product.id}" pada tombol Edit dan Delete.
//   Atribut ini akan sangat penting di Level 3 dan 4.
function renderProducts(productList) {
  // Tulis kode kamu di sini
  // TODO 3.1 (kerjakan nanti di Level 3):
  // Panggil setupActionButtons() di baris paling akhir function ini.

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

// TODO 1.3 ada di bagian paling bawah file (PROGRAM START).

/* ==========================================================
   6. LEVEL 2 — ADD PRODUCTS
   Materi: classList, event listener, form value, Number(),
           conditional, object, push(), event.preventDefault()
   ========================================================== */

// ----------------------------------------------------------
// TODO 2.1 — openProductModal()
// ----------------------------------------------------------
// Tujuan: menampilkan modal form.
//
// CLUE:
// - Modal ditampilkan dengan menambahkan class "is-open"
//   ke productModal. (Lihat CSS bagian 13.)
// - Gunakan elemen.classList.add("nama-class")
// - Bonus: arahkan kursor langsung ke input nama dengan nameInput.focus()
function openProductModal() {
  // Tulis kode kamu di sini

  productModal.classList.add("is-open");
}

// ----------------------------------------------------------
// TODO 2.2 — closeProductModal()
// ----------------------------------------------------------
// Tujuan: menyembunyikan modal dan membersihkan form.
//
// CLUE:
// - Kebalikan dari TODO 2.1: gunakan classList.remove()
// - Mengosongkan semua input form sekaligus: productForm.reset()
// - Sembunyikan pesan error: formError.hidden = true
//
// TODO 4.4 (kerjakan nanti di Level 4):
//   Kembalikan form ke mode "Add":
//   - editingProductId kembali menjadi null
//   - judul modal kembali "Add Product"
//   - teks tombol submit kembali "Save Product"
function closeProductModal() {
  // Tulis kode kamu di sini

  productModal.classList.remove("is-open");
  productForm.reset();
  editingProductId = null;
  modalTitle.textContent = "Add Product";
  submitProductButton.textContent = "Save Product";
  formError.hidden = true;
}

// TODO 2.3 ada di bagian EVENT LISTENERS (bawah file).

// ----------------------------------------------------------
// TODO 2.4 — getFormData()
// ----------------------------------------------------------
// Tujuan:
//   Mengambil semua nilai dari input form, lalu RETURN
//   dalam bentuk SATU object.
//
// Object yang di-return harus punya property:
//   name, category, price, stock
//
// CLUE:
// - Nilai input diambil dengan: namaInput.value
// - .value SELALU berupa string, walaupun input-nya type="number".
//   Untuk price dan stock, ubah menjadi number dengan Number(...)
// - Untuk name, hapus spasi di awal/akhir dengan .trim()
// - Coba console.log(getFormData()) untuk memastikan hasilnya benar.
function getFormData() {
  // Tulis kode kamu di sini
  return {
    name: nameInput.value.trim(),
    category: categoryInput.value,
    price: Number(priceInput.value),
    stock: Number(stockInput.value),
  };
}

// ----------------------------------------------------------
// TODO 2.5 — validateProduct(productData)
// ----------------------------------------------------------
// Tujuan:
//   Mengecek apakah data form valid.
//   - Jika TIDAK valid -> return pesan error (string)
//   - Jika valid       -> return string kosong ""
//
// Aturan validasi (pesan error dalam Bahasa Inggris):
//   - name kosong                  -> "Product name is required."
//   - category kosong              -> "Please select a category."
//   - price kosong / kurang dari 0 -> "Price must be 0 or more."
//   - stock kosong / kurang dari 0 -> "Stock must be 0 or more."
//
// CLUE:
// - Gunakan beberapa if. Begitu menemukan kesalahan, langsung return.
// - String kosong "" dianggap false. Jadi !productData.name bernilai
//   true kalau name kosong.
// - Input number yang kosong, setelah Number(""), menjadi 0.
//   Untuk mengecek input kosong, kamu bisa cek priceInput.value === ""
// - Kalau semua lolos, return "" di baris terakhir.
function validateProduct(productData) {
  // Tulis kode kamu di sini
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

// ----------------------------------------------------------
// TODO 2.6 — addProduct(productData)
// ----------------------------------------------------------
// Tujuan:
//   Membuat object produk baru, memasukkannya ke array products,
//   lalu memperbarui tampilan.
//
// CLUE:
// - Produk baru butuh id yang unik. Cara sederhana: Date.now()
//   (menghasilkan angka milidetik saat ini, selalu berbeda).
// - Buat object baru: { id: ..., name: productData.name, ... }
// - Masukkan ke array dengan products.push(objekBaru)
// - Setelah data berubah, tampilan harus digambar ulang:
//   panggil renderProducts(products)
// - Beri tahu pengguna: showToast("Product added successfully")
function addProduct(productData) {
  // Tulis kode kamu di sini
  const newObject = {
    id: Date.now(),
    name: productData.name,
    category: productData.category,
    price: productData.price,
    stock: productData.stock,
  };
  products.push(newObject);
  // renderProducts(products);
  applyFilters();
  updateStats();
  // applyFilters() dipakai (bukan renderProducts) agar filter/pencarian
  // yang aktif tetap diterapkan; updateStats() memperbarui kartu statistik.
  showToast("Product added successfully");
}

// ----------------------------------------------------------
// TODO 2.7 — handleFormSubmit(event)
// ----------------------------------------------------------
// Tujuan:
//   Function ini dijalankan ketika form di-submit
//   (tombol "Save Product" diklik atau Enter ditekan).
//   Function ini yang MENGHUBUNGKAN TODO 2.4, 2.5, dan 2.6.
//
// Langkah-langkah:
//   a. Cegah halaman reload: event.preventDefault()
//   b. Ambil data form (panggil getFormData, simpan ke variabel)
//   c. Validasi data (panggil validateProduct, simpan hasilnya)
//   d. Jika ada pesan error:
//        - tampilkan pesan di formError (textContent)
//        - munculkan formError (formError.hidden = false)
//        - hentikan function dengan return
//   e. Jika tidak ada error:
//        - panggil addProduct(...)
//        - tutup modal
//
// TODO 4.3 (kerjakan nanti di Level 4):
//   Ubah langkah (e). Jika editingProductId tidak null,
//   panggil updateProduct(...), BUKAN addProduct(...).
function handleFormSubmit(event) {
  // Tulis kode kamu di sini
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

// TODO 2.8 ada di bagian EVENT LISTENERS (bawah file).

/* ==========================================================
   7. LEVEL 3 — DELETE PRODUCTS
   Materi: querySelectorAll(), data attribute (dataset),
           find(), filter(), mengganti isi array
   ========================================================== */

// ----------------------------------------------------------
// TODO 3.2 — setupActionButtons()
// ----------------------------------------------------------
// Tujuan:
//   Memasang event listener pada SEMUA tombol Edit dan Delete
//   di dalam tabel.
//
// Kenapa tidak dipasang di bagian EVENT LISTENERS saja?
//   Karena tombol-tombol ini baru ADA setelah renderProducts()
//   dijalankan. Setiap kali tabel digambar ulang, tombolnya baru lagi.
//   Itu sebabnya function ini dipanggil di akhir renderProducts() (TODO 3.1).
//
// CLUE:
// - Ambil semua tombol delete: document.querySelectorAll(".btn-delete")
// - Lakukan forEach untuk setiap tombol, lalu pasang addEventListener("click", ...)
// - Di dalam listener, ambil id dari atribut data-id:
//   button.dataset.id  -> hasilnya STRING, ubah dengan Number(...)
// - Kirim id tersebut ke openDeleteConfirm(id)
//
// TODO 4.5 (kerjakan nanti di Level 4):
//   Lakukan hal yang sama untuk tombol ".btn-edit",
//   lalu kirim id-nya ke openEditModal(id).
function setupActionButtons() {
  // Tulis kode kamu di sini
  const btnDelete = document.querySelectorAll(".btn-delete");
  btnDelete.forEach((btn) =>
    btn.addEventListener("click", () => {
      const dataId = Number(btn.dataset.id);
      // openEditModal(dataId);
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

// ----------------------------------------------------------
// TODO 3.3 — openDeleteConfirm(productId)
// ----------------------------------------------------------
// Tujuan:
//   Menampilkan dialog konfirmasi sebelum produk benar-benar dihapus.
//
// Langkah-langkah:
//   a. Simpan productId ke variabel state productIdToDelete
//   b. Cari produknya untuk mendapatkan namanya
//   c. Ubah teks confirmMessage, misalnya:
//      "Mechanical Keyboard will be permanently removed from your inventory."
//   d. Tampilkan confirmModal (class "is-open")
//
// CLUE:
// - Mencari SATU item dalam array: products.find(...)
// - find() menerima callback yang return true/false.
//   Bandingkan product.id dengan productId.
// - Ingat: find() menghasilkan OBJECT (atau undefined jika tidak ada).
function openDeleteConfirm(productId) {
  // Tulis kode kamu di sini
  productIdToDelete = productId;
  const product = products.find((p) => p.id === productIdToDelete);
  confirmMessage.textContent = `${product.name} will be permanently removed from your inventory.`;
  confirmModal.classList.add("is-open");
}

// ----------------------------------------------------------
// TODO 3.4 — closeDeleteConfirm()
// ----------------------------------------------------------
// Tujuan: menyembunyikan dialog konfirmasi.
//
// CLUE:
// - Hapus class "is-open" dari confirmModal
// - Kembalikan productIdToDelete menjadi null
function closeDeleteConfirm() {
  // Tulis kode kamu di sini
  confirmModal.classList.remove("is-open");
  productIdToDelete = null; // Jelasin ini dong kenapa di reset ke null lagi
  // dan juga ada bebrapa variable yang sudah ada dluan sebelum gw buat (set up dari agent sebelumnya) gw mau tau kenapa itu di buat dan fungsi nya buat apa
}

// ----------------------------------------------------------
// TODO 3.5 — deleteProduct(productId)
// ----------------------------------------------------------
// Tujuan:
//   Menghapus produk dari array berdasarkan ID, lalu
//   memperbarui tampilan.
//
// CLUE:
// - filter() membuat array BARU berisi item yang LOLOS syarat.
// - Jadi pertanyaannya terbalik: produk mana yang ingin DISIMPAN?
//   (Jawaban: semua produk yang id-nya TIDAK SAMA dengan productId.)
// - Simpan hasil filter kembali ke variabel products.
//   (Inilah alasan products dibuat dengan let, bukan const.)
// - Gambar ulang tabel, lalu showToast("Product deleted").
function deleteProduct(productId) {
  // Tulis kode kamu di sini
  products = products.filter((p) => p.id !== productId);
  // renderProducts(products);
  applyFilters();
  updateStats();
  // applyFilters() dipakai (bukan renderProducts) agar filter/pencarian
  // yang aktif tetap diterapkan; updateStats() memperbarui kartu statistik.
  showToast(`Product deleted`);
}

// TODO 3.6 ada di bagian EVENT LISTENERS (bawah file).

/* ==========================================================
   8. LEVEL 4 — EDIT PRODUCTS
   Materi: find(), mengubah property object, mengisi form,
           spread operator (opsional)
   ========================================================== */

// ----------------------------------------------------------
// TODO 4.1 — openEditModal(productId)
// ----------------------------------------------------------
// Tujuan:
//   Membuka modal yang SAMA dengan Add, tetapi form sudah terisi
//   data produk yang dipilih.
//
// Langkah-langkah:
//   a. Cari produk berdasarkan productId
//   b. Isi setiap input dengan data produk tersebut
//   c. Simpan productId ke editingProductId
//   d. Ubah judul modal menjadi "Edit Product"
//      dan teks tombol submit menjadi "Update Product"
//   e. Buka modal
//
// CLUE:
// - Mengisi input: nameInput.value = product.name (dan seterusnya)
// - Mengubah teks elemen: modalTitle.textContent = "..."
// - Untuk membuka modal, kamu bisa memanggil function yang sudah ada.
function openEditModal(productId) {
  // Tulis kode kamu di sini
  editingProductId = productId;
  const produk = products.find((p) => p.id === productId);
  modalTitle.textContent = "Edit Product";
  submitProductButton.textContent = "Update Product";
  nameInput.value = produk.name;
  categoryInput.value = produk.category;
  priceInput.value = produk.price;
  stockInput.value = produk.stock;
  // modalTitle.textContent = "Update Element";
  openProductModal(produk);
}

// ----------------------------------------------------------
// TODO 4.2 — updateProduct(productId, productData)
// ----------------------------------------------------------
// Tujuan:
//   Mengubah data produk yang sudah ada di dalam array.
//
// CLUE (pilih SALAH SATU cara):
// - Cara A (mengubah object langsung):
//   Cari produk dengan find(), lalu ubah property-nya satu per satu:
//   product.name = productData.name, dst.
//   Ini berhasil karena find() mengembalikan object ASLI di dalam array,
//   bukan salinannya.
// - Cara B (membuat object baru, untuk latihan spread):
//   Gunakan map(). Jika id cocok, return { ...product, ...productData },
//   selain itu return product apa adanya.
// - Setelah itu gambar ulang tabel dan showToast("Product updated").
function updateProduct(productId, productData) {
  // ==========================================================
  // CARA B (yang dipakai sekarang)
  // Membuat array BARU dengan map().
  // Array lama tidak diubah; array baru menggantikan products.
  // ==========================================================
  products = products.map((p) => {
    if (p.id === productId) {
      // Object baru: salin semua property p (termasuk id),
      // lalu timpa dengan data baru dari form.
      return { ...p, ...productData };
    } else {
      // Produk lain dikembalikan apa adanya.
      return p;
    }
  });

  // renderProducts(products);
  applyFilters();
  updateStats();
  // applyFilters() dipakai (bukan renderProducts) agar filter/pencarian
  // yang aktif tetap diterapkan; updateStats() memperbarui kartu statistik.

  showToast("Product updated");

  // ==========================================================
  // CARA A (alternatif, TIDAK dipakai)
  // Mengubah object produk langsung di dalam array.
  // Array products tetap array yang sama; object di dalamnya berubah.
  //
  // Cara mencoba:
  //   1. Komentari seluruh CARA B di atas.
  //   2. Hapus tanda // di bawah ini.
  // Jangan jalankan dua cara sekaligus.
  // ==========================================================
  // const produk = products.find((p) => p.id === productId);
  // produk.name = productData.name;
  // produk.category = productData.category;
  // produk.price = productData.price;
  // produk.stock = productData.stock;
  //
  // renderProducts(products);
  // showToast("Product updated");
}

// TODO 4.3 ada di dalam handleFormSubmit()  (Level 2).
// TODO 4.4 ada di dalam closeProductModal() (Level 2).
// TODO 4.5 ada di dalam setupActionButtons() (Level 3).

/* ==========================================================
   9. LEVEL 5 — SEARCH AND FILTER
   Materi: filter(), includes(), toLowerCase(), trim(),
           logical operator &&, event "input" dan "change"
   ========================================================== */

// ----------------------------------------------------------
// TODO 5.1 — applyFilters()
// ----------------------------------------------------------
// Tujuan:
//   Menampilkan hanya produk yang cocok dengan kata kunci pencarian
//   DAN kategori yang dipilih.
//
// Langkah-langkah:
//   a. Ambil kata kunci dari searchInput (ubah ke huruf kecil & trim)
//   b. Ambil kategori dari categoryFilter
//   c. Gunakan products.filter(...) untuk menyaring produk:
//      - cocok nama: nama produk (huruf kecil) mengandung kata kunci
//      - cocok kategori: kategori = "all" ATAU sama dengan kategori produk
//      - produk lolos jika KEDUANYA cocok
//   d. Tampilkan hasilnya dengan renderProducts(hasilFilter)
//   e. Panggil updateResultInfo(jumlah hasil)
//
// CLUE:
// - "Wireless Mouse".toLowerCase().includes("mouse") -> true
// - "abc".includes("") -> true  (kata kunci kosong cocok dengan semua)
// - Gabungkan dua kondisi dengan &&
// - Jumlah item array: array.length
//
// PENTING setelah TODO 5.1 selesai:
//   Di addProduct, deleteProduct, dan updateProduct, ganti
//   renderProducts(products) menjadi applyFilters().
//   Pikirkan kenapa! (Petunjuk: apa yang terjadi pada hasil
//   pencarian kalau kamu menghapus produk saat sedang mencari?)
function applyFilters() {
  // Tulis kode kamu di sini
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

// ----------------------------------------------------------
// TODO 5.2 — updateResultInfo(count)
// ----------------------------------------------------------
// Tujuan:
//   - Menampilkan teks jumlah produk, misalnya "Showing 5 of 8 products"
//   - Menampilkan empty state jika count === 0
//
// CLUE:
// - Ubah teks: productCount.textContent = `...`
// - Tampilkan/sembunyikan: emptyState.hidden = true / false
// - Bonus: emptyState.hidden bisa diisi langsung dengan hasil
//   perbandingan. Coba pikirkan nilai dari (count !== 0).
function updateResultInfo(count) {
  // Tulis kode kamu di sini
  productCount.textContent = `Showing ${count} of ${products.length} products`;
  // emptyState.hidden = count !== 0 ? true : false;
  emptyState.hidden = count !== 0; // versi ringkas
}

// TODO 5.3 ada di bagian EVENT LISTENERS (bawah file).

/* ==========================================================
   10. LEVEL 6 — DASHBOARD STATISTICS
   Materi: reduce() (materi baru), filter(), length,
           textContent
   ========================================================== */

// ----------------------------------------------------------
// TODO 6.1 — calculateTotalStock()
// ----------------------------------------------------------
// Tujuan: RETURN jumlah seluruh stok dari semua produk.
//
// CLUE:
// - Gunakan products.reduce(function (total, product) { ... }, 0)
// - Di setiap putaran, return total + stok produk saat ini.
// - Angka 0 di akhir adalah nilai awal total.
// - Pelajari dulu reduce() di README sebelum mengerjakan ini.
function calculateTotalStock() {
  // Tulis kode kamu di sini
  const totalStok = products.reduce((total, item) => {
    return total + item.stock;
  }, 0);

  return totalStok;
}

// ----------------------------------------------------------
// TODO 6.2 — calculateInventoryValue()
// ----------------------------------------------------------
// Tujuan: RETURN total nilai inventaris (harga x stok, dijumlahkan).
//
// CLUE:
// - Mirip TODO 6.1, tetapi yang ditambahkan adalah price * stock.
function calculateInventoryValue() {
  // Tulis kode kamu di sini
  const totalInventoryValue = products.reduce((total, item) => {
    return total + item.price * item.stock;
    // return (total += item.price * item.stock); // Sama saja hasilnya dengn di atas
  }, 0);

  return totalInventoryValue;
}

// ----------------------------------------------------------
// TODO 6.3 — countLowStock()
// ----------------------------------------------------------
// Tujuan:
//   RETURN jumlah produk dengan stok <= LOW_STOCK_LIMIT
//   (termasuk yang stoknya 0).
//
// CLUE:
// - filter() menghasilkan array. Berapa jumlah isinya? Gunakan .length
function countLowStock() {
  // Tulis kode kamu di sini
  const lowStockItem = products.filter(
    (item) => item.stock <= LOW_STOCK_LIMIT || item.stock === 0,
  );

  return lowStockItem.length;
}

// ----------------------------------------------------------
// TODO 6.4 — updateStats()
// ----------------------------------------------------------
// Tujuan: menampilkan semua statistik ke statistics cards.
//
// CLUE:
// - Total produk = products.length
// - Gunakan textContent untuk mengisi:
//   totalProductsElement, totalStockElement,
//   lowStockCountElement, inventoryValueElement
// - Nilai inventaris tampilkan dengan formatCurrency(...)
// - updateStats() harus dipanggil SETIAP KALI data berubah:
//   saat program mulai, setelah add, delete, dan update.
function updateStats() {
  // Tulis kode kamu di sini
  totalProductsElement.textContent = products.length;
  totalStockElement.textContent = calculateTotalStock();
  lowStockCountElement.textContent = countLowStock();
  inventoryValueElement.textContent = formatCurrency(calculateInventoryValue());
}

/* ==========================================================
   11. LEVEL 7 — LOCALSTORAGE
   Materi: localStorage, JSON.stringify(), JSON.parse()
   ========================================================== */

// ----------------------------------------------------------
// TODO 7.1 — saveProducts()
// ----------------------------------------------------------
// Tujuan: menyimpan array products ke localStorage.
//
// CLUE:
// - localStorage hanya bisa menyimpan STRING.
// - Ubah array menjadi string: JSON.stringify(products)
// - Simpan: localStorage.setItem(STORAGE_KEY, stringTadi)
// - Panggil saveProducts() setiap kali data berubah
//   (add, delete, update).
function saveProducts() {
  // Tulis kode kamu di sini
}

// ----------------------------------------------------------
// TODO 7.2 — loadProducts()
// ----------------------------------------------------------
// Tujuan:
//   Mengambil data dari localStorage saat halaman dibuka.
//   Jika ada data tersimpan, gunakan data itu.
//   Jika belum ada, tetap gunakan dummy data.
//
// CLUE:
// - Ambil: localStorage.getItem(STORAGE_KEY)
// - Jika belum pernah disimpan, hasilnya null.
// - Jika tidak null, ubah string kembali menjadi array:
//   JSON.parse(...) lalu simpan ke variabel products.
function loadProducts() {
  // Tulis kode kamu di sini
}

/* ==========================================================
12. EVENT LISTENERS
Menghubungkan aksi pengguna (klik, ketik, submit)
dengan function yang sudah kamu buat.
   ========================================================== */

// TODO 2.3 — Tombol buka & tutup modal
// CLUE:
// - addProductButton saat "click"  -> jalankan openProductModal
// - closeModalButton saat "click"  -> jalankan closeProductModal
// - cancelModalButton saat "click" -> jalankan closeProductModal
// - Tulis nama function TANPA tanda kurung ():
//   elemen.addEventListener("click", namaFunction)
//   Kenapa tanpa ()? Baca README bagian addEventListener.
addProductButton.addEventListener("click", openProductModal);
closeModalButton.addEventListener("click", closeProductModal);
cancelModalButton.addEventListener("click", closeProductModal);

// TODO 2.8 — Submit form
// CLUE:
// - productForm saat "submit" -> jalankan handleFormSubmit
// - Gunakan event "submit" pada FORM, bukan "click" pada tombol.
productForm.addEventListener("submit", handleFormSubmit);

// TODO 3.6 — Tombol pada confirmation dialog
// CLUE:
// - cancelDeleteButton saat "click" -> closeDeleteConfirm
// - confirmDeleteButton saat "click" -> jalankan function yang:
//     1. memanggil deleteProduct(productIdToDelete)
//     2. menutup dialog konfirmasi
//   Gunakan function tanpa nama: function () { ... }
cancelDeleteButton.addEventListener("click", closeDeleteConfirm);
confirmDeleteButton.addEventListener("click", function () {
  deleteProduct(productIdToDelete);
  // confirmModal.classList.remove("is-open");
  closeDeleteConfirm();
});

// TODO 5.3 — Search & filter
// CLUE:
// - searchInput saat "input"     -> applyFilters
// - categoryFilter saat "change" -> applyFilters
// - Event "input" berjalan SETIAP kali pengguna mengetik satu huruf.

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);

// BONUS (opsional, setelah Level 4):
// - Tutup modal ketika area gelap di luar modal diklik.
//   Petunjuk: cek apakah event.target === productModal
// - Tutup modal ketika tombol Escape ditekan.
//   Petunjuk: document.addEventListener("keydown", ...) dan event.key

/* ==========================================================
   13. PROGRAM START
   Kode di bagian ini langsung dijalankan saat halaman dibuka.
   ========================================================== */

// TODO 7.3 (Level 7): panggil loadProducts() PALING PERTAMA,
//                     sebelum data ditampilkan. Kenapa h

// TODO 1.3 (Level 1): panggil renderProducts() dengan array products.
//                     Tanpa pemanggilan ini, function di atas
//                     tidak akan pernah dijalankan!
// renderProducts(products);

// TODO 5.4 (Level 5): ganti pemanggilan TODO 1.3 menjadi applyFilters()
//                     supaya teks jumlah produk ikut terisi.
applyFilters(); // pake ini biar teks jumlah ikut terisi kata AI

// TODO 6.5 (Level 6): panggil updateStats().
updateStats();
