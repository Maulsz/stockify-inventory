# Stockify — Inventory Management System

> Dashboard sederhana untuk mengelola inventaris barang, dibangun dengan HTML, CSS, dan Vanilla JavaScript.
> Project ini adalah bagian dari portfolio sekaligus **modul belajar JavaScript pribadi**.
>
> **Live demo:** https://maulsz.github.io/stockify-inventory

---

## Daftar Isi

- [Cara membaca README ini](#cara-membaca-readme-ini)
- [Screenshot](#screenshot)
- [A. Project Overview](#a-project-overview)
- [B. How to Run](#b-how-to-run)
- [C. Project Structure](#c-project-structure)
- [D. JavaScript Learning Materials](#d-javascript-learning-materials)
- [E. Understanding the Application Flow](#e-understanding-the-application-flow)
- [F. TODO Learning Guide](#f-todo-learning-guide)
- [G. Documentation Maintenance](#g-documentation-maintenance)
- [H. Implementation Notes](#h-implementation-notes)

---

## Cara membaca README ini

| Kebutuhan | Bagian |
|---|---|
| Belajar konsep JavaScript dari dasar | **D. JavaScript Learning Materials** |
| Memahami alur aplikasi dan urutan function | **E. Understanding the Application Flow** |
| Melihat target, materi, dan hasil tiap level | **F. TODO Learning Guide** |
| Membaca kode asli + penjelasan langkah demi langkah | **H. Implementation Notes** |

---

## Screenshot

![Dashboard Stockify](assets/screenshot-dashboard.png)

**Modal Add Product**

![Modal Add Product](assets/screenshot-add-product.png)

**Pencarian & filter**

![Pencarian produk](assets/screenshot-search.png)

---

## A. Project Overview

**Stockify** adalah aplikasi web untuk mencatat barang di gudang atau toko: nama barang, kategori, harga, dan jumlah stok. Dari dashboard, pengguna bisa langsung melihat produk mana yang stoknya hampir habis.

**Tujuan project**

1. Menjadi project portfolio dengan tampilan profesional dan fitur yang benar-benar berfungsi.
2. Menjadi media latihan JavaScript: menggabungkan function, conditional, array, object, dan DOM dalam satu aplikasi nyata.

**Teknologi**

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur halaman (semantic HTML) |
| CSS3 | Tampilan, layout (Grid & Flexbox), responsive |
| Vanilla JavaScript | Logika aplikasi, tanpa framework atau library |
| localStorage | Penyimpanan data di browser (Level 7) |

**Fitur yang direncanakan**

| No | Fitur | Status |
|---|---|---|
| 1 | Dashboard overview | ✅ UI selesai |
| 2 | Product list | ✅ Selesai (Level 1) |
| 3 | Add new product | ✅ Selesai (Level 2) |
| 4 | Delete product | ✅ Selesai |
| 5 | Edit product | ✅ Selesai |
| 6 | Search products | ✅ Selesai (Level 5) |
| 7 | Filter by category | ✅ Selesai (Level 5) |
| 8 | Total products statistics | ✅ Selesai (Level 6) |
| 9 | Total stock statistics | ✅ Selesai (Level 6) |
| 10 | Low stock indicator | ✅ Selesai (Level 6) |
| 11 | Data tersimpan setelah refresh | ✅ Selesai (Level 7) |
| 12 | Tutup modal via overlay & tombol Escape | ✅ Selesai (bonus) |

> Status saat ini: **Level 1–7, refactoring, dan bonus tutup modal selesai.** Produk bisa ditambah, dihapus, diedit, dicari, dan difilter; kartu statistik ikut berubah; data tetap tersimpan setelah refresh berkat localStorage.

---

## B. How to Run

### Cara 1: VS Code + Live Server (disarankan)

1. Buka folder `stockify` di VS Code (**File → Open Folder**).
2. Install extension **Live Server** (buat oleh Ritwick Dey) dari tab Extensions (`Ctrl + Shift + X`).
3. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
4. Browser akan terbuka di alamat seperti `http://127.0.0.1:5500`.
5. Setiap kali file disimpan (`Ctrl + S`), halaman akan reload otomatis.

### Cara 2: Buka langsung

Klik dua kali `index.html` untuk membukanya di browser. Cara ini cukup untuk semua level, tetapi Live Server tetap lebih nyaman karena halaman reload otomatis.

### Membuka Console (wajib selama belajar)

Tekan **F12** (atau `Ctrl + Shift + I`), lalu buka tab **Console**. Di sini kamu akan melihat:

- Pesan error berwarna merah, lengkap dengan nama file dan nomor barisnya.
- Hasil `console.log()` yang kamu tulis.

> **Kebiasaan yang baik:** setiap selesai menulis beberapa baris kode, simpan, lalu cek Console.

### ⚠️ Jangan jalankan `script.js` dengan Node.js

Jangan memakai tombol ▶ **Run Code** di VS Code atau perintah `node js/script.js`. Hasilnya pasti error:

```
ReferenceError: document is not defined
```

**Kenapa?** `document` (beserta `querySelector`, `addEventListener`, `localStorage`, dan sebagainya) adalah object yang **disediakan oleh browser**. Node.js menjalankan JavaScript tanpa browser dan tanpa halaman HTML, jadi `document` memang tidak ada. Error-nya muncul di baris `querySelector` pertama karena itu baris pertama yang memakai `document`. Setelah error, program berhenti, sehingga kode di bawahnya tidak dijalankan.

**Solusi:** selalu jalankan lewat browser (Live Server), lalu lihat hasilnya di Console browser.

### Mengembalikan data dummy setelah dihapus

Kalau semua produk dihapus, data kosong itu **memang tersimpan** dan tetap kosong setelah refresh. Ini perilaku yang benar: array kosong `[]` adalah data yang valid, bukan "belum ada data".

Untuk mengembalikan 8 produk dummy:

**Cara 1 (DevTools):**
1. Tekan **F12** → tab **Application**.
2. Buka **Local Storage** → pilih origin project (misalnya `http://127.0.0.1:5500`).
3. Hapus key `stockify-products`.
4. Refresh halaman.

**Cara 2 (Console):**
```javascript
localStorage.removeItem("stockify-products");
location.reload();
```

Setelah key dihapus, `loadProducts()` mendapat `null`, sehingga `products` tetap berisi dummy. `refreshUI()` kemudian menyimpan dummy itu kembali ke localStorage.

> **Penting:** array kosong `[]` **bukan** `null`. Selama key `stockify-products` masih ada (walaupun isinya `[]`), dummy tidak akan dipakai.

---

## C. Project Structure

```
stockify/
├── index.html        → Struktur halaman: sidebar, cards, tabel, modal, dialog
├── css/
│   └── style.css     → Seluruh tampilan & responsive layout
├── js/
│   └── script.js     → Kerangka JavaScript: data, selector, TODO & clue
├── assets/
│   └── logo.svg      → Logo Stockify (sidebar & ikon tab browser)
├── README.md         → Dokumentasi + modul belajar (file ini)
└── AGENTS.md         → Panduan untuk AI assistant (konsep, aturan, & progres)
```

### `AGENTS.md`

Panduan untuk AI assistant yang membantu project ini. Isinya: konsep project, pembagian peran (AI sebagai mentor dan tidak mengerjakan logika JavaScript), aturan bahasa, konvensi kode, dan **status progres terkini**. Dengan file ini, AI atau model mana pun bisa langsung melanjutkan dari titik terakhir.

### `index.html`

Berisi seluruh komponen UI. Elemen yang akan diakses JavaScript punya `id` yang jelas:

| Elemen | ID | Dipakai di |
|---|---|---|
| Isi tabel | `#product-table-body` | Level 1 |
| Teks jumlah produk | `#product-count` | Level 5 |
| Empty state | `#empty-state` | Level 5 |
| Card statistik | `#total-products`, `#total-stock`, `#low-stock-count`, `#inventory-value` | Level 6 |
| Search & filter | `#search-input`, `#category-filter` | Level 5 |
| Tombol Add Product | `#add-product-btn` | Level 2 |
| Modal form | `#product-modal`, `#modal-title`, `#close-modal-btn`, `#cancel-modal-btn` | Level 2 & 4 |
| Form & input | `#product-form`, `#product-name`, `#product-category`, `#product-price`, `#product-stock`, `#form-error`, `#submit-product-btn` | Level 2 & 4 |
| Dialog hapus | `#confirm-modal`, `#confirm-message`, `#cancel-delete-btn`, `#confirm-delete-btn` | Level 3 |
| Notifikasi | `#toast` | Helper |

Di atas `<tbody>` ada **komentar berisi contoh struktur satu baris tabel**. Struktur itulah yang harus dihasilkan JavaScript di Level 1.

### `css/style.css`

Dibagi menjadi 16 bagian bernomor (lihat daftar isi di baris paling atas file). Hal penting untuk JavaScript:

- Modal tampil jika punya class **`is-open`**.
- Toast tampil jika punya class **`is-visible`**.
- Badge punya tiga warna: **`badge-success`**, **`badge-warning`**, **`badge-danger`**.
- Atribut `hidden` selalu menyembunyikan elemen.

Jadi **JavaScript tidak perlu mengubah style secara langsung**. Cukup menambah atau menghapus class. Ini adalah pemisahan tugas yang baik: CSS mengatur tampilan, JavaScript mengatur kapan tampilan itu berubah.

### `js/script.js`

Sudah berisi implementasi lengkap:

1. **Dummy data** `products` (8 produk) dan konstanta `LOW_STOCK_LIMIT`, `STORAGE_KEY`.
2. **State**: `productIdToDelete`, `editingProductId`.
3. **DOM selectors**: semua elemen sudah diambil dengan `querySelector`.
4. **Helper siap pakai**: `formatCurrency()` dan `showToast()` (penjelasannya ada di [D.31](#31-helper-siap-pakai)).
5. **Function untuk Level 1–7** dengan komentar singkat. Penjelasan alur lengkap ada di [E. Peta kode](#peta-kode-scriptjs-setelah-rapi); riwayat kode asli tiap TODO ada di bagian H.

### `assets/`

Tempat file gambar atau ikon. Saat ini berisi `logo.svg` (dipakai di sidebar dan favicon) serta tiga screenshot untuk README: `screenshot-dashboard.png`, `screenshot-add-product.png`, dan `screenshot-search.png`.

---

## D. JavaScript Learning Materials

Semua materi di bawah ini akan dipakai di Stockify. Contoh kode **sengaja dibuat dengan data lain** (siswa, buah, dan sebagainya) supaya kamu tetap harus berpikir sendiri saat mengerjakan TODO.

**Daftar materi**

1. [Variables (let dan const)](#1-variables-let-dan-const)
2. [Functions](#2-functions)
3. [Parameters dan Arguments](#3-parameters-dan-arguments)
4. [Return](#4-return)
5. [Conditional Statements](#5-conditional-statements)
6. [Arrays](#6-arrays)
7. [Objects](#7-objects)
8. [Array of Objects](#8-array-of-objects)
9. [forEach()](#9-foreach)
10. [map()](#10-map)
11. [filter()](#11-filter)
12. [find()](#12-find)
13. [push()](#13-push)
14. [Spread Operator](#14-spread-operator)
15. [DOM Manipulation](#15-dom-manipulation)
16. [querySelector()](#16-queryselector)
17. [querySelectorAll()](#17-queryselectorall)
18. [textContent dan innerHTML](#18-textcontent-dan-innerhtml)
19. [addEventListener()](#19-addeventlistener)
20. [Event Handling](#20-event-handling)
21. [Form Input dan value](#21-form-input-dan-value)
22. [Template Literals](#22-template-literals)
23. [includes() dan String Methods](#23-includes-dan-string-methods)
24. [Object Modification](#24-object-modification)
25. [reduce()](#25-reduce)
26. [localStorage](#26-localstorage)
27. [JSON.stringify()](#27-jsonstringify)
28. [JSON.parse()](#28-jsonparse)
29. [classList](#29-classlist)
30. [Data Attribute dan dataset](#30-data-attribute-dan-dataset)
31. [Helper Siap Pakai](#31-helper-siap-pakai)
32. [Method Array: Mengubah vs Membuat Baru](#32-method-array-mengubah-vs-membuat-baru)

---

### 1. Variables (let dan const)

**Pengertian**
Variabel adalah "wadah" bernama untuk menyimpan nilai. JavaScript modern memakai `let` dan `const`.

**Fungsi dan kegunaan**
- `const` untuk nilai yang **tidak akan di-assign ulang**.
- `let` untuk nilai yang **akan diganti** nanti.

**Syntax**
```javascript
const namaVariabel = nilai;
let namaVariabel = nilai;
```

**Contoh**
```javascript
const schoolName = "SMK Nusantara";
let studentCount = 30;

studentCount = 31;        // boleh, karena let
// schoolName = "SMK Lain"; // ERROR: Assignment to constant variable
```

**Penjelasan baris demi baris**
1. `const schoolName` menyimpan string yang tidak akan berubah.
2. `let studentCount` menyimpan angka yang bisa berubah.
3. `studentCount = 31` mengganti nilainya. Ini boleh karena variabelnya dibuat dengan `let`.
4. Jika baris terakhir dijalankan, akan muncul error karena `const` tidak boleh di-assign ulang.

**Penerapan di Stockify**
```javascript
const LOW_STOCK_LIMIT = 10;   // tidak pernah berubah
let products = [ ... ];       // akan DIGANTI di Level 3 (filter) dan Level 7 (localStorage)
let editingProductId = null;  // berubah-ubah sesuai produk yang diedit
```
Semua selector DOM memakai `const` karena elemennya tetap sama selama aplikasi berjalan.

> **Catatan penting:** `const` pada array **tidak** berarti isinya tidak bisa diubah. `const arr = []; arr.push(1);` itu boleh. Yang dilarang hanya `arr = [...]` (mengganti array dengan array baru). Karena di Level 3 kita akan menulis `products = products.filter(...)`, `products` harus dibuat dengan `let`.

#### State: variabel untuk mengingat kondisi aplikasi

Tidak semua variabel menyimpan data produk. Sebagian menyimpan **kondisi aplikasi saat ini**.

| Variabel | Isinya | Arti `null` |
|---|---|---|
| `productIdToDelete` | id produk yang sedang dipilih untuk dihapus | tidak ada produk yang dipilih |
| `editingProductId` | id produk yang sedang diedit | form sedang mode "Add" |

**Kenapa perlu?** Karena satu aksi bisa terbagi menjadi **dua klik**:

```
klik Delete di baris tabel  →  dialog muncul  →  klik Delete di dialog
        klik 1                                      klik 2
```

Tombol di dialog **tidak tahu** baris mana yang tadi diklik. Jadi ID-nya harus "diingat" di antara dua klik itu. Variabel state adalah tempat mengingatnya.

**Kenapa harus dikembalikan ke `null` saat dialog ditutup?**

Karena state hanya berlaku **selama dialog terbuka**. Setelah dialog ditutup (baik sudah dihapus maupun dibatalkan), tidak ada lagi produk yang "sedang dipilih".

- `null` dipakai sebagai penanda "kosong", bukan `0`, karena `0` bisa saja menjadi id yang sah.
- Kalau state dibiarkan berisi ID lama, kode yang mengecek `if (productIdToDelete !== null)` akan mengira masih ada pilihan aktif, sehingga bisa menghapus produk yang **salah**.
- Analoginya seperti catatan di papan tulis: "produk yang akan dihapus: 3". Setelah dialog ditutup, catatan itu harus dihapus. Kalau dibiarkan, orang berikutnya bisa mengira produk 3 masih dipilih.

Pola yang sama dipakai `editingProductId`: `null` berarti mode Add, dan dikembalikan ke `null` saat modal ditutup (TODO 4.4).

**Contoh: satu form untuk dua tugas**

Bayangkan form siswa yang dipakai untuk **menambah** siswa baru dan **mengedit** siswa lama. Formnya sama, tapi tombol Save harus tahu tugas mana yang sedang dikerjakan.

```javascript
let editingStudentId = null;   // null = tidak ada yang diedit

function openEditStudent(studentId) {
  editingStudentId = studentId;   // tulis "yang diedit: 2" di papan tulis
  // ...isi form dengan data siswa...
}

function handleStudentSubmit() {
  if (editingStudentId === null) {
    addStudent(data);                          // mode ADD
  } else {
    updateStudent(editingStudentId, data);     // mode EDIT
  }
}
```

**Intinya:**

| Saat membuka form | Nilai state | Arti bagi tombol Save |
|---|---|---|
| lewat tombol **Add Product** | `null` | tidak ada yang diedit → tambah produk baru |
| lewat tombol **Edit** di baris | id produk | ada yang diedit → perbarui produk itu |

Kalau `openEditModal` **tidak menulis** `editingProductId`, nilainya tetap `null`. Tombol Save lalu mengira sedang mode Add, sehingga produk yang diedit malah **ditambahkan sebagai produk baru** (data jadi dobel).

Selain state, tampilan juga perlu berubah supaya user tahu sedang di mode apa: judul modal menjadi "Edit Product" dan tombol menjadi "Update Product".

**Kesalahan umum**
- Memakai `var`. Gunakan `let`/`const` saja.
- Membuat variabel dengan `const`, lalu mencoba meng-assign ulang.
- Lupa `let`/`const` saat pertama kali membuat variabel.
- Nama variabel tidak jelas seperti `x`, `data2`, `a`.

---

### 2. Functions

**Pengertian**
Function adalah kumpulan kode yang diberi nama dan bisa dijalankan kapan saja dengan memanggil namanya.

**Fungsi dan kegunaan**
- Menghindari penulisan kode yang sama berulang-ulang.
- Memecah program besar menjadi bagian kecil yang punya tugas jelas.
- Membuat kode mudah dibaca: nama function menjelaskan apa yang dilakukannya.

**Syntax**
```javascript
// Membuat (mendeklarasikan) function
function namaFunction() {
  // kode
}

// Memanggil function
namaFunction();
```

**Contoh**
```javascript
function greetUser() {
  console.log("Welcome to the app!");
}

greetUser();
greetUser();
```

**Penjelasan baris demi baris**
1. `function greetUser()` membuat function bernama `greetUser`. Kode di dalamnya **belum dijalankan**.
2. `console.log(...)` adalah isi function.
3. `greetUser();` memanggil function, sehingga kodenya dijalankan dan menampilkan teks.
4. Dipanggil dua kali, maka teks muncul dua kali.

**Penerapan di Stockify**
Setiap fitur dipecah menjadi function dengan satu tugas: `renderProducts()` menampilkan tabel, `addProduct()` menambah data, `deleteProduct()` menghapus data, dan seterusnya.

**Kesalahan umum**
- **Membuat function tapi lupa memanggilnya.** Ini sebabnya ada TODO 1.3 di bagian PROGRAM START.
- Lupa tanda kurung saat memanggil: `greetUser` (tidak menjalankan apa-apa) dan `greetUser()` (menjalankan) itu berbeda.
- Satu function mengerjakan terlalu banyak hal.

---

### 3. Parameters dan Arguments

**Pengertian**
- **Parameter**: nama variabel di dalam tanda kurung saat function **dibuat**.
- **Argument**: nilai sebenarnya yang dikirim saat function **dipanggil**.

**Fungsi dan kegunaan**
Membuat satu function bisa bekerja dengan data yang berbeda-beda.

**Syntax**
```javascript
function namaFunction(parameter1, parameter2) { ... }

namaFunction(argument1, argument2);
```

**Contoh**
```javascript
function greetStudent(name, className) {
  console.log("Hello " + name + " from " + className);
}

greetStudent("Budi", "XI RPL 1");
greetStudent("Sari", "XI RPL 2");
```

**Penjelasan baris demi baris**
1. `name` dan `className` adalah parameter, seperti variabel kosong yang menunggu diisi.
2. Pemanggilan pertama: `name` = "Budi", `className` = "XI RPL 1".
3. Pemanggilan kedua: function yang sama, nilai berbeda.

**Penerapan di Stockify**
```javascript
function renderProducts(productList) { ... }
```
- Level 1: dipanggil dengan semua produk, `renderProducts(products)`.
- Level 5: dipanggil dengan hasil pencarian, `renderProducts(hasilFilter)`.

Satu function, dua kegunaan, karena memakai parameter.

`deleteProduct(productId)` dan `openEditModal(productId)` juga menerima ID sebagai argument, supaya tahu produk **mana** yang diproses.

**Kesalahan umum**
- Urutan argument tertukar. Argument pertama selalu masuk ke parameter pertama.
- Lupa mengirim argument, sehingga parameter bernilai `undefined`.
- Mengira nama parameter harus sama dengan nama variabel yang dikirim. Tidak harus.

---

### 4. Return

**Pengertian**
`return` mengirim nilai **keluar** dari function ke tempat function itu dipanggil, lalu **langsung menghentikan** function.

**Fungsi dan kegunaan**
- Function bisa "menghasilkan" sesuatu (angka, string, object) yang dipakai di tempat lain.
- Menghentikan function lebih awal, misalnya ketika ada error.

**Syntax**
```javascript
function namaFunction() {
  return nilai;
}

const hasil = namaFunction();
```

**Contoh**
```javascript
function calculateArea(width, height) {
  return width * height;
}

const roomArea = calculateArea(4, 5);
console.log(roomArea); // 20
```

**Penjelasan baris demi baris**
1. Function menerima `width` dan `height`.
2. `return width * height` menghitung 4 × 5 = 20, lalu mengirim 20 keluar.
3. Nilai 20 disimpan ke `roomArea`.

**Contoh return untuk menghentikan function**
```javascript
function sendMessage(text) {
  if (text === "") {
    console.log("Message is empty");
    return;            // berhenti di sini
  }
  console.log("Sent: " + text); // tidak dijalankan kalau text kosong
}
```

**Penerapan di Stockify**
- `getStockStatus(stock)` → return object `{ label, className }`.
- `getFormData()` → return object data form.
- `validateProduct(data)` → return pesan error atau `""`.
- `handleFormSubmit()` → memakai `return` untuk berhenti jika ada error.
- `calculateTotalStock()` → return angka.

#### Kapan hasil function perlu disimpan di variabel?

Function di JavaScript bisa dibagi menjadi dua jenis berdasarkan ada tidaknya `return`.

| Jenis | Ciri | Contoh | Cara memakai |
|---|---|---|---|
| **Menghasilkan nilai** | punya `return` | `find()`, `filter()`, `map()`, `getFormData()`, `validateProduct()` | simpan hasilnya: `const data = getFormData();` |
| **Melakukan aksi** | tidak mengembalikan nilai berguna | `renderProducts()`, `showToast()`, `console.log()`, `classList.add()` | panggil saja: `renderProducts(products);` |

**Aturan praktisnya:**
1. Kalau **hasilnya mau dipakai lagi** (dibandingkan, diakses property-nya, dikirim ke function lain) → **simpan ke variabel**.
2. Kalau **hanya dipakai sekali dan langsung** → boleh langsung, misalnya `console.log(getStockStatus(5).label)`.
3. Kalau **function hanya melakukan aksi** → **jangan disimpan**. `const hasil = renderProducts(products);` membuat `hasil` bernilai `undefined`.

**Analogi:** function yang `return` itu seperti mesin ATM — uangnya keluar dan harus kamu ambil (simpan). Function aksi seperti menekan tombol lift — tidak ada yang perlu dibawa pergi.

**Contoh kecil:**
```javascript
const scores = [80, 90, 70];

// filter MENGHASILKAN nilai → simpan
const passed = scores.filter(function (score) {
  return score >= 75;
});
console.log(passed);   // [80, 90]

// menampilkan sesuatu = aksi → cukup dipanggil
console.log("done");
```

**Di dalam callback `find()`: hanya return perbandingan**

Callback `find()` tugasnya **hanya mengembalikan `true` atau `false`**. Jangan melakukan aksi di dalamnya.

```javascript
// ✅ callback hanya membandingkan
const student = students.find(function (item) {
  return item.id === 2;
});

// ❌ callback melakukan aksi, bukan membandingkan
students.find(function (item) {
  item.name = "diubah";   // efek samping, tidak dipakai find untuk memilih item
});
```

`find()` memakai **nilai return** callback untuk memutuskan item mana yang cocok. Aksi seperti mengubah `textContent` atau `classList` ditulis **setelah** `find()` selesai.

**Kesalahan umum**
- **Lupa menulis `return`**, sehingga function menghasilkan `undefined`. Ini sangat sering terjadi.
- Menulis kode setelah `return` lalu bingung kenapa tidak jalan.
- Membedakan `console.log` dan `return`: `console.log` hanya **menampilkan** di Console, sedangkan `return` **mengirim nilai** yang bisa dipakai kode lain.

---

### 5. Conditional Statements

**Pengertian**
Conditional membuat program mengambil keputusan: jalankan kode A **jika** kondisi benar, kode B jika salah.

**Fungsi dan kegunaan**
Menentukan status, memvalidasi input, memilih mode Add atau Edit, dan sebagainya.

**Syntax**
```javascript
if (kondisi1) {
  // jika kondisi1 true
} else if (kondisi2) {
  // jika kondisi1 false DAN kondisi2 true
} else {
  // jika semua kondisi false
}
```

**Operator perbandingan dan logika**

| Operator | Arti | Contoh |
|---|---|---|
| `===` | sama dengan (nilai & tipe) | `stock === 0` |
| `!==` | tidak sama dengan | `id !== 3` |
| `<` `>` `<=` `>=` | perbandingan angka | `stock <= 10` |
| `&&` | DAN (keduanya harus true) | `a && b` |
| `\|\|` | ATAU (salah satu true) | `a \|\| b` |
| `!` | NOT (membalik true/false) | `!name` |

**Contoh**
```javascript
function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 75) {
    return "B";
  } else {
    return "C";
  }
}

console.log(getGrade(95)); // "A"
console.log(getGrade(80)); // "B"
console.log(getGrade(60)); // "C"
```

**Penjelasan baris demi baris**
1. Jika `score >= 90`, return "A" dan function selesai.
2. Jika tidak, cek `score >= 75`.
3. Jika semua gagal, masuk `else`.

> **Urutan pengecekan sangat penting!** Coba tukar urutannya: kalau `score >= 75` dicek lebih dulu, nilai 95 akan mendapat "B" karena 95 juga >= 75. Ingat ini saat mengerjakan **TODO 1.1**.

**Truthy dan falsy**
Nilai-nilai ini dianggap `false` di dalam `if`: `""` (string kosong), `0`, `null`, `undefined`, `NaN`, `false`. Selain itu dianggap `true`.

```javascript
const username = "";
if (!username) {
  console.log("Username is required");
}
```

**Kenapa `if` bisa menerima string, bukan hanya `true/false`?**

`if (...)` sebenarnya tidak mewajibkan boolean. JavaScript otomatis mengubah nilai di dalam tanda kurung menjadi `true` atau `false`. Proses ini disebut **konversi ke boolean**. Nilai yang berubah menjadi `false` disebut **falsy**, sisanya **truthy**.

**Daftar lengkap falsy** (hafalkan yang ini):

| Nilai | Keterangan |
|---|---|
| `false` | memang bernilai salah |
| `0` dan `-0` | angka nol |
| `""` | string kosong (tanpa isi sama sekali) |
| `null` | tidak ada nilai |
| `undefined` | variabel belum diisi |
| `NaN` | *Not a Number* |

**Semua nilai lain truthy**, termasuk beberapa yang sering mengejutkan:

```javascript
if ("")        console.log("A");  // tidak jalan (string kosong)
if ("ada isi") console.log("B");  // jalan
if ("0")       console.log("C");  // jalan! string "0" ada isinya
if (" ")       console.log("D");  // jalan! berisi satu spasi
if (0)         console.log("E");  // tidak jalan (angka nol)
if ([])        console.log("F");  // jalan! array kosong tetap truthy
if ({})        console.log("G");  // jalan! object kosong tetap truthy
```

> Perhatikan bedanya `"0"` (string, **truthy**) dan `0` (number, **falsy**). Ini alasan kenapa `if (!stock)` berbahaya untuk stok: stok `0` dianggap false, padahal 0 adalah stok yang sah.

**Penerapan di Stockify: memakai string sebagai kondisi**

`validateProduct()` hanya punya dua kemungkinan hasil:

| Hasil | Artinya |
|---|---|
| `""` | data valid |
| `"Product name is required."` (atau pesan lain) | ada kesalahan |

Karena itu pengecekannya cukup:

```javascript
const pesanError = validateProduct(data);

if (pesanError) {
  // hanya berjalan kalau ADA pesan error,
  // karena "" dianggap false dan pesan berisi dianggap true
}
```

Bentuk `if (pesanError !== "")` juga benar dan hasilnya sama, hanya lebih panjang. Yang penting konsisten dan bisa dijelaskan alasannya.

**Penerapan di Stockify**
- `getStockStatus()` menentukan In Stock / Low Stock / Out of Stock.
- `validateProduct()` mengecek input kosong atau negatif.
- `handleFormSubmit()` memilih Add atau Edit berdasarkan `editingProductId`.
- `loadProducts()` mengecek apakah ada data di localStorage.

**Kesalahan umum**
- Menulis `=` (assignment) padahal maksudnya `===` (perbandingan).
- Memakai `==` alih-alih `===`. `==` bisa memberi hasil mengejutkan, misalnya `"0" == 0` bernilai true.
- Urutan `else if` yang salah.
- Ingat bahwa `0` itu falsy. `if (!stock)` akan true saat stok 0, padahal 0 adalah stok yang valid.

---

### 6. Arrays

**Pengertian**
Array adalah daftar nilai yang tersusun berurutan dalam satu variabel.

**Fungsi dan kegunaan**
Menyimpan banyak data sejenis, misalnya daftar produk atau daftar nama.

**Syntax**
```javascript
const namaArray = [nilai1, nilai2, nilai3];
namaArray[0];       // akses item pertama
namaArray.length;   // jumlah item
```

**Contoh**
```javascript
const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits[0]);      // "Apple"
console.log(fruits[2]);      // "Mango"
console.log(fruits.length);  // 3
```

**Penjelasan baris demi baris**
1. Array berisi 3 string.
2. Index dimulai dari **0**, jadi `fruits[0]` adalah item pertama.
3. `fruits[2]` adalah item ketiga.
4. `.length` adalah jumlah item, yaitu 3.

**Penerapan di Stockify**
`products` adalah array. `products.length` akan dipakai untuk statistik **Total Products** (Level 6) dan teks "Showing X of Y products" (Level 5).

**Kesalahan umum**
- Mengira index dimulai dari 1.
- Mengakses index yang tidak ada, misalnya `fruits[5]`, hasilnya `undefined`, bukan error.
- Bingung antara `length` (jumlah item) dan index terakhir (`length - 1`).

---

### 7. Objects

**Pengertian**
Object menyimpan data dalam bentuk pasangan **key: value** (property). Cocok untuk menggambarkan satu "benda" dengan banyak informasi.

**Fungsi dan kegunaan**
Mengelompokkan data yang saling berhubungan, misalnya nama, harga, dan stok satu produk.

**Syntax**
```javascript
const namaObject = {
  key1: value1,
  key2: value2,
};

namaObject.key1;      // dot notation
namaObject["key1"];   // bracket notation
```

**Contoh**
```javascript
const student = {
  name: "Budi",
  age: 16,
  major: "RPL",
};

console.log(student.name);   // "Budi"
console.log(student.age);    // 16
console.log(student.phone);  // undefined (property tidak ada)
```

**Penjelasan baris demi baris**
1. Object `student` punya 3 property: `name`, `age`, `major`.
2. `student.name` mengambil nilai property `name`.
3. Mengakses property yang tidak ada menghasilkan `undefined`.

**Penerapan di Stockify**
Setiap produk adalah object:
```javascript
{
  id: 1,
  name: "Mechanical Keyboard",
  category: "Electronics",
  price: 450000,
  stock: 12,
}
```
Function juga me-return object, misalnya `getStockStatus()` yang me-return `{ label: "...", className: "..." }`. Dengan begitu satu function bisa mengembalikan **dua informasi sekaligus**.

**Kesalahan umum**
- Lupa koma di antara property.
- Salah ketik nama property (`product.nmae`), hasilnya `undefined` tanpa error. Sulit dicari!
- Memakai `=` alih-alih `:` di dalam object.

---

### 8. Array of Objects

**Pengertian**
Array yang setiap itemnya adalah object. Ini bentuk data paling umum di aplikasi nyata.

**Fungsi dan kegunaan**
Menyimpan banyak "benda" yang strukturnya sama, misalnya daftar produk, siswa, atau transaksi. Bentuknya mirip tabel database: array = tabel, object = baris, property = kolom.

**Syntax**
```javascript
const items = [
  { key: value, key: value },
  { key: value, key: value },
];

items[0].key;   // property dari item pertama
```

**Contoh**
```javascript
const students = [
  { id: 1, name: "Budi", score: 85 },
  { id: 2, name: "Sari", score: 92 },
  { id: 3, name: "Andi", score: 70 },
];

console.log(students[1]);        // { id: 2, name: "Sari", score: 92 }
console.log(students[1].name);   // "Sari"
console.log(students.length);    // 3
```

**Penjelasan baris demi baris**
1. `students` berisi 3 object.
2. `students[1]` adalah object kedua (index 1).
3. `students[1].name` diproses dua langkah: ambil object index 1, lalu ambil property `name`-nya.

**Penerapan di Stockify**
`products` adalah array of objects. Hampir semua TODO adalah latihan mengolah array ini: menampilkan, menambah, mencari, menghapus, mengubah, menghitung.

> Mengapa setiap produk punya **`id`**? Karena nama produk bisa sama atau berubah, sedangkan `id` selalu unik dan tetap. ID adalah cara paling aman untuk menunjuk **satu** produk tertentu. Konsep ini nanti juga dipakai di MySQL sebagai *primary key*.

**Kesalahan umum**
- `products.name` → `undefined`. Array tidak punya property `name`, yang punya adalah setiap object di dalamnya.
- Struktur object berbeda-beda di dalam satu array, misalnya satu pakai `stock`, yang lain `qty`.

---

### 9. forEach()

**Pengertian**
`forEach()` menjalankan sebuah function **untuk setiap item** di dalam array, satu per satu.

**Fungsi dan kegunaan**
Melakukan sesuatu pada setiap item, seperti menampilkan, mencetak, atau memasang event. `forEach()` **tidak menghasilkan array baru**.

**Syntax**
```javascript
array.forEach(function (item) {
  // kode untuk setiap item
});
```

Function yang dikirim ke `forEach` disebut **callback**, yaitu function yang akan *dipanggil kembali* oleh `forEach` untuk setiap item.

**Contoh**
```javascript
const students = [
  { name: "Budi", score: 85 },
  { name: "Sari", score: 92 },
];

students.forEach(function (student) {
  console.log(student.name + " got " + student.score);
});
// Budi got 85
// Sari got 92
```

**Penjelasan baris demi baris**
1. `forEach` mengambil item pertama, lalu memasukkannya ke parameter `student`.
2. Isi callback dijalankan dan menampilkan "Budi got 85".
3. Lalu item kedua dimasukkan ke `student` dan callback dijalankan lagi.
4. Berhenti setelah semua item selesai.

Nama parameter (`student`) bebas, tetapi sebaiknya bentuk tunggal dari nama array.

**Penerapan di Stockify**
- **TODO 1.2**: `forEach` pada `productList` untuk membuat satu baris `<tr>` per produk.
- **TODO 3.2**: `forEach` pada daftar tombol hasil `querySelectorAll` untuk memasang event listener.

**Kesalahan umum**
- Mencoba `return` hasil dari `forEach`. `forEach` selalu menghasilkan `undefined`.
- Lupa parameter di callback: `forEach(function () { ... })`, lalu bingung item-nya di mana.
- Salah tanda kurung atau kurung kurawal. Polanya `forEach(function (x) { ... });`

---

### 10. map()

**Pengertian**
`map()` membuat **array baru** dengan cara mengubah setiap item dari array lama.

**Fungsi dan kegunaan**
Mengubah bentuk data. Jumlah item array baru **selalu sama** dengan array lama.

**Syntax**
```javascript
const arrayBaru = array.map(function (item) {
  return itemYangSudahDiubah;
});
```

**Contoh**
```javascript
const prices = [10000, 20000, 30000];

const discountedPrices = prices.map(function (price) {
  return price * 0.9;
});

console.log(discountedPrices); // [9000, 18000, 27000]
console.log(prices);           // [10000, 20000, 30000]  (tidak berubah)
```

**Penjelasan baris demi baris**
1. `map` memproses setiap harga.
2. Callback **me-return** harga × 0.9.
3. Semua nilai return dikumpulkan menjadi array baru.
4. Array asli tidak berubah.

**forEach vs map**

| | forEach() | map() |
|---|---|---|
| Tujuan | *Melakukan* sesuatu | *Mengubah* data menjadi array baru |
| Hasil | `undefined` | Array baru |
| Butuh `return` di callback | Tidak | **Ya** |

**Penerapan di Stockify**
Opsional di **TODO 4.2 (Cara B)**: memakai `map()` untuk membuat array produk baru di mana satu produk sudah diperbarui.

**Kesalahan umum**
- Lupa `return` di callback, sehingga array baru berisi `undefined` semua.
- Memakai `map` hanya untuk perulangan tanpa memakai hasilnya. Untuk itu gunakan `forEach`.

---

### 11. filter()

**Pengertian**
`filter()` membuat **array baru** yang hanya berisi item yang **lolos syarat**.

**Fungsi dan kegunaan**
Menyaring data: pencarian, filter kategori, menghapus item, menghitung item dengan kondisi tertentu.

**Syntax**
```javascript
const arrayBaru = array.filter(function (item) {
  return kondisi; // true = disimpan, false = dibuang
});
```

**Contoh**
```javascript
const students = [
  { id: 1, name: "Budi", score: 85 },
  { id: 2, name: "Sari", score: 92 },
  { id: 3, name: "Andi", score: 70 },
];

const passedStudents = students.filter(function (student) {
  return student.score >= 75;
});

console.log(passedStudents.length); // 2 (Budi & Sari)
```

**Penjelasan baris demi baris**
1. Untuk Budi: `85 >= 75` bernilai `true`, jadi disimpan.
2. Untuk Sari: `92 >= 75` bernilai `true`, jadi disimpan.
3. Untuk Andi: `70 >= 75` bernilai `false`, jadi dibuang.
4. Hasilnya array baru berisi 2 object. Array asli tetap 3.

**Menggunakan filter untuk "menghapus"**
JavaScript tidak punya cara sederhana untuk "menghapus item berdasarkan syarat". Triknya, buat array baru yang berisi **semua item kecuali yang ingin dihapus**, lalu ganti array lama dengan array baru.

```javascript
let fruits = ["Apple", "Banana", "Mango"];
fruits = fruits.filter(function (fruit) {
  return fruit !== "Banana";
});
// fruits sekarang: ["Apple", "Mango"]
```

#### Kenapa hasil `filter()` harus di-assign ke variabel?

`filter()` **tidak mengubah array asli**. Ia membuat array **baru** lalu mengembalikannya. Kalau hasilnya tidak disimpan, array baru itu langsung hilang.

```javascript
let fruits = ["Apple", "Banana", "Mango"];

fruits.filter(function (fruit) {
  return fruit !== "Banana";
});

console.log(fruits); // ["Apple", "Banana", "Mango"] ← masih utuh!
```

**Apa yang terjadi baris demi baris:**
1. `fruits.filter(...)` membuat array baru `["Apple", "Mango"]`.
2. Array baru itu **dikembalikan** sebagai nilai.
3. Karena tidak ada yang menampungnya, nilai itu dibuang.
4. Variabel `fruits` **masih menunjuk ke array lama** yang isinya 3 buah.

**Analogi:** `filter` itu seperti **memfotokopi** daftar hadir lalu mencoret satu nama di fotokopi. Daftar asli di meja tetap utuh. Kalau kamu mau memakai hasil coretan itu, fotokopinya harus kamu **simpan** — misalnya dengan mengganti daftar asli di meja dengan fotokopi tersebut.

```javascript
fruits = fruits.filter(...);   // daftar asli diganti dengan fotokopi
```

**Di Stockify (TODO 3.5):**

```javascript
products = products.filter(function (p) {
  return p.id !== productId;
});
```

| Tanpa `products =` | Dengan `products =` |
|---|---|
| array baru berisi 7 produk dibuat lalu dibuang | array baru **menggantikan** isi `products` |
| `products` tetap 8 produk | `products` jadi 7 produk |
| `renderProducts` menggambar 8 produk lagi | tabel menampilkan 7 produk |
| toast bilang "deleted" padahal tidak ada yang terhapus | toast sesuai kenyataan |

Jadi ini **bukan soal clean code**, tapi soal benar atau tidak. Ini juga alasan `products` dibuat dengan `let`: variabelnya perlu **di-assign ulang** ke array baru.

**Beda dengan `push` / `splice`:** method itu **mengubah array asli** secara langsung, jadi tidak perlu di-assign. `filter`, `map`, dan `find` termasuk method yang **tidak mengubah** array asli.

**Penerapan di Stockify**
- **TODO 3.5**: menghapus produk berdasarkan ID.
- **TODO 5.1**: pencarian dan filter kategori.
- **TODO 6.3**: menghitung produk low stock (filter + `.length`).
- **addProduct / deleteProduct / updateProduct**: memanggil `applyFilters()` setelah data berubah, supaya filter yang sedang aktif tidak hilang.

**Kesalahan umum**
- Lupa `return`, sehingga hasilnya array kosong.
- Mengira `filter` mengubah array asli. Hasilnya harus disimpan ke variabel.
- Saat menghapus, menulis syarat yang terbalik (`===` padahal seharusnya `!==`).

#### Menggabungkan dua syarat: pencarian + kategori

Pencarian dan filter kategori punya syarat masing-masing, lalu digabung dengan `&&` (keduanya harus cocok).

| Syarat | Pertanyaan yang dijawab | Contoh |
|---|---|---|
| cocok nama | Apakah nama produk mengandung kata kunci? | `product.name.toLowerCase().includes(keyword)` |
| cocok kategori | Apakah kategori produk boleh ditampilkan? | `kategori === "all" \|\| product.category === kategori` |

Syarat kategori butuh `||` karena ada **dua alasan** sebuah produk boleh lolos:
1. Pengguna memilih `"all"` → semua kategori boleh.
2. Kategori produk **sama dengan** kategori yang dipilih.

> **Hati-hati urutan operator:** `&&` dihitung lebih dulu daripada `||`. Tanpa tanda kurung, `a && b || c` dibaca `(a && b) || c`, sehingga hasilnya bisa salah. Bungkus syarat kategori dengan kurung: `cocokNama && (kategori === "all" || product.category === kategori)`.

**Analogi:** boleh masuk gedung kalau **punya kartu identitas** DAN (**semua pintu** ATAU **pintu yang sesuai kartu**). Tanpa kurung, artinya berubah jadi: (punya kartu DAN semua pintu) ATAU pintu yang sesuai kartu — orang tanpa kartu jadi bisa ikut masuk.

**Contoh dengan data lain (siswa):**

```javascript
const students = [
  { name: "Budi", major: "RPL" },
  { name: "Sari", major: "TKJ" },
  { name: "Andi", major: "RPL" },
];

const selectedMajor = "RPL";

const hasil = students.filter(function (student) {
  return selectedMajor === "all" || student.major === selectedMajor;
});

console.log(hasil); // Budi & Andi
```

**Cara membacanya:**
1. `selectedMajor` diambil **sekali** di luar `filter`, karena nilainya sama untuk semua siswa.
2. Untuk setiap siswa, `selectedMajor === "all"` dicek dulu. Kalau `selectedMajor` berisi `"all"`, hasilnya `true` → semua siswa lolos tanpa perlu mengecek jurusannya.
3. Kalau bukan `"all"`, `||` lanjut mengecek `student.major === selectedMajor`.
4. Hasil `filter` **ditampung** di variabel `hasil`, lalu bisa dipakai (misalnya dicetak atau dirender).

**Di Stockify (TODO 5.1):** hasil filter **bukan** pengganti `products`. `products` adalah data asli dan harus tetap utuh. Hasil filter ditampung di variabel baru (misalnya `hasil`), lalu dikirim ke `renderProducts(hasil)`.

---

### 12. find()

**Pengertian**
`find()` mencari **item pertama** yang lolos syarat, lalu mengembalikan **item itu sendiri** (bukan array).

**Fungsi dan kegunaan**
Mengambil satu data tertentu, biasanya berdasarkan ID.

**Syntax**
```javascript
const item = array.find(function (item) {
  return kondisi;
});
```

**Contoh**
```javascript
const students = [
  { id: 1, name: "Budi" },
  { id: 2, name: "Sari" },
];

const foundStudent = students.find(function (student) {
  return student.id === 2;
});

console.log(foundStudent);       // { id: 2, name: "Sari" }
console.log(foundStudent.name);  // "Sari"

const notFound = students.find(function (student) {
  return student.id === 99;
});
console.log(notFound);           // undefined
```

**Penjelasan baris demi baris**
1. `find` memeriksa item satu per satu.
2. Item pertama: `1 === 2` bernilai false, lanjut.
3. Item kedua: `2 === 2` bernilai true, **berhenti** dan return object Sari.
4. Jika tidak ada yang cocok, hasilnya `undefined`.

**Arrow function (bentuk singkat)**
Kamu mungkin melihat tulisan seperti ini:
```javascript
const foundStudent = students.find(student => student.id === 2);
```
Artinya **sama persis** dengan contoh di atas. `student => student.id === 2` adalah function yang menerima `student` dan me-return hasil perbandingan. Boleh dipakai jika sudah nyaman. Kalau belum, tulis versi lengkap dengan `function`.

**find vs filter**

| | find() | filter() |
|---|---|---|
| Hasil | **Satu item** (object) | **Array** (bisa banyak item) |
| Jika tidak ketemu | `undefined` | `[]` (array kosong) |
| Berhenti saat ketemu | Ya | Tidak, terus sampai akhir |

**Penerapan di Stockify**
- **TODO 3.3**: mencari produk untuk menampilkan namanya di dialog konfirmasi.
- **TODO 4.1**: mencari produk untuk mengisi form edit.
- **TODO 4.2 (Cara A)**: mencari produk untuk diubah property-nya.

#### Kenapa `find()`, bukan `products[dataId]`

Setelah ID didapat dari tombol (`Number(button.dataset.id)`), muncul pertanyaan: kenapa tidak langsung `products[dataId]`?

Karena **`id` dan index itu dua hal berbeda**.

| | `id` | index |
|---|---|---|
| Artinya | identitas produk | posisi di dalam array |
| Dimulai dari | angka apa saja (bisa `Date.now()`) | selalu `0` |
| Berubah saat produk lain dihapus? | tidak | ya, semua di belakangnya bergeser |

**Contoh dengan data Stockify:**

| Produk | `id` | index di array |
|---|---|---|
| Mechanical Keyboard | 1 | 0 |
| Wireless Mouse | 2 | 1 |
| USB-C Hub 7-in-1 | 3 | 2 |
| Ergonomic Office Chair | 4 | 3 |

Kalau `dataId` = `3` (USB-C Hub), maka:

```javascript
products[3];   // ❌ Ergonomic Office Chair (index 3 = produk keempat)
products.find(function (product) {
  return product.id === 3;
});            // ✅ USB-C Hub 7-in-1
```

Lebih parah untuk produk yang dibuat lewat `Date.now()`: ID-nya bisa `1764379200000`, sehingga `products[1764379200000]` pasti `undefined`.

**Kesimpulan:** `products[dataId]` membaca **posisi**, sedangkan yang kita punya adalah **identitas**. `find()` mencocokkan isi property `id`, sehingga selalu mendapat produk yang benar.

**Kesalahan umum**
- Membandingkan number dengan string: `product.id === "2"` bernilai false karena id adalah number 2. Itulah alasan kita memakai `Number(button.dataset.id)` di TODO 3.2.
- Langsung memakai hasil `find` tanpa memastikan hasilnya bukan `undefined`. Kalau produk tidak ditemukan, `find()` menghasilkan `undefined`, dan `undefined.name` menimbulkan error `Cannot read properties of undefined`. Ini jawaban untuk pertanyaan "apa yang terjadi kalau hasil `find()` langsung dipakai untuk `.name`".
- Memakai `filter` lalu mengakses `.name`. Hasil `filter` adalah array, jadi harus `[0].name`.

---

### 13. push()

**Pengertian**
`push()` menambahkan satu atau lebih item ke **akhir** array.

**Fungsi dan kegunaan**
Menambah data baru ke daftar.

**Syntax**
```javascript
array.push(itemBaru);
```

**Contoh**
```javascript
const students = [{ id: 1, name: "Budi" }];

const newStudent = { id: 2, name: "Sari" };
students.push(newStudent);

console.log(students.length); // 2
```

**Penjelasan baris demi baris**
1. Array awal berisi 1 object.
2. Buat object baru di variabel `newStudent`.
3. `push` memasukkannya ke akhir array. **Array asli berubah.**
4. Jumlah item menjadi 2.

**Penerapan di Stockify**
**TODO 2.6**: memasukkan object produk baru ke `products`.

> **Penting:** setelah `push`, **tampilan tidak berubah otomatis!** Array hanya data di memori. Kamu harus memanggil `renderProducts()` lagi supaya tabel menampilkan data terbaru. Ini adalah konsep inti aplikasi Stockify (lihat [bagian E](#e-understanding-the-application-flow)).

**Kesalahan umum**
- `products = products.push(item)` → SALAH. `push` me-return **jumlah item** (angka), bukan array. Cukup tulis `products.push(item)`.
- Lupa memperbarui tampilan setelah push.

#### Membuat ID unik dengan `Date.now()`

Setiap produk butuh `id` yang **unik**. Kalau semua produk baru diberi `id: 9` terus, lama-lama ada banyak produk dengan ID sama, dan `find()` / `filter()` akan mengambil produk yang salah.

`Date.now()` mengembalikan **jumlah milidetik** yang sudah berlalu sejak 1 Januari 1970 sampai saat ini. Karena waktu terus berjalan, hasilnya selalu berbeda setiap kali dipanggil.

```javascript
Date.now();   // contoh: 1764379200000
Date.now();   // beberapa saat kemudian: 1764379203512
```

**Contoh dengan data lain:**
```javascript
const students = [];

function addStudent(name) {
  const student = {
    id: Date.now(),
    name: name,
  };
  students.push(student);
}

addStudent("Budi");
addStudent("Sari");
// id Budi dan Sari berbeda, walaupun namanya bisa sama
```

**Kenapa tidak memakai `products.length + 1`?**
Karena `length` berubah saat produk dihapus. Kalau produk ke-3 dihapus, `length` menjadi 7, lalu produk baru mendapat `id: 8` — padahal `id: 8` mungkin sudah dipakai. Hasilnya **ID dobel**, dan fitur Delete/Edit bisa menghapus atau mengubah produk yang salah.

**Contoh nyata: tabrakan ID setelah menghapus**

Data awal 8 produk dengan `id` 1–8. Lalu:

| Langkah | Isi array | `products.length` | ID produk baru |
|---|---|---|---|
| Awal | 8 produk (id 1–8) | 8 | — |
| Hapus produk `id: 3` | 7 produk | 7 | — |
| Tambah produk baru (`length + 1`) | 8 produk | 8 | **8** ← sudah dipakai! |

Sekarang ada **dua produk ber-`id` 8**: "27-inch LED Monitor" dan produk baru.

Akibatnya saat tombol Delete di produk baru diklik:

```
tombol membawa data-id="8"
        ▼
products.find(product => product.id === 8)
        ▼
find() berhenti di yang PERTAMA ditemukan
        ▼
yang terhapus: "27-inch LED Monitor" ❌
```

Sama untuk Edit: form bisa terisi data produk yang salah. Semua ini terjadi **tanpa pesan error**.

Dengan `Date.now()`, ID berasal dari **waktu**, bukan dari jumlah isi array, sehingga:

- tidak terpengaruh jumlah produk
- tidak terpengaruh produk yang dihapus
- ID lama tidak akan dipakai ulang

| Cara | Sumber angka | Bisa dobel? |
|---|---|---|
| `products.length + 1` | jumlah item saat ini | ✅ Bisa, setelah ada yang dihapus |
| `Date.now()` | waktu sekarang (milidetik) | Praktis tidak (hanya jika dua produk ditambah di milidetik yang sama) |

> **Index array juga bukan ID.** Setelah satu item dihapus, index item di belakangnya bergeser. Identitas produk harus tetap, jadi gunakan `id`, bukan posisi di array.

**Catatan:** `Date.now()` menghasilkan **number**, jadi cocok dengan `id` produk yang juga number. Ini penting nanti saat ID dari `dataset` dibandingkan (lihat [D.30](#30-data-attribute-dan-dataset)).

---

### 14. Spread Operator

**Pengertian**
Spread operator `...` "membongkar" isi array atau object, lalu menyebarkannya ke tempat baru.

**Fungsi dan kegunaan**
- Menyalin array atau object.
- Menggabungkan beberapa array atau object.
- Membuat object baru dengan beberapa property yang diganti.

**Syntax**
```javascript
const arrayBaru = [...arrayLama];
const objectBaru = { ...objectLama };
const objectBaru2 = { ...objectLama, propertyYangDiganti: nilaiBaru };
```

**Contoh**
```javascript
const student = { id: 1, name: "Budi", score: 80 };

const updatedStudent = { ...student, score: 95 };

console.log(updatedStudent); // { id: 1, name: "Budi", score: 95 }
console.log(student);        // { id: 1, name: "Budi", score: 80 }  (tidak berubah)
```

**Penjelasan baris demi baris**
1. `{ ...student }` menyalin semua property: `id: 1, name: "Budi", score: 80`.
2. `score: 95` ditulis **setelahnya**, sehingga menimpa `score` yang lama.
3. Hasilnya object **baru**. Object asli tidak berubah.

> Aturannya: **property yang ditulis belakangan menang.** Jadi `{ ...a, ...b }` berarti property `b` menimpa property `a` jika namanya sama.

**Penerapan di Stockify**
Opsional di **TODO 4.2 (Cara B)**: `{ ...product, ...productData }` membuat object produk baru yang sudah berisi data form terbaru, sementara `id` tetap dipertahankan dari `product`.

**Kesalahan umum**
- Urutan terbalik: `{ score: 95, ...student }` membuat score kembali menjadi 80.
- Mengira `const copy = student` adalah salinan. Itu hanya **referensi ke object yang sama**. Ubah `copy.name`, maka `student.name` juga ikut berubah (lihat [bagian 24](#24-object-modification)).

---

### 15. DOM Manipulation

**Pengertian**
**DOM (Document Object Model)** adalah representasi halaman HTML dalam bentuk object yang bisa dibaca dan diubah JavaScript. Setiap tag HTML menjadi object yang punya property (seperti `textContent`, `value`) dan method (seperti `addEventListener`).

**Fungsi dan kegunaan**
Membuat halaman menjadi dinamis: mengubah teks, menambah atau menghapus elemen, menampilkan modal, merespons klik.

**Alurnya**
```
HTML → dibaca browser → DOM (object) → diubah JavaScript → tampilan berubah
```

**Contoh**
```html
<p id="greeting">Hello</p>
```
```javascript
const greeting = document.querySelector("#greeting");
greeting.textContent = "Hello, Budi!";
greeting.classList.add("highlight");
```

**Penjelasan baris demi baris**
1. Ambil elemen `<p>` dari DOM, lalu simpan ke variabel.
2. Ubah teksnya, maka tampilan di browser langsung berubah.
3. Tambah class CSS ke elemen tersebut.

**Penerapan di Stockify**
Semua elemen penting sudah diambil di **bagian 3 script.js (DOM SELECTORS)**. Tugasmu adalah mengubahnya: mengisi tabel, mengisi statistik, membuka modal, dan menampilkan pesan error.

**Kesalahan umum**
- Menjalankan JavaScript **sebelum** HTML selesai dibaca, sehingga elemen bernilai `null`. Stockify mencegah ini dengan atribut **`defer`** di tag `<script>`.
- Error `Cannot read properties of null` → biasanya selector salah ketik atau id-nya tidak ada.

---

### 16. querySelector()

**Pengertian**
`document.querySelector()` mencari **elemen pertama** yang cocok dengan selector CSS.

**Syntax**
```javascript
document.querySelector("#id");        // berdasarkan id
document.querySelector(".class");     // berdasarkan class
document.querySelector("tag");        // berdasarkan nama tag
```

**Contoh**
```javascript
const title = document.querySelector("#page-title");
const firstButton = document.querySelector(".btn");
```

**Penjelasan baris demi baris**
1. Mencari elemen dengan `id="page-title"`.
2. Mencari elemen **pertama** yang punya class `btn`.
3. Jika tidak ditemukan, hasilnya `null`.

**Penerapan di Stockify**
Semua selector di bagian 3 script.js memakai `querySelector` dengan id:
```javascript
const productTableBody = document.querySelector("#product-table-body");
```

**Kesalahan umum**
- Lupa `#` atau `.`: `querySelector("search-input")` mencari **tag** `<search-input>`, bukan id.
- Mengira `querySelector(".btn-delete")` mengambil semua tombol. Yang diambil hanya yang pertama. Gunakan `querySelectorAll`.

---

### 17. querySelectorAll()

**Pengertian**
`document.querySelectorAll()` mencari **semua elemen** yang cocok, lalu mengembalikan **NodeList** (mirip array).

**Syntax**
```javascript
const elements = document.querySelectorAll(".class");
elements.forEach(function (element) { ... });
```

**Contoh**
```javascript
const allButtons = document.querySelectorAll(".like-btn");

allButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    console.log("Liked!");
  });
});
```

**Penjelasan baris demi baris**
1. Ambil **semua** elemen dengan class `like-btn`.
2. Lakukan perulangan untuk setiap tombol.
3. Pasang event listener ke masing-masing tombol.

**Penerapan di Stockify**
**TODO 3.2**: mengambil semua `.btn-delete` (dan `.btn-edit` di TODO 4.5) yang baru dibuat oleh `renderProducts()`.

**Kesalahan umum**
- Memasang listener langsung ke NodeList: `allButtons.addEventListener(...)` menyebabkan error. Harus lewat `forEach`.
- Memanggil `querySelectorAll` **sebelum** tombol dibuat, sehingga hasilnya kosong. Itulah alasan `setupActionButtons()` dipanggil di akhir `renderProducts()`.

---

### 18. textContent dan innerHTML

**Pengertian**
- `textContent`: membaca atau mengubah **teks biasa** di dalam elemen.
- `innerHTML`: membaca atau mengubah **isi HTML** di dalam elemen. Tag HTML akan dirender.

**Syntax**
```javascript
element.textContent = "teks";
element.innerHTML = "<strong>HTML</strong>";
element.innerHTML += "<p>tambahan</p>";  // menambah, bukan mengganti
element.innerHTML = "";                  // mengosongkan
```

**Contoh**
```javascript
const box = document.querySelector("#box");

box.textContent = "<b>Hello</b>";  // tampil apa adanya: <b>Hello</b>
box.innerHTML = "<b>Hello</b>";    // tampil sebagai teks tebal: Hello
```

**Penjelasan baris demi baris**
1. `textContent` memperlakukan semuanya sebagai teks, sehingga tag ikut tampil.
2. `innerHTML` membaca string sebagai HTML, sehingga tag `<b>` dirender jadi tebal.

**Kapan memakai yang mana?**
- Hanya mengubah teks atau angka → **`textContent`** (lebih aman dan cepat).
- Perlu membuat struktur HTML (seperti baris tabel) → **`innerHTML`**.

**Penerapan di Stockify**
- `innerHTML`: **TODO 1.2** membuat baris tabel.
- `textContent`: **TODO 6.4** mengisi angka statistik, **TODO 2.7** pesan error, **TODO 3.3** pesan konfirmasi.

> **Catatan keamanan:** `innerHTML` dengan input pengguna bisa berbahaya (disebut XSS) jika pengguna mengetik kode HTML atau script. Untuk project belajar ini masih aman karena data hanya tersimpan di browser sendiri. Kita akan membahasnya lagi saat refactoring.

**Kesalahan umum**
- Lupa mengosongkan `innerHTML` sebelum render ulang, sehingga baris menumpuk dan menjadi dobel.
- Memakai `=` padahal maksudnya `+=` di dalam perulangan, sehingga yang tersisa hanya baris terakhir.

---

### 19. addEventListener()

**Pengertian**
`addEventListener()` "mendengarkan" sebuah kejadian (event) pada elemen, lalu menjalankan function saat kejadian itu terjadi.

**Syntax**
```javascript
element.addEventListener("namaEvent", namaFunction);

// atau dengan function tanpa nama (anonymous function)
element.addEventListener("namaEvent", function () {
  // kode
});
```

**Event yang dipakai di Stockify**

| Event | Kapan terjadi | Dipakai pada |
|---|---|---|
| `click` | Elemen diklik | Tombol |
| `submit` | Form dikirim (klik submit / tekan Enter) | Form |
| `input` | Isi input berubah (setiap ketikan) | Search |
| `change` | Pilihan select berubah | Filter kategori |
| `keydown` | Tombol keyboard ditekan | Bonus: Escape |

**Contoh**
```javascript
const button = document.querySelector("#hello-btn");

function sayHello() {
  console.log("Hello!");
}

button.addEventListener("click", sayHello);
```

**Penjelasan baris demi baris**
1. Ambil tombol.
2. Buat function `sayHello`.
3. "Ketika tombol diklik, jalankan `sayHello`."

**Mengapa tanpa tanda kurung `()`?**
```javascript
button.addEventListener("click", sayHello);    // ✅ BENAR: kirim function-nya
button.addEventListener("click", sayHello());  // ❌ SALAH: function dijalankan SEKARANG
```
Dengan `()`, function langsung dijalankan saat halaman dibuka, dan yang dikirim ke listener adalah **hasil return**-nya (`undefined`). Tanpa `()`, kita mengirim function itu sendiri, supaya browser yang memanggilnya **nanti** saat klik terjadi.

**Pisahkan "APA yang dilakukan" dan "KAPAN dilakukan"**

Ini bagian yang sering membingungkan. Ada **dua hal berbeda** yang harus ditulis di **tempat berbeda**:

| | Isinya | Ditulis di |
|---|---|---|
| **Function aksi** | **APA** yang terjadi (misalnya lampu menyala) | Di dalam function, misalnya `turnOnLamp()` |
| **Event listener** | **KAPAN** aksi itu terjadi (misalnya saat saklar ditekan) | Di luar function, di bagian listener, dan dijalankan **sekali** saat halaman dibuka |

Analoginya: function aksi adalah **lampu**, dan event listener adalah **kabel yang menghubungkan saklar ke lampu**. Kabelnya harus dipasang **dari awal**, bukan di dalam lampu.

```javascript
const lamp = document.querySelector("#lamp");
const switchButton = document.querySelector("#switch");

// APA: function aksi. Isinya hanya aksi, tanpa addEventListener.
function turnOnLamp() {
  lamp.classList.add("is-on");
}

// KAPAN: listener dipasang sekali, di luar function.
switchButton.addEventListener("click", turnOnLamp);
```

**❌ Kesalahan yang sering terjadi: memasang listener DI DALAM function aksi**

```javascript
function turnOnLamp() {
  switchButton.addEventListener("click", function () {
    lamp.classList.add("is-on");
  });
}
```

Kode ini tidak menghasilkan error, tetapi **tidak ada yang terjadi** saat saklar diklik. Kenapa?
1. Kode di dalam function baru jalan kalau function-nya **dipanggil**.
2. Listener yang memanggil `turnOnLamp` justru ada **di dalam** `turnOnLamp` sendiri.
3. Akibatnya function tidak pernah dipanggil, dan listener-nya tidak pernah terpasang. Ini seperti kabel saklar yang disimpan di dalam lampu yang belum pernah menyala.

Ini juga **silent bug**: tidak ada error di Console, tetapi fiturnya tidak berfungsi.

**Kenapa harus dipisah?** Karena function aksi akan dipanggil dari **banyak tempat**. Di Stockify, `closeProductModal()` dipanggil oleh tombol ×, tombol Cancel, dan nanti juga setelah form berhasil disimpan (TODO 2.7). Kalau aksinya terpisah dari listener, satu function bisa dipakai di semua tempat itu.

**Kalau perlu mengirim argument?**
Bungkus dengan anonymous function:
```javascript
button.addEventListener("click", function () {
  deleteStudent(5);
});
```

**Penerapan di Stockify**
- **TODO 2.3**: tombol buka dan tutup modal.
- **TODO 2.8**: submit form.
- **TODO 3.2**: tombol Edit dan Delete di setiap baris.
- **TODO 3.6**: tombol di dialog konfirmasi.
- **TODO 5.3**: search dan filter.

#### Kenapa `"submit"` di form, bukan `"click"` di tombol

Form punya **dua cara** untuk dikirim:

1. Klik tombol yang punya `type="submit"`.
2. Tekan **Enter** di dalam kolom input.

Keduanya memicu event yang **sama**, yaitu `submit` pada elemen `<form>`.

| Listener dipasang di | Klik tombol Save | Tekan Enter |
|---|---|---|
| Tombol, event `"click"` | ✅ tertangkap | ❌ halaman reload, data hilang |
| Form, event `"submit"` | ✅ tertangkap | ✅ tertangkap |

**Analogi:** form itu seperti satu pintu keluar. Tombol Save dan tombol Enter adalah dua jalur menuju pintu yang sama. Alarm yang dipasang di **gagang pintu** hanya menyala kalau gagangnya disentuh. Alarm yang dipasang **di pintunya** menyala untuk semua orang yang lewat.

**Contoh kecil:**
```html
<form id="login-form">
  <input id="username">
  <button type="submit">Login</button>
</form>
```
```javascript
// ✅ klik tombol DAN Enter sama-sama tertangkap
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("submitted");
});
```

Kalau memakai `"click"` pada tombol, tombol Enter harus ditangani terpisah dengan `keydown` — dua pekerjaan untuk satu tujuan. Selain itu, `event.preventDefault()` paling masuk akal dipanggil pada event `submit`, karena di situlah browser hendak me-reload halaman.

#### Beda event `"input"` dan `"change"`

Keduanya dipakai pada elemen form, tetapi beda soal **kapan nilai dianggap berubah**.

| | `"input"` | `"change"` |
|---|---|---|
| Kapan menyala | Setiap kali nilai berubah, huruf per huruf | Setelah perubahan "dikonfirmasi" |
| Teks (`<input type="text">`) | Setiap ketikan, paste, hapus | Saat input kehilangan fokus (blur), **jika** nilainya berubah |
| `<select>` | Saat pilihan berubah (browser modern) | Saat pilihan berubah |
| Paling cocok untuk | Pencarian langsung (*live search*) | Filter dropdown, checkbox, radio |

**Kenapa search memakai `"input"`?**
Karena kita ingin tabel langsung menyusut **setiap kali pengguna mengetik satu huruf**. Kalau memakai `"change"`, pencarian baru jalan setelah pengguna klik di luar kotak pencarian — terasa lambat dan tidak wajar.

**Kenapa filter kategori memakai `"change"`?**
Karena `<select>` tidak diketik huruf per huruf; nilainya berubah sekaligus saat sebuah opsi dipilih. `"change"` sudah menangkap momen itu.

**Contoh kecil:**
```html
<input id="name-input" placeholder="Name">
<select id="major-select">
  <option value="all">All Majors</option>
  <option value="RPL">RPL</option>
  <option value="TKJ">TKJ</option>
</select>
```
```javascript
const nameInput = document.querySelector("#name-input");
const majorSelect = document.querySelector("#major-select");

nameInput.addEventListener("input", function () {
  console.log("sedang mengetik:", nameInput.value);
});

majorSelect.addEventListener("change", function () {
  console.log("pilihan berubah:", majorSelect.value);
});
```

Kalau mengetik `"Budi"`:
- `"input"` menyala **4 kali**: `"B"`, `"Bu"`, `"Bud"`, `"Budi"`.
- `"change"` belum menyala sampai kamu klik di luar input (blur).

> **Catatan:** mengubah `.value` lewat JavaScript **tidak** memicu `"input"` maupun `"change"`. Event hanya terjadi karena interaksi pengguna (mengetik, memilih, paste). Ini penting saat mengetes kode.

**Kesalahan umum**
- Menulis `()` setelah nama function.
- Salah ketik nama event: `"onclick"` atau `"Click"`. Yang benar `"click"` (huruf kecil, tanpa "on").
- Memasang listener ke elemen yang `null` karena selector salah.

---

### 20. Event Handling

**Pengertian**
Saat event terjadi, browser otomatis mengirim **object event** ke function listener. Object ini berisi informasi tentang kejadian tersebut.

**Property dan method penting**

| | Kegunaan |
|---|---|
| `event.preventDefault()` | Membatalkan perilaku bawaan browser |
| `event.target` | Elemen yang memicu event (elemen yang benar-benar diklik) |
| `event.currentTarget` | Elemen tempat listener dipasang |
| `event.key` | Tombol keyboard yang ditekan (untuk `keydown`) |

**Contoh**
```javascript
const form = document.querySelector("#login-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Form submitted without reloading!");
});
```

**Penjelasan baris demi baris**
1. Listener menerima parameter `event` (namanya bebas, tetapi umumnya `event` atau `e`).
2. Secara bawaan, submit form akan **me-reload halaman**. `preventDefault()` membatalkannya.
3. Tanpa baris ini, halaman akan reload dan **semua data di array kembali ke dummy data awal**.

**Penerapan di Stockify**
- **TODO 2.7**: `handleFormSubmit(event)` wajib memanggil `event.preventDefault()`.
- **Bonus**: `event.target === productModal` untuk mendeteksi klik di area gelap overlay. `event.key === "Escape"` untuk menutup modal dengan keyboard. Penjelasan lengkapnya ada di [event.target vs event.currentTarget](#eventtarget-vs-eventcurrenttarget).

**Kesalahan umum**
- Lupa `preventDefault()` pada form. Gejalanya: halaman berkedip dan produk baru langsung hilang.
- Lupa menulis parameter `event`, lalu memanggil `event.preventDefault()` sehingga muncul error `event is not defined`.

#### `event.target` vs `event.currentTarget`

**Masalah yang diselesaikan:** ketika listener dipasang di elemen induk (misalnya overlay modal), kita perlu tahu apakah user mengklik induk itu sendiri atau salah satu elemen di dalamnya.

**Analogi kelas:** bayangkan satu kelas dengan satu guru (elemen tempat listener dipasang). Saat ada siswa mengangkat tangan (event), guru itu yang menerima laporan (`currentTarget`), sedangkan siswa yang mengangkat tangan adalah `target`. Gurunya selalu sama; siswanya bisa berbeda.

| | `event.target` | `event.currentTarget` |
|---|---|---|
| Arti | elemen tempat event **berawal** / yang benar-benar diklik | elemen yang **sedang menjalankan listener** |
| Nilainya | berubah tergantung yang diklik | tetap, yaitu elemen tempat `addEventListener` dipasang |
| Contoh di Stockify | `input`, `button`, atau `#product-modal` | selalu `#product-modal` |
| Dipakai untuk | mengetahui objek yang diklik | membandingkan dengan `target` |

**Contoh kecil dengan data lain**

```html
<div id="kartu">
  <button id="beli">Beli</button>
</div>
```

```javascript
const kartu = document.querySelector("#kartu");

kartu.addEventListener("click", function (event) {
  console.log("target:", event.target.id);
  console.log("currentTarget:", event.currentTarget.id);
});
```

Hasil:

| Klik di | `event.target.id` | `event.currentTarget.id` |
|---|---|---|
| Tombol Beli | `beli` | `kartu` |
| Area kosong kartu | `kartu` | `kartu` |

**Kenapa target bisa tombol, padahal listener-nya di kartu?**

Karena **event bubbling**: event dimulai dari elemen yang diklik, lalu naik ke induknya.

```
Klik tombol:
button#beli  →  div#kartu  →  body  →  html  →  document
```

Listener di `div#kartu` tetap menerima event yang naik itu. Saat listener berjalan:
- `target` = `button#beli` (tempat event berawal)
- `currentTarget` = `div#kartu` (tempat listener dipasang)

**Penerapan di Stockify**

```html
<div class="modal-overlay" id="product-modal">  ← listener dipasang di sini
  <div class="modal"> ... isi form ... </div>
</div>
```

- Klik area gelap → `target` = `#product-modal` → `target === currentTarget` → tutup modal.
- Klik input/judul/tombol → `target` = elemen itu, `currentTarget` tetap `#product-modal` → jangan tutup.

**Kesalahan umum**
- Mengira `target` selalu elemen tempat listener dipasang. Yang selalu sama adalah `currentTarget`.
- Memakai `event.target === tombol` untuk tombol yang berisi ikon `<svg>`. Yang terdeteksi bisa `<path>` atau `<svg>`, bukan `<button>`. Solusi: `event.target.closest("button")` atau pasang listener langsung di tombol.

**Cara mengingat**
- `target` = **sasaran klik** (yang kena).
- `currentTarget` = **tempat listener terpasang** (yang jaga).

#### Kenapa pakai `===`? (identitas, bukan "termasuk")

`===` membandingkan **dua nilai itu sama atau tidak**. Untuk elemen HTML, artinya: *apakah keduanya elemen yang sama persis?* Bukan *apakah elemen yang satu berada di dalam yang lain*.

Struktur modal Stockify:

```
div#product-modal            ← currentTarget (tempat listener)
└── div.modal
    ├── div.modal-header
    │   ├── h2#modal-title
    │   └── button#close-modal-btn   ← target kalau klik X
    │       └── svg > path
    └── form
        └── input#product-name       ← target kalau klik input
```

| Klik di | `event.target` | `event.currentTarget` | `target === currentTarget` |
|---|---|---|---|
| Area gelap | `div#product-modal` | `div#product-modal` | `true` → modal ditutup |
| Input nama | `input#product-name` | `div#product-modal` | `false` → tetap terbuka |
| Tombol X | `button#close-modal-btn` (atau `path` di dalamnya) | `div#product-modal` | `false` → cek overlay tidak menutup |

**Tombol X tetap bisa menutup modal walau hasil `===` false**, karena tombol X punya **listener sendiri**:

```javascript
closeModalButton.addEventListener("click", closeProductModal);
```

Jadi ada dua jalur penutupan:
1. Klik area gelap → lewat listener overlay + cek `target === currentTarget`.
2. Klik tombol X → lewat listener tombol X.

Kalau `if` di overlay dihapus, semua klik di dalam modal (termasuk input) akan menutup modal — karena listener overlay tetap menerima event yang naik dari elemen mana pun di dalamnya.

#### 📌 Learning Note: pemahaman user (2026-12-06)

**Pertanyaan:** kenapa `currentTarget` selalu `#product-modal`, walaupun yang diklik input atau judul?

**Jawaban user:** `event.target` fokus ke satu elemen yang benar-benar diklik; `event.currentTarget` mengarah ke tempat listener dipasang. **Benar.** Sedikit koreksi istilah: `target` adalah elemen tempat klik **terjadi**, bukan "tempat kita klik listener". `currentTarget` adalah elemen yang memiliki listener yang sedang berjalan.

#### Apa itu parameter `event`?

Setiap kali sebuah event terjadi, browser membuat **object event**. Object ini berisi informasi tentang kejadian tersebut: elemen apa yang terlibat, tombol apa yang ditekan, dan sebagainya.

`addEventListener` hanya **menyimpan** function. Saat event benar-benar terjadi, browser **memanggil** function itu dan menyodorkan object event sebagai **argumen pertama**:

```javascript
tombol.addEventListener("click", function (event) {
  // event = object yang dibuat browser
  console.log(event.target);
});
```

**Poin penting:**

- Nama `event` **bebas**, bukan keyword. Bisa `e`, `evt`, bahkan `apel`:

```javascript
document.addEventListener("keydown", function (apel) {
  console.log(apel.key);   // tetap berfungsi
});
```

- Yang menentukan isi object adalah **jenis event**-nya, bukan nama parameternya.
- Kalau parameter tidak ditulis, object event tetap dikirim browser, tetapi tidak punya nama untuk diakses:

```javascript
document.addEventListener("keydown", function () {
  // object event tetap ada, tapi tidak bisa diakses
});
```

- Arrow function sama saja: `(event) => { ... }`.

Isi object berbeda tergantung event:

| Event | Properti yang sering dipakai |
|---|---|
| `click` | `target`, `currentTarget` |
| `keydown` | `key`, `ctrlKey`, `shiftKey` |
| `submit` | `target`, `preventDefault()` |

#### Kenapa hampir semua listener punya parameter `event`?

Karena **browser selalu mengirim satu argumen** saat memanggil callback: object event. Parameter `event` adalah cara kita **menerima** kiriman itu.

Secara konsep, yang kita tulis:

```javascript
tombol.addEventListener("click", function (event) {
  console.log(event.target);
});
```

Kurang lebih begini yang dilakukan browser saat tombol diklik:

```javascript
callback(objectEvent);   // browser memanggil function kita + mengirim object event
```

Kalau function kita punya parameter, object itu masuk ke parameter tersebut. Kalau tidak punya parameter, object tetap dikirim — hanya saja tidak ada nama untuk mengaksesnya.

**Buktinya ada di Stockify sendiri.** Dua listener ini **tidak** punya parameter `event`, dan tetap berjalan:

```javascript
closeModalButton.addEventListener("click", closeProductModal);
searchInput.addEventListener("input", applyFilters);
```

`closeProductModal()` dan `applyFilters()` memang tidak butuh info kejadian — mereka cuma perlu dijalankan. Browser tetap mengirim object event, tapi function-nya mengabaikannya.

**Jadi, parameter `event` itu opsional:**

| Kebutuhan | Perlu parameter? |
|---|---|
| Cuma menjalankan function (tutup modal, render ulang) | ❌ tidak perlu |
| Butuh tahu elemen yang diklik (`target`) | ✅ perlu |
| Butuh tahu tombol keyboard (`key`) | ✅ perlu |
| Butuh `preventDefault()` | ✅ perlu |

**Analogi kurir:**

- Browser = kurir yang mengantar paket.
- Object event = paketnya.
- Parameter `event` = nama penerima di depan pintu.

Kalau kamu menulis nama penerima, paket bisa diterima dan dibuka. Kalau tidak, paket tetap datang — cuma tidak ada nama untuk memanggilnya.

> **Penting:** `event` bukan variabel global ajaib yang selalu tersedia. Kalau parameter-nya tidak ditulis tetapi di dalam function kamu memakai `event`, hasilnya `ReferenceError: event is not defined`.

#### Jadi `event` itu parameter, variabel, atau object?

Jawabannya: **parameter yang nilainya object**.

| Istilah | Penjelasan |
|---|---|
| Parameter | Nama yang ditulis di daftar parameter function, misalnya `function (event)` |
| Variabel | Di dalam function, parameter dipakai persis seperti variabel lokal |
| Object | Nilai yang disimpan di parameter itu: object event buatan browser |

Analogi dengan variabel biasa:

```javascript
let skor = 80;
//  skor  = nama variabel
//  80    = nilai (number)
```

```javascript
function (event) {
  // event = nama parameter (di dalam function berlaku seperti variabel)
  // isinya = nilai (object event)
}
```

Jadi `event` **bukan** object itu sendiri. `event` adalah **nama wadahnya**; object-nya ada di dalam wadah itu.

**Object event mewakili apa?** Object ini adalah **laporan tentang kejadian** yang baru terjadi, bukan kejadiannya. Isinya informasi seperti:

| Property | Isi |
|---|---|
| `event.type` | Jenis event: `"click"`, `"keydown"`, `"submit"` |
| `event.target` | Elemen tempat event terjadi |
| `event.currentTarget` | Elemen tempat listener dipasang |
| `event.key` | Nama tombol (khusus keyboard) |
| `event.timeStamp` | Waktu kejadian |

Bisa dibuktikan di Console:

```javascript
document.addEventListener("keydown", function (event) {
  console.log(typeof event);            // "object"
  console.log(event.constructor.name);  // "KeyboardEvent"
  console.log(event.type);              // "keydown"
});
```

Klik menghasilkan `PointerEvent`, submit menghasilkan `SubmitEvent`. Semuanya **object**, hanya jenisnya berbeda sesuai kejadian.

#### Kenapa bisa tanpa parameter, dan kenapa bisa dengan parameter?

**Mekanisme JavaScript:** sebuah function boleh dipanggil dengan **argumen lebih banyak** daripada jumlah parameternya. Kelebihan argumen diabaikan.

```javascript
function sapa(nama) {
  console.log(nama);
}

sapa("Budi", "Siti");   // "Budi" — argumen kedua diabaikan
```

Browser memanggil callback dengan **satu argumen**: object event.

| Callback yang kita tulis | Yang terjadi |
|---|---|
| `function (event) { ... }` | object event masuk ke parameter `event` |
| `function () { ... }` | object event tetap dikirim, tetapi diabaikan karena tidak ada parameter |

Jadi bukan "event-nya hilang". Event-nya tetap dikirim; kita hanya tidak menyediakan nama untuk menerimanya.

> **`event` bukan daftar listener.** Daftar listener disimpan browser di balik layar. Object event adalah **laporan satu kejadian** yang baru saja terjadi.

#### Kapan parameter `event` perlu ditulis, kapan tidak?

| Situasi | Perlu parameter? | Contoh di Stockify |
|---|---|---|
| Function hanya menjalankan aksi tetap | ❌ tidak | `closeProductModal`, `applyFilters` |
| Butuh tahu elemen yang diklik | ✅ perlu | cek `event.target === event.currentTarget` |
| Butuh tombol keyboard | ✅ perlu | `event.key === "Escape"` |
| Butuh membatalkan perilaku browser | ✅ perlu | `event.preventDefault()` di submit form |
| Satu listener dipakai untuk banyak tombol | ✅ perlu | baca `event.target.dataset.id` |

Kalau parameter ditulis tetapi tidak dipakai, kodenya tetap jalan — hanya saja membingungkan pembaca. Lebih baik dihilangkan.

#### Kenapa `keydown`, bukan `keyup` atau `keypress`?

| Event | Kapan berjalan | Untuk Escape |
|---|---|---|
| `keydown` | saat tombol **mulai ditekan** | ✅ paling cepat dan konsisten |
| `keyup` | saat tombol **dilepas** | bisa, tetapi aksi baru terjadi setelah tombol dilepas |
| `keypress` | saat **karakter** dihasilkan | ❌ tidak berjalan untuk Escape, dan sudah deprecated |

Escape bukan karakter yang bisa diketik, jadi `keypress` tidak cocok. `keyup` juga bisa dipakai, tetapi `keydown` memberi respons paling langsung.

**Kenapa listener-nya di `document`?** Karena Escape bisa ditekan saat fokus ada di mana saja: di input, di tombol, atau di halaman. Kalau listener dipasang di `productModal`, event keyboard hanya tertangkap kalau fokus sedang berada di dalam modal.

#### 📌 Learning Note: pemahaman user (2026-12-06)

**Pertanyaan:** kenapa listener Escape dipasang di `document`, bukan di `productModal`?

**Jawaban user:** "karena tombol bisa ditekan kapan saja." **Benar.** Tambahan: `keydown` hanya sampai ke elemen yang sedang fokus beserta induk-induknya. `document` adalah induk paling atas, jadi selalu menerima event keyboard.

**Pertanyaan:** kalau `event.key === "Escape"` diganti menjadi `event.target === "Escape"`, apakah jalan?

**Jawaban user:** tidak jalan, karena `event.target` melihat apa yang diklik, sedangkan `event.key` melihat tombol keyboard yang ditekan. **Benar.** Tambahan: `target` berisi **elemen** (object), sedangkan `key` berisi **string** seperti `"Escape"`. Membandingkan elemen dengan string selalu `false`, jadi modal tidak akan pernah tertutup lewat Escape.

---

### 21. Form Input dan value

**Pengertian**
Property `.value` dipakai untuk membaca atau mengisi nilai dari `<input>`, `<select>`, dan `<textarea>`.

**Syntax**
```javascript
const nilai = inputElement.value;   // membaca
inputElement.value = "teks baru";   // mengisi
formElement.reset();                // mengosongkan semua input dalam form
```

**Contoh**
```javascript
const ageInput = document.querySelector("#age");

const ageText = ageInput.value;        // "17"  (STRING!)
const ageNumber = Number(ageInput.value); // 17 (number)

console.log(ageText + 1);    // "171"  (penggabungan string)
console.log(ageNumber + 1);  // 18
```

**Penjelasan baris demi baris**
1. `.value` **selalu menghasilkan string**, walaupun input-nya `type="number"`.
2. `Number(...)` mengubah string menjadi number.
3. String + angka menghasilkan penggabungan teks, bukan penjumlahan. Ini bug yang sering terjadi.

**Fungsi `Number()`**
```javascript
Number("450000"); // 450000
Number("");       // 0     (perhatikan!)
Number("abc");    // NaN   (Not a Number)
```

#### ⚠️ Jebakan penting: `Number("")` menghasilkan `0`

Ini masalah yang bikin validasi form gampang bolong.

```javascript
Number("");    // 0
Number("0");   // 0
```

Dua situasi yang **berbeda** berubah menjadi angka yang **sama**:

| Yang dilakukan pengguna | `.value` (string asli) | Setelah `Number()` |
|---|---|---|
| Kolom dibiarkan kosong | `""` | `0` |
| Sengaja mengetik `0` | `"0"` | `0` |

Kalau kamu hanya memeriksa hasil `Number()`-nya, kamu tidak bisa membedakan keduanya. Padahal artinya jauh berbeda: yang pertama **"belum diisi"**, yang kedua **"nilainya memang nol"**.

**Analogi:** dua siswa mengumpulkan lembar jawaban. Satu menulis angka `0`, satu lagi kosong sama sekali. Kalau guru menganggap lembar kosong sebagai `0`, keduanya terlihat sama — padahal siswa kedua belum menjawab.

**Solusinya: periksa dua hal yang berbeda.**

| Yang dicek | Pakai apa | Contoh |
|---|---|---|
| Kolom kosong? | **string asli** `.value` | `priceInput.value === ""` |
| Angka negatif? | **hasil** `Number()` | `productData.price < 0` |

Itu sebabnya di **TODO 2.5** disarankan mengecek `priceInput.value === ""` **selain** mengecek `productData.price < 0`. Kalau hanya mengecek `< 0`, input kosong akan lolos karena `0 < 0` bernilai `false`.

**Penerapan di Stockify:** kalau pengguna hanya mengisi nama dan kategori lalu langsung klik Save, `getFormData()` menghasilkan `price: 0` dan `stock: 0`. Tanpa pengecekan `.value`, produk tersimpan dengan harga Rp 0 tanpa pesan error.

**Method `.trim()`**
Menghapus spasi di awal dan akhir string: `"  Mouse  ".trim()` menghasilkan `"Mouse"`. Berguna supaya input berisi spasi saja dianggap kosong.

**Penerapan di Stockify**
- **TODO 2.4**: `getFormData()` membaca semua input, lalu memakai `Number()` untuk price dan stock, serta `.trim()` untuk name.
- **TODO 4.1**: mengisi input dengan data produk lama (`nameInput.value = ...`).
- **TODO 2.2**: `productForm.reset()` untuk membersihkan form.
- **TODO 5.1**: membaca `searchInput.value` dan `categoryFilter.value`.

#### Perjalanan data form: dari `<input>` sampai `productData`

Bagian ini menjelaskan **kenapa** ada dua bentuk data yang berbeda. Baca pelan-pelan, karena hampir semua kebingungan di TODO 2.4–2.5 berasal dari sini.

**Langkah 1 — HTML menyimpan teks**

```html
<input type="number" id="product-price" value="-5000">
```

Walaupun `type="number"`, yang disimpan di dalam elemen tetap **teks**: `"-5000"`.

**Langkah 2 — JavaScript membaca teks itu**

```javascript
priceInput.value;   // "-5000"   ← STRING
```

`.value` **selalu** menghasilkan string. Ini titik paling penting: pada tahap ini, JavaScript belum tahu itu angka. Buat dia, `"-5000"` sama saja jenisnya dengan `"Mouse"`.

**Langkah 3 — Konversi tipe dengan `Number()`**

```javascript
Number("-5000");   // -5000   ← NUMBER
```

Sekarang nilainya benar-benar angka, sehingga bisa dibandingkan (`< 0`), dijumlahkan, dan dikali.

**Langkah 4 — Dibungkus menjadi satu object**

```javascript
{
  name: "Mouse",
  category: "Electronics",
  price: -5000,     // number
  stock: 34,        // number
}
```

**Langkah 5 — Object itu diterima sebagai `productData`**

```javascript
function validateProduct(productData) {
  // productData.price  → -5000 (number)
}
```

> **`productData` itu apa?** Cuma **nama parameter**, bukan sesuatu yang istimewa. Nama itu bebas: boleh `data`, `product`, `formData`, dan hasilnya sama saja. Yang penting adalah **bentuk nilainya**: sebuah object hasil `getFormData()`. Jadi ketika membaca `productData.price`, artinya "ambil property `price` dari object yang dikirim ke function ini".

**Ringkasnya:**

```
<input value="-5000">
      │  .value              (string)
      ▼
   "-5000"
      │  Number(...)         (konversi)
      ▼
    -5000
      │  dibungkus object
      ▼
{ ..., price: -5000, ... }
      │  dikirim sebagai argument
      ▼
validateProduct(productData)   ← productData.price = -5000 (number)
```

**Aturan praktisnya:**

| Pertanyaan | Pakai tahap mana | Contoh |
|---|---|---|
| "Kolomnya sudah diisi?" | string mentah | `priceInput.value === ""` |
| "Nilainya negatif?" | number hasil konversi | `productData.price < 0` |
| "Namanya kosong?" | string di object | `productData.name === ""` |

**Contoh dengan data lain (bukan Stockify)**

```javascript
// <input id="age" value="17">
const rawAge = ageInput.value;   // "17"   (string)
const age = Number(rawAge);      // 17     (number)

rawAge === "";    // false  → kolom ada isinya
age >= 17;        // true   → umurnya cukup
```

Kalau kolomnya kosong:

```javascript
const rawAge = "";          // string kosong
const age = Number("");     // 0  ← perhatikan, bukan NaN

rawAge === "";              // true  → kolom kosong
age >= 17;                  // false → tapi bukan karena kosong, melainkan karena 0 < 17
```

Di sinilah bahayanya: `age` bernilai `0`, sehingga informasi "kosong" sudah tidak bisa dilihat dari `age` lagi.

**Kesalahan umum**
- Mengira `type="number"` membuat `.value` otomatis number. Tetap string.
- Membandingkan dua tipe berbeda tanpa sadar: `"100" < 9` bernilai `false`, sedangkan `100 < 9` juga `false` — tetapi `"100" < "9"` bernilai `true` karena string dibandingkan huruf per huruf. Hasilnya bisa membingungkan.
- Memakai `productData.price === ""` untuk cek kosong. Selalu `false`, karena `productData.price` sudah number.

#### Dua cara mengambil data form: `productData.price` vs `priceInput.value`

Setelah `getFormData()` selesai, data form sebenarnya ada di **dua tempat** dengan bentuk berbeda:

| | `priceInput.value` | `productData.price` |
|---|---|---|
| Sumber | Langsung dari elemen `<input>` (DOM) | Object hasil `getFormData()` |
| Tipe data | **Selalu string** | **Number** (sudah lewat `Number()`) |
| Saat kolom kosong | `""` | `0` |
| Saat pengguna mengetik `0` | `"0"` | `0` |
| Bisa membedakan kosong vs `0`? | ✅ Bisa | ❌ Tidak |
| Cocok untuk | Cek "sudah diisi belum", cek format mentah | Hitung, bandingkan angka, simpan ke array |

**Keunggulan masing-masing**
- **`.value`** adalah satu-satunya cara mengetahui kolom **belum diisi**. Nilainya mentah, jadi bisa dipakai untuk mengecek hal seperti "isinya cuma spasi" atau "formatnya aneh".
- **`productData`** sudah bersih tipenya (number), sehingga aman untuk perbandingan `< 0`, penjumlahan, dan disimpan ke array atau localStorage. Function yang menerima object juga tidak bergantung pada DOM, jadi lebih mudah dipakai ulang dan dites.

**Mana yang dipakai? Keduanya, sesuai tugasnya.**

| Pertanyaan yang ingin dijawab | Yang dipakai |
|---|---|
| "Kolom price diisi atau kosong?" | `priceInput.value === ""` (string mentah) |
| "Harga negatif atau tidak?" | `productData.price < 0` (angka) |
| "Nama kosong?" | `productData.name === ""` (aman, karena tidak diubah dengan `Number()`) |

**Kenapa harus begitu?** Informasi "kosong" **hilang** setelah diubah menjadi angka, karena `Number("")` menjadi `0`. Jadi pertanyaan "kosong atau tidak" harus dijawab **sebelum** konversi, memakai string mentah. Sebaliknya, untuk menilai **angka**-nya, pakai yang sudah berbentuk number.

> **Kesalahan yang mudah terjadi:** menulis `productData.price === ""`. Ini **selalu false**, karena `productData.price` adalah number (`0`), dan `0 === ""` bernilai `false` (beda tipe). Akibatnya input kosong lolos validasi tanpa error.

**Kesalahan umum**
- Lupa `Number()`, sehingga harga tersimpan sebagai string dan total stok menjadi `"1234..."`.
- Membaca `.value` di luar function (saat halaman pertama dibuka). Nilainya akan selalu kosong. Baca `.value` **di dalam** function yang dijalankan saat submit.
- Menulis `nameInput.value()`. `value` adalah property, bukan method, jadi tanpa `()`.

---

### 22. Template Literals

**Pengertian**
Cara menulis string memakai **backtick** `` ` `` yang memungkinkan memasukkan nilai variabel dengan `${ }` dan menulis string beberapa baris.

**Syntax**
```javascript
const teks = `Halo ${namaVariabel}, total: ${a + b}`;
```

**Contoh**
```javascript
const student = { name: "Sari", score: 92 };

// Cara lama (concatenation)
const oldWay = "<li>" + student.name + " - " + student.score + "</li>";

// Template literal
const newWay = `<li>${student.name} - ${student.score}</li>`;

// Bisa banyak baris
const card = `
  <div class="card">
    <h3>${student.name}</h3>
    <p>Score: ${student.score}</p>
  </div>
`;
```

**Penjelasan baris demi baris**
1. Cara lama harus memakai banyak `+` dan tanda kutip, sehingga mudah salah.
2. Template literal lebih mudah dibaca. Apa pun di dalam `${ }` dievaluasi sebagai JavaScript.
3. Template literal juga bisa ditulis beberapa baris, sehingga cocok untuk membuat HTML.

Di dalam `${ }` kamu juga bisa memanggil function: `${formatCurrency(item.price)}`.

**Penerapan di Stockify**
- **TODO 1.2**: membuat HTML satu baris `<tr>` untuk setiap produk.
- **TODO 3.3**: pesan konfirmasi yang memuat nama produk.
- **TODO 5.2**: teks "Showing X of Y products".

**Kesalahan umum**
- Memakai tanda kutip `'` atau `"` alih-alih backtick `` ` ``, sehingga `${...}` tampil apa adanya.
- Lupa `$`: menulis `{product.name}` saja.
- Salah menutup tag HTML di dalam template, sehingga tabel berantakan.

---

### 23. includes() dan String Methods

**Pengertian**
`includes()` mengecek apakah sebuah string **mengandung** teks tertentu. Hasilnya `true` atau `false`.

**String methods yang dipakai di Stockify**

| Method | Kegunaan | Contoh | Hasil |
|---|---|---|---|
| `.includes(teks)` | Mengandung teks? | `"Wireless Mouse".includes("Mouse")` | `true` |
| `.toLowerCase()` | Ubah ke huruf kecil | `"MoUsE".toLowerCase()` | `"mouse"` |
| `.trim()` | Hapus spasi di awal/akhir | `"  hi  ".trim()` | `"hi"` |

**Syntax**
```javascript
string.includes(teksYangDicari);
```

**Contoh**
```javascript
const bookTitle = "Learning JavaScript Basics";
const keyword = "JAVA";

console.log(bookTitle.includes(keyword));
// false, karena includes membedakan huruf besar dan kecil

console.log(bookTitle.toLowerCase().includes(keyword.toLowerCase()));
// true, karena keduanya sudah huruf kecil
```

**Penjelasan baris demi baris**
1. `includes` bersifat **case-sensitive**: "JAVA" tidak sama dengan "Java".
2. Solusinya, ubah **kedua** string menjadi huruf kecil terlebih dahulu.
3. Method bisa dirangkai (*chaining*): `.toLowerCase()` menghasilkan string, lalu langsung dipanggil `.includes()` pada string hasilnya.

> Fakta menarik: `"apa saja".includes("")` bernilai `true`. Jadi jika kotak pencarian kosong, semua produk akan cocok. Ini perilaku yang kita inginkan.

**Penerapan di Stockify**
**TODO 5.1**: mencocokkan nama produk dengan kata kunci pencarian tanpa memedulikan huruf besar dan kecil.

**Kesalahan umum**
- Hanya mengubah salah satu string ke huruf kecil.
- Menulis `toLowerCase` tanpa `()`, sehingga yang didapat function-nya, bukan hasilnya.
- Array juga punya `.includes()` (`["a","b"].includes("a")`). Jangan tertukar dengan versi string.

---

### 24. Object Modification

**Pengertian**
Property object bisa diubah langsung dengan assignment, walaupun object-nya dibuat dengan `const`.

**Syntax**
```javascript
object.property = nilaiBaru;
```

**Contoh 1: mengubah langsung**
```javascript
const student = { name: "Budi", score: 80 };
student.score = 95;
console.log(student.score); // 95
```

**Contoh 2: referensi (sangat penting!)**
```javascript
const students = [
  { id: 1, name: "Budi", score: 80 },
  { id: 2, name: "Sari", score: 90 },
];

const found = students.find(function (student) {
  return student.id === 1;
});

found.score = 100;

console.log(students[0].score); // 100  (data di array IKUT berubah!)
```

**Penjelasan baris demi baris**
1. `find` **tidak membuat salinan**. `found` menunjuk ke object **yang sama persis** dengan yang ada di dalam array.
2. Mengubah `found.score` sama dengan mengubah object di dalam array.
3. Bayangkan `found` sebagai **alamat rumah**, bukan rumah kedua. Mengecat rumah lewat alamat itu berarti mengecat rumah yang sama.

**Mengubah langsung vs membuat object baru**

| Mengubah langsung (mutate) | Membuat object baru (immutable) |
|---|---|
| `found.score = 100` | `{ ...student, score: 100 }` |
| Object asli berubah | Object asli tetap, hasilnya object baru |
| Sederhana | Lebih aman, sering dipakai di React |

Keduanya benar. Untuk Stockify, kamu boleh memilih salah satu.

**Penerapan di Stockify**
**TODO 4.2 (Cara A)**: cari produk dengan `find()`, lalu ubah `name`, `category`, `price`, dan `stock`-nya. Array `products` otomatis ikut terupdate.

#### Dua cara memperbarui satu item di array

**Cara A — ubah object-nya langsung (mutate)**
```javascript
const product = products.find(function (p) {
  return p.id === productId;
});

product.name = productData.name;
product.price = productData.price;
// ...
```
`products` tidak diganti, tetapi object di dalamnya berubah. Array-nya tetap array yang sama.

**Cara B — buat array baru, lalu ganti `products`**
```javascript
products = products.map(function (p) {
  if (p.id === productId) {
    return { ...p, ...productData };
  }
  return p;
});
```
Array lama tidak diubah. `map` membuat array baru, lalu array baru itu **menggantikan** `products`.

| | Cara A (mutate) | Cara B (array baru) |
|---|---|---|
| Array `products` diganti? | tidak | ya |
| Object lama diubah? | ya | tidak (dibuat object baru) |
| Perlu `let`? | tidak wajib | **ya**, karena `products` di-assign ulang |
| Dipakai di | TODO 4.2 Cara A | TODO 4.2 Cara B |

**Yang paling penting:** setelah function selesai, `products` **harus berisi versi baru**. Kalau hasil `map` disimpan ke variabel lain dan `products` tidak diganti, perubahan hanya ada di tampilan — begitu tabel digambar ulang, data lama kembali.

#### Alur Edit di Stockify: kenapa ada dua function

```
klik Edit di baris (data-id = 3)
   │
   ▼
openEditModal(3)
   ├─ isi form dengan data produk 3
   ├─ editingProductId = 3        (mode EDIT)
   └─ buka modal
   │
   ▼
user mengubah form, klik "Update Product"
   │
   ▼
handleFormSubmit(event)
   └─ updateProduct(3, dataBaru)
        ├─ products diperbarui
        ├─ renderProducts(products)
        └─ showToast("Product updated")
```

| Function | Tugas |
|---|---|
| `openEditModal` | **menyiapkan** form: menampilkan data lama dan mengingat produk mana yang diedit |
| `updateProduct` | **menyimpan** perubahan ke `products` setelah user klik Update |

Tanpa `updateProduct`, form berubah tapi data tidak tersimpan. Tanpa `openEditModal`, form tidak tahu produk mana yang harus ditampilkan.

**Analogi:** `products` adalah **buku daftar resmi**. Tabel di layar adalah **hasil print** dari buku itu. Edit berarti mengubah isi buku, lalu print ulang. Kalau hanya mengubah kertas print-nya, buku tetap lama — print berikutnya kembali ke versi lama.

**Kesalahan umum**
- Mengira `const` membuat object tidak bisa diubah. `const` hanya mencegah **assignment ulang variabel**, bukan perubahan property.
- Tidak sengaja mengubah `id`. ID tidak boleh berubah saat edit.

---

### 25. reduce()

> **Materi baru.** Pelajari pelan-pelan, karena ini array method yang paling sulit dibanding yang lain.

**Pengertian**
`reduce()` memproses semua item array untuk menghasilkan **satu nilai saja** (misalnya total, jumlah, atau rata-rata).

**Fungsi dan kegunaan**
Menjumlahkan angka dari seluruh array: total stok, total harga, total nilai.

**Syntax**
```javascript
const hasil = array.reduce(function (accumulator, item) {
  return accumulatorBaru;
}, nilaiAwal);
```
- **accumulator** (sering dinamai `total`): "tabungan" yang menyimpan hasil sementara.
- **item**: item array yang sedang diproses.
- **nilaiAwal**: isi tabungan sebelum putaran pertama (biasanya `0`).
- Nilai yang di-**return** callback menjadi isi accumulator di putaran berikutnya.

**Mulai dari yang kamu sudah tahu**
Menjumlahkan dengan `forEach`:
```javascript
const scores = [80, 90, 70];

let total = 0;
scores.forEach(function (score) {
  total = total + score;
});

console.log(total); // 240
```

Dengan `reduce`, idenya sama, tetapi tabungannya dikelola oleh `reduce`:
```javascript
const scores = [80, 90, 70];

const total = scores.reduce(function (sum, score) {
  return sum + score;
}, 0);

console.log(total); // 240
```

**Penjelasan langkah demi langkah**

| Putaran | `sum` (sebelum) | `score` | return `sum + score` |
|---|---|---|---|
| 1 | 0 (nilai awal) | 80 | 80 |
| 2 | 80 | 90 | 170 |
| 3 | 170 | 70 | **240** |

Setelah item terakhir, nilai return terakhir (240) menjadi hasil `reduce`.

**Dengan array of objects**
```javascript
const cart = [
  { item: "Pen", qty: 3 },
  { item: "Book", qty: 2 },
];

const totalQty = cart.reduce(function (total, cartItem) {
  return total + cartItem.qty;
}, 0);

console.log(totalQty); // 5
```

#### Anatomi lengkap: dua parameter callback dan nilai awal

Perhatikan posisi setiap bagian:

```javascript
array.reduce( function (accumulator, item) { ... }, nilaiAwal );
//            └──────────── callback ────────────┘  └─ argumen ke-2 ─┘
```

`reduce` menerima **dua argumen**:

1. **Callback** — function yang dipanggil sekali untuk setiap item.
2. **Nilai awal** — nilai pertama untuk accumulator. Di Stockify nilainya `0`.

Callback-nya sendiri menerima dua parameter:

| Posisi | Nama umum | Isinya | Berubah tiap putaran? |
|---|---|---|---|
| Parameter 1 | `accumulator` / `total` | hasil sementara dari putaran sebelumnya | ✅ ya |
| Parameter 2 | `item` / `product` | item array yang sedang diproses | ✅ ya |

Jadi `total` **bukan** "jumlah semua produk" sejak awal. Nilainya dimulai dari **nilai awal** (`0`), lalu bertambah sedikit demi sedikit. Sementara `item` berganti ke produk berikutnya di setiap putaran.

**Kenapa `0` ditulis di luar kurawal?**

Karena `0` adalah **argumen kedua milik `reduce`**, bukan bagian dari isi callback. Yang masuk ke dalam `{ ... }` hanya kode yang dijalankan setiap putaran.

```javascript
products.reduce(function (total, product) {
  return total + product.stock;
}, 0);
// ↑ callback selesai di sini
//    ↑ 0 adalah argumen kedua reduce
```

Kalau `0` ditulis di dalam callback (misalnya `return total + product.stock + 0`), artinya berbeda — `total` tidak punya nilai awal, dan `reduce` akan memakai produk pertama sebagai accumulator.

**Trace dengan data Stockify**

| Putaran | `total` sebelum | `product` | `product.stock` | `return` | `total` sesudah |
|---|---|---|---|---|---|
| 1 | 0 | Mechanical Keyboard | 12 | 0 + 12 | 12 |
| 2 | 12 | Wireless Mouse | 34 | 12 + 34 | 46 |
| 3 | 46 | USB-C Hub 7-in-1 | 6 | 46 + 6 | 52 |
| 4 | 52 | Ergonomic Office Chair | 4 | 52 + 4 | 56 |
| 5 | 56 | Aluminium Laptop Stand | 18 | 56 + 18 | 74 |
| 6 | 74 | A5 Dotted Notebook | 120 | 74 + 120 | 194 |
| 7 | 194 | Gel Pen Set (12 pcs) | 0 | 194 + 0 | 194 |
| 8 | 194 | 27-inch LED Monitor | 9 | 194 + 9 | **203** |

Nilai return terakhir (203) menjadi hasil `reduce`.

**Kalau `0` dihilangkan**

```javascript
const totalStok = products.reduce(function (total, product) {
  return total + product.stock;
});
```

- Putaran pertama: `total` = **object produk pertama** (bukan angka), `product` = produk kedua.
- `object + 34` → JavaScript mengubah object menjadi string `"[object Object]"`, hasilnya `"[object Object]34"`.
- Putaran berikutnya terus menempel: `"[object Object]34641812009..."`.
- Hasil akhirnya **string aneh**, bukan angka 203.

Itu sebabnya nilai awal `0` **wajib** saat menjumlahkan property dari array of objects.

Untuk array angka biasa, nilai awal boleh dihilangkan karena elemen pertama sudah berupa angka:

```javascript
[5, 10, 15].reduce(function (total, n) { return total + n; });      // 30
[5, 10, 15].reduce(function (total, n) { return total + n; }, 100); // 130
```

**Analogi:** `reduce` seperti kasir yang menulis subtotal di notepad.
- `total` = angka subtotal yang sedang tertulis.
- `product` = barang yang sedang dipindai.
- `0` = notepad kosong sebelum barang pertama dipindai.
Kalau notepad tidak dikosongkan dulu, kasir malah menulis **object barang pertama** sebagai subtotal — tidak masuk akal.

#### Return callback menentukan isi `total` berikutnya

`reduce` **tidak otomatis menjumlahkan**. Tugasnya cuma dua:

1. Memanggil callback dengan `(total, item)`.
2. Menjadikan **nilai return** callback sebagai `total` di putaran berikutnya.

Kalau ditulis sebagai loop biasa, kira-kira begini:

```javascript
let total = 0;
for (const item of array) {
  total = callback(total, item);
}
```

Contoh dengan angka:

```javascript
const angka = [5, 10, 15];

// total lama DIPAKAI
angka.reduce(function (total, n) {
  return total + n;
}, 0); // 30

// total lama DIBUANG
angka.reduce(function (total, n) {
  return n;
}, 0); // 15 (nilai terakhir)
```

**Kenapa yang kedua hasilnya 15?**
- Putaran 1: total `0`, return `5` → total jadi `5`.
- Putaran 2: total `5`, return `10` → total jadi `10` (angka 5 hilang).
- Putaran 3: total `10`, return `15` → total jadi `15`.

Yang tersisa hanya nilai terakhir, karena setiap return **mengganti** total, bukan menambahinya.

**Bahaya `return (total = ...)`:** tanda `=` adalah **assignment** (mengganti isi), bukan penjumlahan. `return (total = n)` sama artinya dengan:

```javascript
total = n;   // total lama ditimpa
return total;
```

Supaya total lama ikut dihitung, gunakan `+`:

```javascript
return total + n;
```

**Penerapan di Stockify**
- **TODO 6.1**: total seluruh stok.
- **TODO 6.2**: total nilai inventaris (harga × stok, dijumlahkan).

**Kesalahan umum**
- **Lupa nilai awal `0`.** Pada array of objects, accumulator akan berisi object pertama, sehingga hasilnya menjadi `"[object Object]12..."`.
- Lupa `return` di callback, sehingga hasilnya `NaN` atau `undefined`.
- Menjumlahkan object, bukan property-nya: `total + product` seharusnya `total + product.stock`.
- Memakai `=` di dalam `return` (misalnya `return (total = ...)`). Ini **mengganti** total lama, sehingga hasil akhirnya hanya item terakhir.
- Lupa mengembalikan hasil `reduce` dari function: `const hasil = ...;` tanpa `return hasil;` membuat function menghasilkan `undefined`.

---

### 26. localStorage

> **Materi baru.**

**Pengertian**
`localStorage` adalah penyimpanan kecil **di dalam browser** yang datanya **tidak hilang** walaupun halaman di-refresh atau browser ditutup.

**Fungsi dan kegunaan**
Saat ini, semua data Stockify hanya ada di variabel JavaScript (memori). Begitu halaman di-refresh, JavaScript dijalankan ulang dari awal dan `products` kembali ke dummy data. Dengan localStorage, data bisa disimpan dan dibaca kembali.

**Karakteristik**
- Data disimpan dalam pasangan **key → value**.
- **Value hanya bisa berupa STRING.**
- Data hanya ada di browser dan komputer itu saja. Pengguna lain tidak bisa melihatnya.
- Data tetap ada sampai dihapus (oleh kode atau oleh pengguna).

**Apakah localStorage itu seperti object?**

Secara pemakaian, mirip object: punya **key** (nama) dan **value** (isi). Bayangan bentuknya:

```javascript
{
  "stockify-products": "[{\"id\":1,\"name\":\"Mechanical Keyboard\",...}]",
  "username": "Budi"
}
```

Tetapi ada perbedaan penting:

| Object JavaScript biasa | localStorage |
|---|---|
| Value boleh angka, array, object, function | Value **hanya string** |
| Bisa bersarang (`user.address.city`) | Tidak bisa bersarang; semua disimpan sebagai teks |
| Hilang saat halaman di-refresh | Tetap ada sampai dihapus |
| Hanya hidup di memori | Disimpan oleh browser |

Karena value harus string, array/object perlu diubah dulu dengan `JSON.stringify()`.

**Syntax**
```javascript
localStorage.setItem("key", "value");    // menyimpan
localStorage.getItem("key");             // membaca (null jika tidak ada)
localStorage.removeItem("key");          // menghapus satu
```

**Contoh**
```javascript
localStorage.setItem("username", "Budi");

const savedName = localStorage.getItem("username");
console.log(savedName); // "Budi"   (tetap ada setelah refresh!)

const notExist = localStorage.getItem("hobby");
console.log(notExist);  // null
```

**Penjelasan baris demi baris**
1. Simpan string "Budi" dengan key "username".
2. Baca kembali dengan key yang sama.
3. Jika key belum pernah disimpan, hasilnya `null`.

**Masalah: bagaimana menyimpan array?**
```javascript
localStorage.setItem("scores", [80, 90]);
localStorage.getItem("scores"); // "80,90"  (string, bukan array lagi!)
```
Array dan object harus diubah menjadi string dengan **JSON** terlebih dahulu (lihat bagian 27 dan 28).

**Melihat isi localStorage**
F12 → tab **Application** → **Local Storage** → pilih alamat halaman. Di sana kamu bisa melihat, mengedit, dan menghapus data.

**Penerapan di Stockify**
- **TODO 7.1**: `saveProducts()` dipanggil setiap data berubah.
- **TODO 7.2**: `loadProducts()` dipanggil saat halaman dibuka.
- Key yang dipakai sudah disiapkan di konstanta `STORAGE_KEY`.

**Kesalahan umum**
- Menyimpan array tanpa `JSON.stringify()`.
- Lupa memanggil `saveProducts()` setelah salah satu aksi (misalnya setelah delete), sehingga hapusan "kembali" setelah refresh.
- Salah ketik key saat menyimpan dan membaca. Ini alasan key disimpan di satu konstanta.

---

### 27. JSON.stringify()

**Pengertian**
`JSON.stringify()` mengubah array atau object JavaScript menjadi **string berformat JSON**.

**Syntax**
```javascript
const teksJson = JSON.stringify(arrayAtauObject);
```

**Contoh**
```javascript
const students = [{ id: 1, name: "Budi" }];

const text = JSON.stringify(students);
console.log(text);        // '[{"id":1,"name":"Budi"}]'
console.log(typeof text); // "string"
```

**Penjelasan baris demi baris**
1. `students` adalah array (data asli).
2. `JSON.stringify` mengubahnya menjadi teks yang **bentuknya mirip** kode JavaScript.
3. `typeof` memastikan hasilnya string, sehingga siap disimpan ke localStorage.

**JSON** (JavaScript Object Notation) adalah format teks standar untuk bertukar data. Format ini juga akan dipakai nanti saat Stockify terhubung dengan backend PHP.

#### Apa itu JSON?

JSON = **JavaScript Object Notation**, yaitu **format teks** untuk menuliskan data berbentuk object/array. JSON bukan object dan bukan array — dia **string** dengan aturan penulisan tertentu.

```javascript
const produk = { id: 1, name: "Mouse" };   // object JavaScript
const teks = JSON.stringify(produk);       // '{"id":1,"name":"Mouse"}' (string JSON)
```

| JavaScript object | JSON (string) |
|---|---|
| `{ id: 1, name: "Mouse" }` | `'{"id":1,"name":"Mouse"}'` |
| Key boleh tanpa tanda kutip | Key **wajib** pakai tanda kutip ganda |
| Boleh berisi function/undefined | Tidak boleh; hanya teks, angka, boolean, null, array, object |
| Bisa langsung diakses `produk.name` | Harus di-`JSON.parse()` dulu |

Kenapa perlu? Karena localStorage (dan nanti server/API) hanya bisa menerima/mengirim **teks**. JSON adalah cara mengubah struktur data menjadi teks tanpa kehilangan informasinya.

**Penerapan di Stockify**
**TODO 7.1**: `JSON.stringify(products)` sebelum `localStorage.setItem(...)`.

**Kesalahan umum**
- Mengira hasilnya masih array, lalu memanggil `.forEach` pada string tersebut.

---

### 28. JSON.parse()

**Pengertian**
`JSON.parse()` adalah kebalikan `stringify`: mengubah **string JSON** kembali menjadi array atau object.

**Syntax**
```javascript
const data = JSON.parse(teksJson);
```

**Contoh**
```javascript
const text = '[{"id":1,"name":"Budi"}]';

const students = JSON.parse(text);
console.log(students[0].name); // "Budi"
```

**Siklus lengkap**
```
Array ──JSON.stringify()──▶ String ──setItem()──▶ localStorage
                                                    │
Array ◀──JSON.parse()────── String ◀──getItem()─────┘
```

**Pola membaca dengan aman**
```javascript
const savedText = localStorage.getItem("students");

if (savedText !== null) {
  // ada data tersimpan → ubah kembali menjadi array
} else {
  // belum ada data → pakai data default
}
```

**Penerapan di Stockify**
**TODO 7.2**: `loadProducts()` membaca string dari localStorage, lalu jika tidak `null`, mengubahnya dengan `JSON.parse()` dan menyimpannya ke `products`.

**Kesalahan umum**
- Memanggil `JSON.parse` pada `null` tanpa pengecekan. Ini memang tidak error (`JSON.parse(null)` menghasilkan `null`), tetapi `products` akan menjadi `null` dan `forEach` akan error.
- Memanggil `JSON.parse` pada string yang bukan JSON, sehingga muncul error `Unexpected token`.

---

### 29. classList

**Pengertian**
`classList` adalah property untuk menambah, menghapus, atau mengecek class CSS pada elemen.

**Syntax**
```javascript
element.classList.add("nama-class");
element.classList.remove("nama-class");
element.classList.toggle("nama-class");   // tambah jika belum ada, hapus jika sudah ada
element.classList.contains("nama-class"); // true / false
```

**Contoh**
```javascript
const menu = document.querySelector("#menu");

menu.classList.add("is-open");      // menu tampil
menu.classList.remove("is-open");   // menu tersembunyi
```

**Penjelasan**
CSS sudah menentukan seperti apa elemen terlihat saat punya class tertentu. JavaScript cukup mengatur **kapan** class itu ditambah atau dihapus.

**Penerapan di Stockify**
- **TODO 2.1 & 2.2**: `productModal` + class `is-open`.
- **TODO 3.3 & 3.4**: `confirmModal` + class `is-open`.
- Helper `showToast()` memakai class `is-visible`.

**Property `hidden`**
Untuk sekadar menyembunyikan atau menampilkan elemen, Stockify juga memakai atribut HTML `hidden`:
```javascript
formError.hidden = false; // tampil
formError.hidden = true;  // tersembunyi
```

**Kesalahan umum**
- Menulis titik: `classList.add(".is-open")`. Yang benar tanpa titik.
- Memakai `element.className = "is-open"`, yang **menghapus semua class lain** (misalnya `modal-overlay`).

---

### 30. Data Attribute dan dataset

> Materi ini sering membingungkan di awal karena manfaatnya baru terasa saat ada **banyak tombol yang bentuknya sama**. Baca pelan-pelan.

#### Masalah yang ingin diselesaikan

Bayangkan tabel Stockify punya 8 baris, dan setiap baris punya tombol **Delete**:

```
Mechanical Keyboard   ...   [Edit] [Delete]
Wireless Mouse        ...   [Edit] [Delete]
USB-C Hub 7-in-1      ...   [Edit] [Delete]
...
```

Kedelapan tombol Delete itu **kembar**: class sama, teks sama, bentuk sama. Ketika salah satu diklik, JavaScript hanya tahu bahwa "sebuah tombol Delete diklik". JavaScript **tidak tahu** tombol itu milik produk yang mana.

Padahal untuk menghapus, kita harus tahu **ID produknya** (ingat: produk dicari berdasarkan `id`, lihat [bagian 8](#8-array-of-objects)).

**Solusinya:** tempelkan ID produk langsung **di tombolnya**, seperti label nama di tas sekolah. Saat tombol diklik, JavaScript cukup membaca label itu.

#### Pengertian

- **Data attribute** adalah atribut HTML buatan sendiri yang namanya **diawali `data-`**. Isinya bebas, misalnya `data-id`, `data-name`, atau `data-color`.
- Atribut ini **tidak terlihat** di layar dan **tidak mengubah tampilan**. Fungsinya hanya menyimpan informasi tambahan di elemen.
- **`dataset`** adalah property JavaScript untuk **membaca** data attribute tersebut.

#### Syntax

```html
<!-- Menyimpan: di HTML -->
<button data-id="7">Delete</button>
```

```javascript
// Membaca: di JavaScript
button.dataset.id;   // "7"
```

Aturan namanya: **ambil kata setelah `data-`**, dan **tanda hubung `-` berubah menjadi huruf besar** pada kata berikutnya.

| Atribut HTML | Dibaca dengan | Hasil |
|---|---|---|
| `data-id="7"` | `element.dataset.id` | `"7"` |
| `data-color="red"` | `element.dataset.color` | `"red"` |
| `data-product-name="Mouse"` | `element.dataset.productName` | `"Mouse"` |
| `data-student-class="XI RPL 1"` | `element.dataset.studentClass` | `"XI RPL 1"` |
| `data-is-active="true"` | `element.dataset.isActive` | `"true"` (string, bukan boolean) |

#### Aturan lengkap data attribute

1. **Harus diawali `data-`.** Atribut lain seperti `id`, `class`, atau `title` tidak masuk ke `dataset`.
2. **Nama setelah `data-` ditulis huruf kecil** di HTML. HTML tidak membedakan huruf besar/kecil pada nama atribut, jadi `data-ID` dianggap sama dengan `data-id`. Supaya tidak bingung, biasakan huruf kecil.
3. **Di JavaScript, `data-` tidak ditulis lagi.** `data-id` dibaca dengan `dataset.id`.
4. **Tanda `-` berubah menjadi camelCase.** `data-product-name` → `dataset.productName`.
5. **Nilainya selalu string.** HTML hanya menyimpan teks. `data-id="3"` maupun `data-id=3` sama-sama menghasilkan `"3"`.
6. **Kalau atributnya tidak ada**, hasilnya `undefined`.

   ```html
   <button class="btn-delete">Delete</button>
   ```
   ```javascript
   button.dataset.id;   // undefined
   ```

7. **Bisa juga ditulis dari JavaScript.** Hasilnya tetap string.

   ```javascript
   button.dataset.id = 3;
   // HTML menjadi: data-id="3"
   ```

8. **Alternatif membaca:** `button.getAttribute("data-id")`. Hasilnya juga string. `dataset` lebih ringkas dan tidak perlu menulis awalan `data-`.

**Bentuk yang benar dan salah**

| Ditulis | Hasil |
|---|---|
| `button.dataset.id` | ✅ `"3"` |
| `button.dataset["data-id"]` | ❌ `undefined` |
| `button.dataset.dataId` | ❌ `undefined` (yang benar `dataset.id`) |
| `button.dataset.productName` untuk `data-product-name` | ✅ `"Mouse"` |
| `button.dataset.product-name` | ❌ error (dianggap operasi pengurangan) |

#### `dataset` itu datar, bukan bertingkat

Kesalahan yang sering terjadi: mengira `data-product-name` dibaca sebagai `dataset.product.name`. Itu **salah**.

Setiap atribut `data-*` menjadi **satu property** di `dataset`, bukan beberapa tingkat object.

```html
<button data-id="3" data-product-name="Mouse">
```
```javascript
button.dataset;
// { id: "3", productName: "Mouse" }   ← datar
```

Kalau ditulis `dataset.product.name`, JavaScript mencari property `product` yang tidak ada, sehingga muncul error `Cannot read properties of undefined`.

**Analogi:** `data-product-name` adalah **satu nama** yang memakai tanda hubung, seperti nama file `my-photo.jpg`. Itu satu nama file, bukan folder `my` yang berisi file `photo`.

**Cara mengubahnya:** pecah nama pada tanda `-`, kata pertama tetap huruf kecil, kata berikutnya diawali huruf besar, lalu digabung tanpa tanda hubung.

| Atribut HTML | Property di `dataset` |
|---|---|
| `data-id` | `dataset.id` |
| `data-product-name` | `dataset.productName` |
| `data-student-class` | `dataset.studentClass` |
| `data-is-active` | `dataset.isActive` |

#### Contoh sederhana (bukan Stockify)

Daftar siswa, setiap siswa punya tombol **Call**:

```html
<button class="call-btn" data-student="Budi">Call</button>
<button class="call-btn" data-student="Sari">Call</button>
<button class="call-btn" data-student="Andi">Call</button>
```

```javascript
const callButtons = document.querySelectorAll(".call-btn");

callButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    console.log("Calling " + button.dataset.student);
  });
});
```

**Penjelasan baris demi baris**
1. Tiga tombol bentuknya sama, tetapi masing-masing membawa "label" `data-student` yang berbeda.
2. `querySelectorAll` mengambil ketiga tombol.
3. `forEach` memasang listener `click` ke setiap tombol.
4. Saat tombol diklik, `button.dataset.student` membaca label **milik tombol yang diklik itu**.
5. Klik tombol kedua menampilkan `Calling Sari`. Satu kode untuk tiga tombol, dan hasilnya berbeda-beda.

#### Selalu STRING → gunakan `Number()`

Apa pun isinya, nilai dari `dataset` **selalu string**:

```html
<button data-id="3">Delete</button>
```
```javascript
button.dataset.id;            // "3"   ← string (pakai tanda kutip)
Number(button.dataset.id);    // 3     ← number

"3" === 3;   // false ❌ (tipe berbeda)
3 === 3;     // true  ✅
```

Di Stockify, `id` produk berupa **number** (`id: 3`). Jadi ID dari `dataset` harus diubah dengan `Number()` sebelum dibandingkan dengan `===`. Kalau tidak, `find()` tidak akan menemukan apa pun.

#### Penerapan di Stockify: perjalanan sebuah ID

Data attribute dipakai di **dua tempat yang berbeda waktunya**:

```
LEVEL 1 (sekarang) — MENULIS label
  renderProducts() membuat HTML tombol:
  <button class="btn-delete" data-id="3">Delete</button>
                              ▲
                              └── ID produk ditempel ke tombol

LEVEL 3 (nanti) — MEMBACA label
  Pengguna klik Delete di baris "USB-C Hub"
        │
        ▼
  button.dataset.id  →  "3"  →  Number()  →  3
        │
        ▼
  Sekarang JavaScript tahu: "hapus produk dengan id 3"
```

Jadi di **TODO 1.2** tugasmu hanya **menulis** `data-id="${...}"` di tombol Edit dan Delete. Hasilnya memang belum terasa sekarang. Atribut itu baru **dibaca** di TODO 3.2 (Delete) dan 4.5 (Edit).

**Cara melihatnya sendiri:** setelah tabel tampil, klik kanan tombol Delete, pilih **Inspect**. Kamu akan melihat `data-id="1"`, `data-id="2"`, dan seterusnya di setiap tombol.

#### Kesalahan umum
- Lupa `Number()`, sehingga `"3" === 3` bernilai `false` dan `find()` mengembalikan `undefined`.
- Lupa menulis `data-id` di template HTML. Akibatnya `dataset.id` bernilai `undefined`.
- Menulis `data-id="product.id"` tanpa `${ }`. Hasilnya tombol berisi teks `"product.id"`, bukan angkanya.
- Menulis `button.dataset["data-id"]`. Yang benar `button.dataset.id`, tanpa awalan `data-`.

---

### 31. Helper Siap Pakai

Dua function di **bagian 4 script.js** sudah jadi karena memakai materi di luar kurikulum saat ini. Kamu cukup memanggilnya, tetapi baca penjelasan ini supaya tidak ada "kode ajaib".

#### `formatCurrency(number)`

```javascript
function formatCurrency(number) {
  return number.toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  });
}
```

- `toLocaleString()` adalah method bawaan number untuk memformat angka sesuai aturan negara tertentu.
- `"id-ID"` berarti format Indonesia (titik sebagai pemisah ribuan).
- Object kedua adalah **opsi**: format mata uang, mata uang Rupiah, tanpa angka di belakang koma.
- Hasil: `formatCurrency(450000)` menghasilkan `"Rp 450.000"`.
- Function ini me-**return** string, jadi bisa langsung dipakai di template literal: `${formatCurrency(product.price)}`.

#### `showToast(message)`

```javascript
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("is-visible");
  }, 2500);
}
```

1. Isi teks toast dengan pesan (`textContent`).
2. Tampilkan toast dengan menambahkan class `is-visible` (`classList`).
3. **`setTimeout(function, waktu)`** menjalankan function **setelah** jeda waktu tertentu (dalam milidetik). 2500 ms = 2,5 detik. Setelah jeda itu, class dihapus dan toast menghilang.
4. `setTimeout` mengembalikan nomor timer yang disimpan di `toastTimer`. `clearTimeout(toastTimer)` membatalkan timer lama. Tujuannya, kalau `showToast` dipanggil dua kali berturut-turut, toast kedua tidak ikut tertutup oleh timer pertama.

---

### 32. Method Array: Mengubah vs Membuat Baru

**Pengertian**
Method array tidak semuanya memperlakukan array asli dengan cara yang sama. Ada empat kelompok:

| Kelompok | Cara kerja | Contoh |
|---|---|---|
| **1. Mengubah array asli** (mutating) | menulis langsung ke array yang ada | `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill` |
| **2. Membuat array baru** (non-mutating) | menyalin lalu mengubah salinannya | `map`, `filter`, `slice`, `concat`, `flat` |
| **3. Mengembalikan nilai lain** | menjawab pertanyaan, array tetap | `find`, `findIndex`, `some`, `every`, `includes`, `indexOf`, `reduce`, `join` |
| **4. Tidak mengembalikan nilai berguna** | hanya menjalankan aksi per item | `forEach` |

**Contoh: kelompok 2 vs kelompok 1**
```javascript
const numbers = [3, 1, 2];

// kelompok 2: membuat array baru
const doubled = numbers.map(function (n) { return n * 2; });
console.log(numbers);  // [3, 1, 2]  ← tidak berubah
console.log(doubled);  // [6, 2, 4]  ← array baru

// kelompok 1: mengubah array asli
numbers.sort();
console.log(numbers);  // [1, 2, 3]  ← array asli ikut berubah
```

**Jebakan penting: "mengubah array asli" ≠ "tidak punya nilai return"**

Dua pertanyaan ini berbeda:

| Pertanyaan | Contoh |
|---|---|
| Apakah array asli berubah? | `sort` → ya, `filter` → tidak |
| Apakah method menghasilkan nilai? | `push` → ya (panjang baru), `forEach` → tidak (`undefined`) |

```javascript
const numbers = [1, 2];

const panjangBaru = numbers.push(3);  // array BERUBAH, return = 3
console.log(numbers);                 // [1, 2, 3]
console.log(panjangBaru);             // 3 (bukan array!)

const sorted = numbers.sort();        // array BERUBAH
console.log(sorted === numbers);      // true — dua nama untuk array YANG SAMA
```

Jadi `sort()` mengubah array asli **dan** mengembalikan array (yang sama). Kalau mau mengurutkan tanpa mengubah aslinya, pakai salinan: `[...numbers].sort()`.

#### Kenapa `sort()` dianggap berbahaya?

`sort()` mengubah array asli **dan** mengembalikan **array yang sama**, bukan salinan.

```javascript
const numbers = [3, 1, 2];
const hasil = numbers.sort();

console.log(hasil === numbers);  // true — dua nama untuk array yang sama
console.log(numbers);            // [1, 2, 3] — urutan asli hilang
```

Artinya `hasil` **bukan cadangan**. Kalau `hasil` diubah, `numbers` ikut berubah. Dan urutan asli `[3, 1, 2]` sudah tidak bisa dikembalikan.

**Kenapa disebut berbahaya?** Karena biasanya **tidak menimbulkan error**. Aplikasi tetap jalan, tapi data asli berubah diam-diam. Bug seperti ini susah dilacak karena tidak ada pesan merah di Console.

Kalau butuh versi terurut tanpa mengubah aslinya:

```javascript
const hasil = [...numbers].sort();      // spread → salinan dulu
const hasil2 = numbers.slice().sort();  // slice → salinan dulu
// atau di browser modern:
const hasil3 = numbers.toSorted();      // langsung salinan
```

**Analogi**
- **Kelompok 1** = menulis coretan langsung di buku tulis. Bukunya berubah.
- **Kelompok 2** = memfotokopi halaman, lalu mencoret di fotokopi. Buku asli aman, tapi fotokopinya harus disimpan.
- **Kelompok 3** = membaca buku lalu menjawab pertanyaan. Buku tidak berubah.
- **Kelompok 4** = berkeliling kelas melakukan sesuatu untuk setiap siswa, tanpa membawa hasil.

**Penerapan di Stockify**

| Method | Dipakai di | Alasan |
|---|---|---|
| `push` | `addProduct` | menambah produk di akhir; memang ingin mengubah `products` |
| `filter` | `deleteProduct` | butuh array baru tanpa produk terpilih |
| `find` | `openDeleteConfirm` | butuh satu object produk |
| `map` | `renderProducts` | mengubah array produk menjadi array string HTML |
| `forEach` | `renderProducts`, `setupActionButtons` | menjalankan aksi untuk tiap item, hasilnya tidak dipakai |
| `sort` | (belum dipakai) | kalau nanti dipakai, ingat array asli ikut terurut |
| `reduce` | Level 6 | menghasilkan satu angka (total) |

#### 📌 Learning Note: cek pemahaman method array

**Pertanyaan:** dari `map`, `splice`, `find` — mana yang mengubah array asli, mana yang membuat array baru, mana yang mengembalikan satu object?

**Jawaban user:** `splice` mengubah array asli, `find` mengembalikan satu object, `map` membuat array baru. **Benar semua.**

**Ringkasan:**

| Method | Kelompok | Contoh hasil |
|---|---|---|
| `splice` | mengubah array asli | array asli terpotong, return array item yang dibuang |
| `map` | membuat array baru | `[1,2].map(n => n*2)` → `[2,4]` |
| `find` | mengembalikan satu item | `{ id: 2, ... }` atau `undefined` |

**Kesalahan umum**
- Mengira `filter`/`map` mengubah array asli, lalu bingung kenapa data tidak berubah.
- Mengira `sort`/`reverse` aman, padahal data asli ikut berubah.
- Menyimpan hasil `forEach` atau `push` dengan harapan mendapat array.
- Mengira `const` membuat array tidak bisa diubah. `const arr = [1]; arr.push(2);` tetap boleh — yang dilarang hanya `arr = [...]`.
- Tertukar `slice` (memotong **salinan**, array asli aman) dengan `splice` (memotong **array asli**).

---

## E. Understanding the Application Flow

### Prinsip utama: data adalah sumber kebenaran

Ini adalah **konsep paling penting** di Stockify. Pahami ini dan semua TODO akan terasa masuk akal.

```
┌──────────────────┐      renderProducts()     ┌──────────────────┐
│  products (array)│ ────────────────────────▶ │  Tabel di layar  │
│  = DATA          │                           │  = TAMPILAN      │
└──────────────────┘                           └──────────────────┘
         ▲
         │ add / delete / edit mengubah DATA,
         │ lalu memanggil render ulang
```

- **Tampilan adalah cerminan data.** Kita tidak pernah mengedit tabel secara langsung.
- Untuk menambah, menghapus, atau mengubah produk, kita **mengubah array `products`**, lalu **menggambar ulang** tabel dari array tersebut.
- Keuntungannya: tampilan dan data selalu sinkron, dan hanya ada satu function (`renderProducts`) yang mengurus tabel.

### Alur 1: Menampilkan produk (Level 1)

```
Halaman dibuka
   │
   ▼
script.js dijalankan (berkat defer, HTML sudah siap)
   │
   ▼
PROGRAM START: renderProducts(products)
   │
   ▼
Kosongkan tbody ──▶ forEach produk ──▶ getStockStatus(stock)
                                        │
                                        ▼
                            buat <tr> dengan template literal
                                        │
                                        ▼
                                tbody.innerHTML += ...
   │
   ▼
Tabel tampil di layar
```

### Alur 2: Menambah produk (Level 2)

```
Klik "Add Product" ──▶ openProductModal() ──▶ modal tampil
   │
Pengguna mengisi form, klik "Save Product"
   │
   ▼
Event "submit" ──▶ handleFormSubmit(event)
   │
   ├─ event.preventDefault()        (halaman tidak reload)
   ├─ getFormData()                 (input → object)
   ├─ validateProduct(data)         (cek error)
   │     ├─ ada error → tampilkan pesan, STOP
   │     └─ valid ↓
   ├─ addProduct(data)
   │     ├─ buat object baru + id
   │     ├─ products.push(...)      (DATA berubah)
   │     ├─ renderProducts(...)     (TAMPILAN diperbarui)
   │     └─ showToast(...)
   └─ closeProductModal()
```

### Alur 3: Menghapus produk (Level 3)

```
Klik "Delete" di salah satu baris
   │  (tombol membawa data-id="4")
   ▼
listener dari setupActionButtons() ──▶ Number(button.dataset.id) = 4
   │
   ▼
openDeleteConfirm(4)
   ├─ productIdToDelete = 4         (ingat ID-nya)
   ├─ find() → ambil nama produk
   └─ tampilkan dialog konfirmasi
   │
Klik "Delete" di dialog
   │
   ▼
deleteProduct(productIdToDelete)
   ├─ products = products.filter(id !== 4)   (DATA berubah)
   └─ renderProducts(...)                    (TAMPILAN diperbarui)
   │
   ▼
closeDeleteConfirm()
```

> **Kenapa butuh variabel `productIdToDelete`?** Karena ada dua klik terpisah: klik pertama di baris tabel, klik kedua di dialog. Tombol di dialog tidak tahu produk mana yang dipilih, jadi ID-nya harus "diingat" di sebuah variabel di antara dua klik tersebut.

### Alur 4: Mengedit produk (Level 4)

```
Klik "Edit" (data-id="2")
   │
   ▼
openEditModal(2)
   ├─ find() → produk id 2
   ├─ isi semua input dengan data lama
   ├─ editingProductId = 2           (mode EDIT)
   ├─ ubah judul & teks tombol
   └─ buka modal
   │
Pengguna mengubah data, klik "Update Product"
   │
   ▼
handleFormSubmit(event)
   ├─ getFormData(), validateProduct()
   ├─ editingProductId !== null ?
   │     ├─ YA    → updateProduct(2, data)
   │     └─ TIDAK → addProduct(data)
   └─ closeProductModal()  → editingProductId = null (kembali ke mode ADD)
```

> Satu form dipakai untuk dua tugas. `editingProductId` adalah "saklar" yang menentukan mode form.

### Alur 5: Search & filter (Level 5)

```
Pengguna mengetik "mouse" / memilih kategori
   │
   ▼
event "input" / "change" ──▶ applyFilters()
   │
   ├─ keyword  = "mouse"
   ├─ category = "all"
   ├─ hasil = products.filter(cocokNama && cocokKategori)
   ├─ renderProducts(hasil)        ← function yang SAMA dengan Level 1
   └─ updateResultInfo(hasil.length)
```

> `products` **tidak berubah** saat mencari. Kita hanya menampilkan sebagian datanya. Itu sebabnya hasil filter disimpan di variabel baru, bukan di `products`.

### Alur 6: Statistik (Level 6)

```
Data berubah (start / add / delete / update)
   │
   ▼
updateStats()
   ├─ products.length                 → Total Products
   ├─ calculateTotalStock()   reduce  → Total Stock
   ├─ countLowStock()         filter  → Low Stock
   └─ calculateInventoryValue() reduce→ Inventory Value
```

### Alur 7: localStorage (Level 7)

```
Halaman dibuka
   │
   ▼
loadProducts()
   ├─ getItem(STORAGE_KEY)
   ├─ null?   → pakai dummy data
   └─ ada?    → products = JSON.parse(...)
   │
   ▼
render & stats

Setiap data berubah ──▶ saveProducts() ──▶ setItem(STORAGE_KEY, JSON.stringify(products))
```

### Gambaran akhir: satu function "refresh"

Setelah Level 7, setiap kali data berubah, langkahnya selalu sama:

```
ubah products → simpan (saveProducts) → tampilkan (applyFilters) → hitung (updateStats)
```

Karena urutan ini berulang di `addProduct`, `deleteProduct`, dan `updateProduct`, pada tahap refactoring langkah tersebut dibungkus menjadi satu function bernama `refreshUI()`. Detailnya ada di [Refactoring: `refreshUI()`](#refactoring-refreshui).

Pada tahap yang sama, komentar panduan di `script.js` dihapus dan diringkas; penjelasan lengkapnya dipindahkan ke README bagian ini.

### Peta kode `script.js` (setelah rapi)

Komentar di `script.js` sengaja dibuat singkat supaya file enak dibaca. Detailnya ada di tabel ini.

| Bagian | Isi utama | Tanggung jawab |
|---|---|---|
| 1. Data & konstanta | `products`, `LOW_STOCK_LIMIT`, `STORAGE_KEY` | Sumber data dan pengaturan tetap |
| 2. State | `productIdToDelete`, `editingProductId` | Mengingat dialog hapus & mode form |
| 3. DOM selectors | semua `querySelector` | Ambil elemen sekali, pakai berkali-kali |
| 4. Helper | `formatCurrency()`, `showToast()` | Tugas kecil yang dipakai di banyak tempat |
| 5. Tampilan produk | `getStockStatus()`, `renderProducts()` | Mengubah data menjadi baris tabel |
| 6. Tambah produk | `openProductModal()`, `getFormData()`, `validateProduct()`, `addProduct()`, `handleFormSubmit()` | Alur form Add |
| 7. Hapus produk | `setupActionButtons()`, `openDeleteConfirm()`, `deleteProduct()` | Tombol baris & dialog hapus |
| 8. Edit produk | `openEditModal()`, `updateProduct()` | Isi form dari data lama, lalu simpan |
| 9. Cari & filter | `applyFilters()`, `updateResultInfo()` | Menyaring data dan menampilkan jumlah hasil |
| 10. Statistik | `calculateTotalStock()`, `calculateInventoryValue()`, `countLowStock()`, `updateStats()` | Menghitung ringkasan dashboard |
| 11. localStorage | `saveProducts()`, `loadProducts()` | Menyimpan & memuat data |
| 12. Refresh UI | `refreshUI()` | Membungkus simpan + render + statistik |
| 13. Event listeners | `addEventListener` | Menghubungkan aksi user ke function |
| 14. Program start | `loadProducts()`, `refreshUI()` | Urutan saat halaman pertama dibuka |

### Urutan yang wajib diingat

**Saat halaman dibuka (hanya sekali):**

```
loadProducts()  →  refreshUI()
                     ├─ saveProducts()
                     ├─ applyFilters()
                     └─ updateStats()
```

`loadProducts()` harus paling awal. Kalau ditaruh setelah `applyFilters()`, tabel terlanjur digambar dengan dummy data dan tidak digambar ulang.

**Setiap data berubah (add / delete / update):**

```
ubah products  →  refreshUI()
                     ├─ saveProducts()
                     ├─ applyFilters()
                     └─ updateStats()
```

- `refreshUI()` dipanggil **setelah** `products` diubah. Kalau dipanggil sebelum `push`/`filter`/`map`, yang tersimpan masih data lama.
- Di dalamnya: `saveProducts()` menyimpan data terbaru, `applyFilters()` menggambar ulang tabel sesuai pencarian/filter aktif, dan `updateStats()` memperbarui kartu statistik.
- `applyFilters()` (bukan `renderProducts(products)`) dipakai supaya pencarian/filter yang sedang aktif tetap diterapkan.

**Saat user berinteraksi:**

| Aksi user | Event | Function yang jalan |
|---|---|---|
| Klik "Add Product" | `click` | `openProductModal()` |
| Submit form | `submit` | `handleFormSubmit()` → `addProduct()` / `updateProduct()` |
| Klik Edit di baris | `click` | `openEditModal()` |
| Klik Delete di baris | `click` | `openDeleteConfirm()` |
| Konfirmasi hapus | `click` | `deleteProduct()` + `closeDeleteConfirm()` |
| Mengetik di search | `input` | `applyFilters()` |
| Ganti kategori | `change` | `applyFilters()` |

### Refactoring: `refreshUI()`

**Kode saat ini:**

```javascript
// Bagian 12
function refreshUI() {
  // loadProducts() sengaja TIDAK dipanggil di sini.
  saveProducts();
  applyFilters();
  updateStats();
}

// Contoh pemakaian di addProduct
products.push(newObject);
// applyFilters();   ← kode lama, sekarang dikomentari
// updateStats();    ← kode lama, sekarang dikomentari
// saveProducts();   ← kode lama, sekarang dikomentari
refreshUI();
showToast("Product added successfully");
```

**Cara kerja**
1. `saveProducts()` menyimpan `products` terbaru ke localStorage.
2. `applyFilters()` menggambar ulang tabel sesuai pencarian & filter.
3. `updateStats()` memperbarui kartu statistik.

**Kenapa dipakai di CRUD?**

Sebelumnya `addProduct`, `deleteProduct`, dan `updateProduct` masing-masing menulis tiga pemanggilan yang sama (`applyFilters`, `updateStats`, `saveProducts`). Setelah refactoring, cukup satu `refreshUI()`. Kode lama tetap disimpan sebagai komentar di `script.js` supaya perubahannya bisa dibandingkan.

**Kenapa `saveProducts()` boleh jalan sebelum `applyFilters()`?**

`applyFilters()` hanya **membaca** `products` untuk menggambar tabel; ia tidak mengubah array. Jadi urutan simpan vs gambar tidak memengaruhi isi localStorage. Yang menentukan isi localStorage adalah kondisi `products` saat `saveProducts()` dipanggil.

**Kenapa `loadProducts()` tidak boleh dimasukkan?**

`loadProducts()` **mengganti** `products` dengan isi localStorage. Kalau `refreshUI()` dipanggil setelah data berubah dan di dalamnya ada `loadProducts()`, perubahan tadi akan tertimpa data lama sebelum sempat disimpan.

Hasil simulasi dengan `loadProducts()` di dalam `refreshUI()`:

```
products.push({ id: 999, ... })
refreshUI()   // loadProducts() -> products kembali 8 -> saveProducts() menyimpan 8
produk id 999 masih ada? false
```

**Catatan**
- Karena Program Start memanggil `refreshUI()` yang berisi `saveProducts()`, saat pertama kali dibuka (storage kosong) 8 dummy langsung tersimpan ke localStorage. Ini bukan error, tetapi mengubah perilaku: storage tidak lagi kosong sampai user mengubah data.
- `refreshUI()` sekarang dipakai di Program Start dan di ketiga function CRUD.

---

## F. TODO Learning Guide

> **Status:** semua level 1–7 sudah selesai. Bagian ini sekarang berfungsi sebagai panduan review: target tiap level, materi yang dipakai, dan hasil yang diharapkan.

### Level 1 — Display Products

| TODO | Yang dikerjakan | Materi | Lokasi |
|---|---|---|---|
| 1.1 | `getStockStatus(stock)` | if/else, return, object | script.js bagian 5 |
| 1.2 | `renderProducts(productList)` | forEach, template literal, innerHTML, property access | script.js bagian 5 |
| 1.3 | Panggil `renderProducts(products)` | memanggil function | PROGRAM START |

**Clue untuk memulai:** kerjakan TODO 1.1 dan tes dengan `console.log` sebelum menyentuh tabel. Untuk TODO 1.2, mulai dengan `console.log(product.name)` di dalam `forEach` untuk memastikan perulangannya berjalan, baru buat HTML-nya.

**Hasil yang diharapkan:** tabel menampilkan 8 produk dengan harga format Rupiah dan badge berwarna. Keyboard 12 berstatus *In Stock*, USB-C Hub 6 berstatus *Low Stock*, dan Gel Pen 0 berstatus *Out of Stock*.

### Level 2 — Add Products

| TODO | Yang dikerjakan | Materi |
|---|---|---|
| 2.1 | `openProductModal()` | classList.add |
| 2.2 | `closeProductModal()` | classList.remove, form.reset, hidden |
| 2.3 | Listener tombol buka/tutup modal | addEventListener |
| 2.4 | `getFormData()` | .value, Number(), trim(), return object |
| 2.5 | `validateProduct(data)` | if, truthy/falsy, return |
| 2.6 | `addProduct(data)` | object, push, Date.now() |
| 2.7 | `handleFormSubmit(event)` | preventDefault, memanggil function, return |
| 2.8 | Listener submit form | event "submit" |

**Clue untuk memulai:** buat modal bisa dibuka dan ditutup dulu (2.1 → 2.3) sebelum memikirkan data.

**Hasil yang diharapkan:** modal terbuka dan tertutup dengan benar. Form kosong menampilkan pesan error merah. Form valid menambahkan baris baru, menampilkan toast, lalu menutup modal.

### Level 3 — Delete Products

| TODO | Yang dikerjakan | Materi |
|---|---|---|
| 3.1 | Panggil `setupActionButtons()` di akhir `renderProducts` | urutan eksekusi |
| 3.2 | `setupActionButtons()` | querySelectorAll, forEach, dataset, Number() |
| 3.3 | `openDeleteConfirm(id)` | state, find(), textContent |
| 3.4 | `closeDeleteConfirm()` | classList, reset state |
| 3.5 | `deleteProduct(id)` | filter(), assign ulang array |
| 3.6 | Listener tombol dialog | anonymous function |

**Clue untuk memulai:** di TODO 3.2, cukup `console.log(id)` saat tombol Delete diklik. Kalau ID yang benar muncul, separuh pekerjaan sudah selesai.

**Hasil yang diharapkan:** klik Delete menampilkan dialog dengan nama produk. Cancel menutup dialog. Delete menghapus baris dan menampilkan toast.

### Level 4 — Edit Products

| TODO | Yang dikerjakan | Materi |
|---|---|---|
| 4.1 | `openEditModal(id)` | find(), mengisi .value, textContent |
| 4.2 | `updateProduct(id, data)` | object modification ATAU map + spread |
| 4.3 | Mode Add/Edit di `handleFormSubmit` | if/else, state |
| 4.4 | Reset mode di `closeProductModal` | state |
| 4.5 | Listener tombol Edit | querySelectorAll, dataset |

**Clue untuk memulai:** perhatikan bahwa `editingProductId` adalah satu-satunya hal yang membedakan mode Add dan Edit.

**Hasil yang diharapkan:** klik Edit membuka modal berjudul "Edit Product" dengan data terisi. Update mengubah baris yang benar. Setelah itu, klik Add Product kembali membuka form kosong berjudul "Add Product".

### Level 5 — Search and Filter

| TODO | Yang dikerjakan | Materi |
|---|---|---|
| 5.1 | `applyFilters()` | filter, includes, toLowerCase, && |
| 5.2 | `updateResultInfo(count)` | textContent, hidden, template literal |
| 5.3 | Listener search & filter | event "input", "change" |
| 5.4 | Ganti pemanggilan awal dengan `applyFilters()` | refactor kecil |

**Clue untuk memulai:** buat pencarian nama saja dulu, lalu tambahkan kategori setelah pencarian berhasil.

**Hasil yang diharapkan:** mengetik "mouse" hanya menampilkan Wireless Mouse. Kategori "Stationery" menampilkan 2 produk. Kata kunci yang tidak ada menampilkan empty state "No products found".

### Level 6 — Dashboard Statistics

| TODO | Yang dikerjakan | Materi |
|---|---|---|
| 6.1 | `calculateTotalStock()` | reduce |
| 6.2 | `calculateInventoryValue()` | reduce, perkalian |
| 6.3 | `countLowStock()` | filter + length |
| 6.4 | `updateStats()` | textContent, formatCurrency |
| 6.5 | Panggil `updateStats()` di tempat yang tepat | alur data |

**Clue untuk memulai:** pelajari [reduce()](#25-reduce) dulu. Tulis versi `forEach`-nya sebagai pembanding jika bingung.

**Hasil yang diharapkan (dengan dummy data awal):**
Total Products = **8**, Total Stock = **203**, Low Stock = **4**. Angka-angka ini berubah otomatis setelah add, delete, atau edit.

> Hitung sendiri nilai Inventory Value yang seharusnya muncul (jumlahkan harga × stok untuk 8 produk), lalu cocokkan dengan hasil kodemu. Ini cara yang baik untuk memastikan logikamu benar.

### Level 7 — localStorage

| TODO | Yang dikerjakan | Materi |
|---|---|---|
| 7.1 | `saveProducts()` | setItem, JSON.stringify |
| 7.2 | `loadProducts()` | getItem, null check, JSON.parse |
| 7.3 | Panggil `loadProducts()` paling awal & `saveProducts()` setiap data berubah | urutan eksekusi |

**Clue untuk memulai:** setelah `saveProducts()` selesai, cek tab **Application → Local Storage** di DevTools. Pastikan datanya muncul sebelum mengerjakan `loadProducts()`.

**Hasil yang diharapkan:** tambahkan, hapus, atau edit produk, lalu refresh. Semua perubahan tetap ada. Hapus key `stockify-products` di DevTools lalu refresh, maka data kembali ke 8 produk awal.

### Checklist Progres

- [x] Level 1 — Display Products
- [x] Level 2 — Add Products
- [x] Level 3 — Delete Products
- [x] Level 4 — Edit Products
- [x] Level 5 — Search and Filter
- [x] Level 6 — Dashboard Statistics
- [x] Level 7 — localStorage
- [x] Refactoring — `refreshUI()`
- [x] Bonus — Tutup modal dengan klik overlay & tombol Escape

---

## G. Documentation Maintenance

README ini adalah dokumen hidup. Aturannya:

1. **Setiap TODO selesai**, README diperbarui di bagian **"H. Implementation Notes"** yang berisi:
   - Kode **asli** yang kamu tulis (bukan contoh).
   - Penjelasan setiap function yang sudah selesai: tujuan, cara kerja langkah demi langkah, method yang dipakai, dan alasan memilihnya.
   - Alur kerja fitur tersebut.
2. **Tandai TODO yang sudah selesai** di Checklist Progres (bagian F), di tabel fitur (bagian A), dan di komentar PROGRES di atas `script.js`.
3. **Tidak mendokumentasikan implementasi yang belum dikerjakan.** Bagian D berisi *materi*, bukan kode Stockify yang sudah jadi.
4. Jika sebuah function berubah saat refactoring, penjelasannya juga diperbarui.
5. Seluruh dokumentasi ditulis dalam Bahasa Indonesia.

> **Tips belajar:** coba tulis sendiri dulu penjelasan untuk setiap function yang kamu selesaikan, dengan kata-katamu sendiri, sebelum dirapikan. Jika kamu bisa menjelaskannya, berarti kamu benar-benar paham.

---

## H. Implementation Notes

Bagian ini berisi **kode asli Stockify yang sudah selesai dikerjakan**, beserta penjelasannya. Hanya TODO yang benar-benar sudah selesai yang ditulis di sini.

### Progres TODO

| TODO | Function | Status |
|---|---|---|
| 1.1 | `getStockStatus(stock)` | ✅ Selesai |
| 1.2 | `renderProducts(productList)` | ✅ Selesai |
| 1.3 | Pemanggilan `renderProducts(products)` | ✅ Selesai |
| 2.1 | `openProductModal()` | ✅ Selesai |
| 2.2 | `closeProductModal()` | ✅ Selesai |
| 2.3 | Listener tombol buka/tutup modal | ✅ Selesai |
| 2.4 | `getFormData()` | ✅ Selesai |
| 2.5 | `validateProduct(data)` | ✅ Selesai |
| 2.6 | `addProduct(data)` | ✅ Selesai |
| 2.7 | `handleFormSubmit(event)` | ✅ Selesai |
| 2.8 | Listener `"submit"` pada form | ✅ Selesai |
| 3.1 | `setupActionButtons()` dipanggil di akhir `renderProducts` | ✅ Selesai |
| 3.2 | `setupActionButtons()` | ✅ Selesai |
| 3.3 | `openDeleteConfirm(id)` | ✅ Selesai |
| 3.4 | `closeDeleteConfirm()` | ✅ Selesai |
| 3.5 | `deleteProduct(id)` | ✅ Selesai |
| 3.6 | Listener tombol dialog | ✅ Selesai |
| 4.1 | `openEditModal(id)` | ✅ Selesai |
| 4.2 | `updateProduct(id, data)` | ✅ Selesai |
| 4.3 | Mode Add/Edit di `handleFormSubmit` | ✅ Selesai |
| 4.4 | Reset mode di `closeProductModal` | ✅ Selesai |
| 4.5 | Listener tombol Edit | ✅ Selesai |
| 5.1 | `applyFilters()` | ✅ Selesai |
| 5.2 | `updateResultInfo(count)` | ✅ Selesai |
| 5.3 | Listener search & filter | ✅ Selesai |
| 5.4 | Pemanggilan awal `applyFilters()` | ✅ Selesai |
| 6.1 | `calculateTotalStock()` | ✅ Selesai |
| 6.2 | `calculateInventoryValue()` | ✅ Selesai |
| 6.3 | `countLowStock()` | ✅ Selesai |
| 6.4 | `updateStats()` | ✅ Selesai |
| 6.5 | `applyFilters()` + `updateStats()` setelah data berubah | ✅ Selesai |
| 7.1 | `saveProducts()` | ✅ Selesai |
| 7.2 | `loadProducts()` | ✅ Selesai |
| 7.3 | Pemanggilan `loadProducts()` & `saveProducts()` | ✅ Selesai |
| — | Refactoring `refreshUI()` | ✅ Selesai |
| — | Bonus: tutup modal (overlay + Escape) | ✅ Selesai |

---

### TODO 1.1 — `getStockStatus(stock)`

**Lokasi:** `js/script.js`, bagian 5 (Level 1)

**Tujuan:** menentukan status stok sebuah produk (In Stock / Low Stock / Out of Stock) beserta warna badge-nya.

**Kode**
```javascript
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
```

**Cara kerja langkah demi langkah**
1. Function menerima satu parameter `stock`, yaitu jumlah stok sebuah produk (number).
2. **Cek pertama:** apakah `stock === 0`? Jika ya, return object "Out of Stock" dan function langsung berhenti.
3. **Cek kedua** (hanya dijalankan jika cek pertama gagal): apakah `stock <= LOW_STOCK_LIMIT` (10)? Jika ya, return object "Low Stock".
4. **Jika keduanya gagal**, berarti stok di atas 10, jadi return object "In Stock".

**Mengapa urutannya begitu?**
Angka 0 memenuhi **kedua** syarat (0 === 0 dan 0 <= 10). `if / else if` berhenti di syarat pertama yang benar. Jika `<= LOW_STOCK_LIMIT` dicek lebih dulu, stok 0 akan salah berlabel "Low Stock". Jadi syarat yang **paling khusus** (tepat 0) harus dicek paling awal.

**Mengapa memakai `LOW_STOCK_LIMIT`, bukan angka 10 langsung?**
Batas stok rendah juga dipakai di tempat lain (statistik Low Stock di Level 6). Dengan satu konstanta, cukup ubah satu baris jika batasnya ingin diganti, dan semua bagian ikut menyesuaikan.

**Hasil tes**
```javascript
getStockStatus(0);   // { label: "Out of Stock", className: "badge-danger" }
getStockStatus(5);   // { label: "Low Stock",    className: "badge-warning" }
getStockStatus(50);  // { label: "In Stock",     className: "badge-success" }
```

#### 📌 Learning Note: kenapa me-return object, bukan string?

**Masalahnya:** `return` hanya bisa mengirim **satu nilai**. Padahal untuk menampilkan badge, kita butuh **dua informasi**:

| Informasi | Contoh | Dipakai untuk |
|---|---|---|
| Teks badge | `"Low Stock"` | Isi yang **dibaca** pengguna |
| Class CSS | `"badge-warning"` | **Warna** badge (diatur CSS) |

**Solusinya:** bungkus dua informasi itu ke dalam **satu object**. Object tetap dihitung "satu nilai", tetapi di dalamnya ada banyak property. Ibaratnya, kita mengirim satu kotak paket berisi dua barang.

**Bandingkan dengan cara lain yang lebih buruk:**

*Cara A: dua function terpisah*
```javascript
function getStockLabel(stock) {
  if (stock === 0) { return "Out of Stock"; }
  else if (stock <= LOW_STOCK_LIMIT) { return "Low Stock"; }
  else { return "In Stock"; }
}

function getStockClass(stock) {
  if (stock === 0) { return "badge-danger"; }
  else if (stock <= LOW_STOCK_LIMIT) { return "badge-warning"; }
  else { return "badge-success"; }
}
```
Kedua function menulis **logika if/else yang sama persis dua kali**. Kalau suatu hari aturannya berubah (misalnya ditambah status "Overstock"), kamu harus ingat mengubah dua tempat. Lupa satu, maka label dan warnanya tidak cocok lagi.

*Cara B: return string saja, lalu cek lagi*
```javascript
const label = getStockStatus(stock); // "Low Stock"
let className;
if (label === "Low Stock") { className = "badge-warning"; }
// ... if lagi untuk status lain
```
Ini juga mengulang pengecekan. Selain itu, salah ketik `"Low stock"` (s kecil) bisa membuat warnanya hilang tanpa error.

**Dengan object**, keputusan "stok ini statusnya apa" hanya dibuat **di satu tempat**, dan teks serta warnanya selalu **satu paket**, jadi tidak mungkin tertukar.

**Cara memakai hasilnya**
```javascript
const status = getStockStatus(6);

console.log(status);           // { label: "Low Stock", className: "badge-warning" }
console.log(status.label);     // "Low Stock"
console.log(status.className); // "badge-warning"
```
1. Hasil function (object) disimpan ke variabel `status`.
2. Isi object diambil dengan **dot notation**: `status.label` dan `status.className`.

Di TODO 1.2, kedua nilai ini akan dimasukkan ke HTML badge:
```html
<span class="badge ???">???</span>
```
`className` mengisi atribut `class` (menentukan warna), sedangkan `label` mengisi teks di dalam tag (yang dibaca pengguna).

> **Pola yang perlu diingat:** jika sebuah function perlu menghasilkan **beberapa informasi yang saling berhubungan**, kembalikan **object**. Pola ini akan dipakai lagi di TODO 2.4 (`getFormData()`), yang mengembalikan `name`, `category`, `price`, dan `stock` sekaligus.

---

### TODO 1.2 — `renderProducts(productList)`

**Lokasi:** `js/script.js`, bagian 5 (Level 1)

**Tujuan:** menampilkan setiap produk di dalam `productList` sebagai satu baris `<tr>` di tabel.

**Kode**
```javascript
function renderProducts(productList) {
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
```

**Cara kerja langkah demi langkah**
1. **`productTableBody.innerHTML = ""`** mengosongkan isi `<tbody>`. Function ini akan dipanggil berkali-kali (setelah add, delete, edit, dan search). Tanpa langkah ini, baris lama tetap ada dan baris baru ditambahkan di bawahnya, sehingga tabel jadi dobel.
2. **`productList.forEach((product) => { ... })`** mengulang setiap produk. Di setiap putaran, `product` berisi satu object produk.
3. **`const statusStock = getStockStatus(product.stock)`** memanggil function TODO 1.1 dengan **angka stok** produk tersebut, lalu menyimpan object hasilnya (`{ label, className }`) ke variabel. Karena ditulis di dalam `forEach`, setiap produk mendapat `statusStock` miliknya sendiri.
4. **`productTableBody.innerHTML += \`...\``** membuat satu baris HTML dengan template literal, lalu **menambahkannya** ke isi tabel. Operator `+=` menambah tanpa menghapus baris sebelumnya. Kalau memakai `=`, hanya baris terakhir yang tersisa.
5. Di dalam template, setiap `${...}` diganti dengan nilai sebenarnya:
   - `${product.name}`, `${product.category}`, `${product.stock}`, `${product.id}` diisi dengan property object produk.
   - `${formatCurrency(product.price)}` adalah **pemanggilan function** di dalam template. Angka `450000` diubah menjadi teks `Rp 450.000`.
   - `${statusStock.className}` mengisi class badge (warna), dan `${statusStock.label}` mengisi teks badge.
   - `data-id="${product.id}"` menempelkan ID produk ke tombol Edit dan Delete. Atribut ini **belum dipakai** sekarang, tetapi akan dibaca di Level 3 dan 4 (lihat [D.30](#30-data-attribute-dan-dataset)).
6. **`setupActionButtons()`** dipanggil di akhir (TODO 3.1). Saat ini isinya masih kosong, sehingga belum melakukan apa-apa.

**Mengapa memakai parameter `productList`, bukan langsung `products`?**
Supaya function ini bisa menampilkan **daftar apa pun**. Sekarang yang dikirim adalah semua produk. Di Level 5, yang dikirim adalah **hasil pencarian**. Satu function bisa dipakai untuk dua kebutuhan.

**Arrow function:** `(product) => { ... }` sama artinya dengan `function (product) { ... }`. Keduanya boleh dipakai.

---

### TODO 1.3 — Memanggil `renderProducts`

**Lokasi:** `js/script.js`, bagian 13 (PROGRAM START)

```javascript
renderProducts(products);
```

**Penjelasan**
- Membuat function **tidak sama** dengan menjalankannya. Function `renderProducts` baru bekerja saat **dipanggil**.
- Baris ini berada di bagian paling bawah file, **di luar** function mana pun. Akibatnya, baris ini langsung dijalankan saat browser selesai membaca `script.js`, yaitu ketika halaman dibuka.
- Argumennya adalah `products` (array dummy data), yang masuk ke parameter `productList`.

**Urutan eksekusi saat halaman dibuka**
```
Browser membaca script.js dari atas ke bawah
  ├─ membuat data products, konstanta, state
  ├─ mengambil elemen DOM (querySelector)
  ├─ MENDAFTARKAN semua function (belum dijalankan)
  └─ renderProducts(products)  ← baris pertama yang benar-benar "bekerja"
        └─ forEach → getStockStatus → innerHTML += ...
              └─ tabel tampil di layar
```

#### 📌 Learning Note: bug yang diam-diam (`getStockStatus(product)` vs `getStockStatus(product.stock)`)

Di percobaan pertama, kodenya adalah `getStockStatus(produk)`, yaitu mengirim **seluruh object**. Apa yang terjadi di dalam function?

```javascript
// stock sekarang berisi { id: 7, name: "Gel Pen Set", ..., stock: 0 }

if (stock === 0)                  // object === 0  → false (object bukan angka)
else if (stock <= LOW_STOCK_LIMIT) // object <= 10 → false (object tidak bisa dibandingkan dengan angka)
else                              // → masuk ke sini
```

1. **`object === 0`** bernilai `false`. `===` membandingkan **nilai dan tipe**, dan object jelas bukan number.
2. **`object <= 10`** juga `false`. Saat object dibandingkan dengan angka, JavaScript mencoba mengubahnya menjadi angka, dan hasilnya `NaN` (*Not a Number*). Perbandingan apa pun dengan `NaN` selalu `false`.
3. Karena dua syarat gagal, semua produk masuk ke `else`. **Semua badge menjadi "In Stock"**, termasuk Gel Pen yang stoknya 0.

**Bagian paling berbahaya:** tidak ada error merah sama sekali di Console. Program tetap "jalan", tetapi hasilnya salah. Bug seperti ini disebut **silent bug**.

**Pelajaran:**
- Perhatikan **tipe data** yang dibutuhkan parameter. `getStockStatus(stock)` membutuhkan number, jadi kirim `product.stock`, bukan `product`.
- Kode tanpa error belum tentu benar. Selalu cek **hasilnya**, misalnya apakah produk berstok 0 benar-benar menampilkan "Out of Stock".

---

### TODO 2.1 — `openProductModal()`

**Lokasi:** `js/script.js`, bagian 6 (Level 2)

**Tujuan:** menampilkan modal form Add Product.

**Kode**
```javascript
function openProductModal() {
  productModal.classList.add("is-open");
}
```

**Cara kerja**
1. `productModal` adalah elemen `<div class="modal-overlay" id="product-modal">` yang sudah diambil di bagian 3 (DOM SELECTORS).
2. `classList.add("is-open")` menambahkan class `is-open` ke elemen itu.
3. CSS bagian 13 sudah mengatur: `.modal-overlay` tersembunyi (`opacity: 0`, `visibility: hidden`), sedangkan `.modal-overlay.is-open` terlihat. Jadi JavaScript **tidak mengubah style** sama sekali — cukup menambah class, dan CSS yang mengurus tampilannya.

> Ini pola yang dipakai terus di project ini: **JS mengatur kapan, CSS mengatur bagaimana.**

---

### TODO 2.2 — `closeProductModal()`

**Lokasi:** `js/script.js`, bagian 6 (Level 2)

**Tujuan:** menyembunyikan modal dan mengosongkan form.

**Kode**
```javascript
function closeProductModal() {
  productModal.classList.remove("is-open");
  productForm.reset();
  formError.hidden = true;
}
```

**Cara kerja langkah demi langkah**
1. `classList.remove("is-open")` — kebalikan dari 2.1, class dihapus sehingga modal kembali tersembunyi.
2. `productForm.reset()` — mengosongkan **semua** input di dalam form sekaligus (name, category, price, stock). Tanpa ini, data lama masih tertinggal saat modal dibuka lagi.
3. `formError.hidden = true` — menyembunyikan pesan error merah dari percobaan submit sebelumnya, supaya modal berikutnya terbuka dalam keadaan bersih.

**Kenapa ketiganya digabung dalam satu function?**
Karena "menutup modal" selalu berarti tiga hal itu. Function ini nanti dipanggil dari **tiga tempat**: tombol ×, tombol Cancel, dan setelah form berhasil disimpan (TODO 2.7). Kalau logikanya ditulis ulang di tiap tempat, cepat atau lambat salah satunya ketinggalan.

> **Catatan:** function ini belum mengembalikan mode form ke "Add". `editingProductId`, judul modal, dan teks tombol submit akan di-reset di **TODO 4.4** saat Level 4.

---

### TODO 2.3 — Listener tombol buka & tutup modal

**Lokasi:** `js/script.js`, bagian 12 (EVENT LISTENERS)

**Kode**
```javascript
addProductButton.addEventListener("click", openProductModal);
closeModalButton.addEventListener("click", closeProductModal);
cancelModalButton.addEventListener("click", closeProductModal);
```

**Cara kerja**
- Ketiga baris ini dijalankan **sekali**, saat halaman dibuka. Tugasnya hanya **memasang kabel**: "kalau tombol ini diklik, jalankan function itu".
- `addProductButton` (tombol Add Product) → `openProductModal`.
- `closeModalButton` (tombol ×) dan `cancelModalButton` (tombol Cancel) → `closeProductModal`. Dua tombol berbeda, satu function yang sama.

**Alur saat pengguna klik Add Product**
```
klik #add-product-btn
   │
   ▼
browser memanggil openProductModal()
   │
   ▼
productModal.classList.add("is-open")
   │
   ▼
CSS menampilkan modal
```

#### 📌 Learning Note: kenapa tanpa `()` — dan apa yang terjadi kalau pakai `()`

Ini kesalahan yang sempat terjadi di TODO 2.3, dan gejalanya menarik karena **tidak ada error sama sekali**.

```javascript
// ✅ BENAR: mengirim function-nya, browser memanggilnya NANTI saat klik
addProductButton.addEventListener("click", openProductModal);

// ❌ SALAH: function dijalankan SEKARANG, saat halaman dibuka
addProductButton.addEventListener("click", openProductModal());
```

**Kenapa beda?** Tanda `()` berarti **"jalankan function ini sekarang"**. Tanpa `()`, yang ditulis hanyalah **nama function**-nya — seperti menyebut alamat rumah, bukan langsung masuk ke rumah.

**Apa yang sebenarnya terjadi pada versi salah:**

| Waktu | Yang terjadi |
|---|---|
| Halaman dibuka | `openProductModal()` langsung dijalankan → modal **terbuka sendiri** |
| Halaman dibuka | `closeProductModal()` langsung dijalankan (dua kali) → modal langsung tertutup lagi |
| Halaman dibuka | `addEventListener("click", undefined)` dipasang — karena function tadi tidak me-return apa pun |
| Tombol diklik | Tidak terjadi apa-apa, karena listener-nya `undefined` |

Hasilnya: modal sempat berkedip terbuka lalu tertutup saat halaman dimuat, dan **klik tombol sama sekali tidak bereaksi** — tanpa satu pun pesan error di Console. Ini contoh **silent bug** kedua di project ini (yang pertama: `getStockStatus(product)` di TODO 1.2).

**Cara mengingatnya:** `addEventListener` butuh **function**, bukan **hasil function**. Analoginya seperti menyerahkan **nomor telepon** ke teman ("telepon nanti kalau perlu"), bukan **memanggil orangnya sekarang lalu menyerahkan hasil obrolannya**.

> Pola ini akan muncul lagi di TODO 2.8 (`"submit"`), 3.6 (tombol dialog), dan 5.3 (search & filter). Kalau perlu mengirim argument, bungkus dengan function tanpa nama:
> ```javascript
> button.addEventListener("click", function () {
>   deleteProduct(5);
> });
> ```

---

### TODO 2.4 — `getFormData()`

**Lokasi:** `js/script.js`, bagian 6 (Level 2)

**Tujuan:** mengambil nilai dari keempat input form, lalu mengembalikannya sebagai **satu object**.

**Kode**
```javascript
function getFormData() {
  return {
    name: nameInput.value.trim(),
    category: categoryInput.value,
    price: Number(priceInput.value),
    stock: Number(stockInput.value),
  };
}
```

**Cara kerja langkah demi langkah**
1. Function ini tidak menerima parameter. Ia membaca langsung elemen input yang sudah diambil di bagian 3 (`nameInput`, `categoryInput`, `priceInput`, `stockInput`).
2. **`nameInput.value.trim()`** — `.value` mengambil isi input (selalu string), lalu `.trim()` membuang spasi di awal dan akhir. Jadi `"  Wireless Mouse  "` menjadi `"Wireless Mouse"`.
3. **`categoryInput.value`** — nilainya berasal dari `<select>`, sehingga tidak mungkin berisi spasi iseng. `trim()` tidak diperlukan.
4. **`Number(priceInput.value)`** dan **`Number(stockInput.value)`** — mengubah string menjadi number, supaya nanti bisa dibandingkan, dijumlahkan, dan dikali di Level 6.
5. **`return { ... }`** — keempat nilai dikembalikan sebagai satu object. Pemanggil function cukup menyimpan hasilnya di satu variabel, lalu mengakses `data.name`, `data.price`, dan seterusnya.

**Kenapa memakai `return`, bukan langsung menyimpan ke array?**
Karena `getFormData()` hanya bertugas **membaca form**. Urusan memasukkan ke array adalah tugas `addProduct()`. Dengan memisahkan tugas, function ini juga bisa dipakai lagi nanti untuk mode Edit (TODO 4.3), tanpa mengubah isinya.

**Hasil tes (dengan DOM tiruan)**

| Input yang diketik | Hasil object | Tipe |
|---|---|---|
| name `"  Wireless Mouse  "` | `name: "Wireless Mouse"` | string |
| category `"Electronics"` | `category: "Electronics"` | string |
| price `"150000"` | `price: 150000` | number ✅ |
| stock `"34"` | `stock: 34` | number ✅ |

> **Catatan penting:** kalau form kosong, hasilnya `price: 0` dan `stock: 0`, **bukan** `""`. Ini karena `Number("")` menghasilkan `0`. Konsekuensinya dibahas di [D.21](#21-form-input-dan-value) dan dipakai di TODO 2.5.

---

### TODO 2.5 — `validateProduct(productData)`

**Lokasi:** `js/script.js`, bagian 6 (Level 2)

**Tujuan:** memeriksa data form. Jika ada yang salah, **return pesan error**; jika semua benar, **return `""`**.

**Kode**
```javascript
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
```

**Cara kerja langkah demi langkah**
1. **`productData.name === ""`** — nama sudah di-`trim()` di `getFormData()`, jadi input berisi spasi saja pun berubah menjadi `""`. Cukup dibandingkan dengan string kosong.
2. **`productData.category === ""`** — nilai `<select>` yang belum dipilih adalah `""`.
3. **`priceInput.value === ""`** — memeriksa **string mentah** untuk tahu kolom kosong atau tidak. Ini wajib memakai `.value`, karena `productData.price` sudah menjadi number (`0`), sehingga `0 === ""` selalu `false` (lihat [D.21](#21-form-input-dan-value)).
4. **`productData.price < 0`** — memeriksa **angka** hasil konversi. Harga `-5000` ditolak.
5. **`stockInput.value === ""`** lalu **`productData.stock < 0`** — pola yang sama untuk stock.
6. **`return ""`** di baris terakhir — hanya tercapai jika **semua** pengecekan di atas gagal (artinya data valid).

**Pola "return lebih awal"**
Setiap `if` langsung `return`, sehingga function berhenti di kesalahan **pertama** yang ditemukan. Pengguna melihat satu pesan error pada satu waktu, bukan daftar panjang. Baris `return ""` hanya jalan kalau tidak ada satu pun kesalahan.

**Hasil tes (9 skenario)**

| Skenario | Hasil |
|---|---|
| Form valid lengkap | `""` ✅ |
| Name kosong | `"Product name is required."` ✅ |
| Category kosong | `"Please select a category."` ✅ |
| Price kolom kosong | `"Price must be 0 or more."` ✅ |
| Price **sengaja** `0` | `""` (lolos) ✅ |
| Price negatif `-5000` | `"Price must be 0 or more."` ✅ |
| Stock kolom kosong | `"Stock must be 0 or more."` ✅ |
| Stock **sengaja** `0` | `""` (lolos) ✅ |
| Stock negatif `-3` | `"Stock must be 0 or more."` ✅ |

#### 📌 Learning Note: kenapa cek kosong pakai `.value`, cek angka pakai `productData`

**Pertanyaan:** kenapa `productData.name === ""` aman, tetapi `productData.price === ""` tidak?

**Jawaban yang benar (inti):**
- `productData.name` **tetap string**, karena tidak melewati `Number()`. Jadi string kosong tetap `""` dan bisa dibandingkan.
- `productData.price` sudah menjadi **number** hasil `Number()`. Kolom kosong berubah menjadi `0`, dan `0 === ""` bernilai `false` karena tipenya berbeda. Akibatnya pengecekan tidak pernah jalan, dan input kosong lolos validasi.

**Kalimat kuncinya:**
> Cek **kosong** pakai string mentah (`.value`). Cek **angka** pakai number hasil konversi (`productData`).

**Bug yang sempat terjadi**
Di percobaan pertama, pengecekan ditulis `productData.price === ""`. Hasil tes menunjukkan kolom price dan stock yang kosong **lolos validasi** tanpa pesan error — silent bug lagi, karena tidak ada error di Console.

**Kesalahan lain yang sempat muncul**
Pesan error untuk stock negatif tertulis `"Price must be 0 or more."` (hasil copy-paste dari price). Fungsinya tetap berjalan, tetapi pesannya menyesatkan. Pelajaran: setelah copy-paste blok pengecekan, **selalu baca ulang teks pesannya**.

**Kenapa dua pengecekan untuk price, bukan satu?**
- Kalau hanya `priceInput.value === ""`: harga negatif lolos, karena kolomnya ada isinya.
- Kalau hanya `productData.price < 0`: kolom kosong lolos, karena `Number("")` = `0` dan `0 < 0` bernilai `false`.

Dua-duanya perlu, karena menjawab dua pertanyaan berbeda.

---

### TODO 2.6 — `addProduct(productData)`

**Lokasi:** `js/script.js`, bagian 6 (Level 2)

**Tujuan:** membuat object produk baru, memasukkannya ke array `products`, lalu memperbarui tampilan.

**Kode**
```javascript
function addProduct(productData) {
  const newObject = {
    id: Date.now(),
    name: productData.name,
    category: productData.category,
    price: productData.price,
    stock: productData.stock,
  };
  products.push(newObject);
  renderProducts(products);
  showToast("Product added successfully");
}
```

**Cara kerja langkah demi langkah**
1. **`const newObject = { ... }`** — membuat object produk baru. Object ini **belum** masuk ke array; ia hanya disimpan di variabel dulu supaya kodenya mudah dibaca.
2. **`id: Date.now()`** — memberi ID unik dari waktu saat ini. Alasannya dijelaskan di [D.13](#13-push), termasuk kenapa `products.length + 1` berbahaya.
3. **`name`, `category`, `price`, `stock`** — disalin dari `productData`, yaitu object yang dikirim `getFormData()` (TODO 2.4). Perhatikan: `id` **tidak** diambil dari form, karena ID bukan data yang diisi pengguna.
4. **`products.push(newObject)`** — memasukkan object ke **akhir** array. Setelah baris ini, data berubah, tetapi **layar belum berubah**.
5. **`renderProducts(products)`** — menggambar ulang tabel dari seluruh array. Inilah yang membuat produk baru terlihat.
6. **`showToast("Product added successfully")`** — memberi umpan balik ke pengguna bahwa aksi berhasil.

**Urutan yang penting**
```
ubah data (push) → gambar ulang (renderProducts) → beri tahu (showToast)
```
Kalau `renderProducts` dilewat, produk tersimpan di array tetapi tidak muncul di layar. Kalau `showToast` ditaruh paling awal, pesan "berhasil" muncul padahal tabel belum diperbarui.

**Hasil tes**

| Yang dicek | Hasil |
|---|---|
| `products.length` sebelum/sesudah | 8 → 9 ✅ |
| Object baru berisi 5 property yang benar | ✅ |
| `id` bertipe number dan unik | ✅ |
| Tabel digambar ulang | 9 baris `<tr>` ✅ |
| Toast tampil dengan teks yang benar | ✅ |

#### 📌 Learning Note: kenapa `renderProducts(products)`, bukan `renderProducts(newObject)`

**Pertanyaan:** kenapa yang dikirim seluruh array, bukan cuma produk yang baru ditambahkan?

**Jawaban yang benar:** karena tujuan `addProduct()` adalah memperbarui **seluruh tampilan daftar produk**, bukan menampilkan satu produk saja.

**Penjelasannya:**
- `renderProducts()` selalu **mengosongkan** tabel lebih dulu (`innerHTML = ""`), lalu menggambar ulang dari daftar yang dikirim.
- Kalau yang dikirim hanya `newObject`, tabel akan **kosong lalu berisi satu baris** — delapan produk lama "hilang" dari layar (walaupun datanya masih ada di array).
- Dengan mengirim `products` (seluruh array), semua produk digambar ulang, termasuk yang baru.

**Kenapa desainnya begitu?**
Karena tabel adalah **cerminan data**. Cara paling aman menjaga tampilan tetap benar adalah menggambar ulang seluruhnya dari sumber kebenaran (`products`), bukan menambal satu baris. Pola yang sama dipakai di `deleteProduct()` dan `updateProduct()`.

---

### TODO 2.7 — `handleFormSubmit(event)`

**Lokasi:** `js/script.js`, bagian 6 (Level 2)

**Tujuan:** menyambungkan seluruh proses Add Product saat form dikirim: baca data → validasi → simpan → tutup modal.

**Kode**
```javascript
function handleFormSubmit(event) {
  event.preventDefault();
  const newData = getFormData();
  const validasiData = validateProduct(newData);

  if (validasiData) {
    formError.textContent = validasiData;
    formError.hidden = false;
    return;
  } else {
    addProduct(newData);
    closeProductModal();
  }
}
```

**Cara kerja langkah demi langkah**
1. **`event.preventDefault()`** — membatalkan perilaku bawaan form, yaitu me-reload halaman. Tanpa ini, halaman dimuat ulang dan semua data di array kembali ke dummy data.
2. **`const newData = getFormData()`** — membaca isi form menjadi satu object (TODO 2.4).
3. **`const validasiData = validateProduct(newData)`** — memeriksa data tersebut (TODO 2.5). Hasilnya `""` jika valid, atau pesan error jika tidak.
4. **`if (validasiData)`** — karena string kosong dianggap `false`, blok ini **hanya berjalan kalau ada pesan error**. Di dalamnya:
   - `formError.textContent = validasiData` — menuliskan pesan ke elemen error.
   - `formError.hidden = false` — menampilkan elemen error.
   - `return` — menghentikan function, sehingga produk **tidak** ditambahkan.
5. **`else`** — hanya berjalan kalau tidak ada error: `addProduct(newData)` menyimpan data, lalu `closeProductModal()` menutup modal dan membersihkan form.

**Alur lengkap**
```
klik "Save Product" / tekan Enter
   │
   ▼
event "submit" → handleFormSubmit(event)
   │
   ├─ preventDefault()          halaman tidak reload
   ├─ getFormData()             input → object
   ├─ validateProduct(object)   "" atau pesan error
   │
   ├─ ada error? ── ya ──▶ tulis pesan, tampilkan, RETURN
   │
   └─ tidak ──▶ addProduct() → closeProductModal()
```

**Hasil tes**

| Skenario | Pesan error | `hidden` | Jumlah produk |
|---|---|---|---|
| Form kosong | `"Product name is required."` ✅ | `false` (tampil) | tetap 8 ✅ |
| Form valid | `""` | `true` (sembunyi) | 9 ✅ |

#### 📌 Learning Note: kenapa `if (validasiData)` bisa dipakai untuk string

**Pertanyaan:** kenapa `if (validasiData)` bekerja, padahal `validateProduct()` mengembalikan **string**, bukan `true`/`false`?

**Jawaban yang benar:** karena `if` otomatis mengubah nilai di dalam kurung menjadi boolean. String kosong `""` dianggap **false**, sedangkan string yang ada isinya dianggap **true**.

**Bug yang sempat terjadi**
Awalnya ditulis:

```javascript
formError.textContent;   // ❌ hanya membaca, hasilnya dibuang
```

Akibatnya kotak error **muncul tetapi kosong** — `hidden` menjadi `false`, tetapi tidak ada tulisan di dalamnya. Diperbaiki dengan:

```javascript
formError.textContent = validasiData;   // ✅ menulis pesan ke elemen
```

Pelajaran: `textContent` adalah **property**. Tanpa `=`, ia hanya membaca nilai, tidak mengubah apa pun.

**Kasus pinggir yang perlu diingat**
Kalau `validateProduct()` mengembalikan string `"0"` sebagai pesan error, `if (validasiData)` **tetap masuk** ke blok error, karena `"0"` adalah string yang ada isinya (truthy). Yang falsy adalah **angka** `0`, bukan string `"0"`. Lihat [D.5](#5-conditional-statements).

**Catatan gaya (opsional)**
Karena blok `if` sudah diakhiri `return`, `else` sebenarnya tidak diperlukan:

```javascript
if (validasiData) {
  formError.textContent = validasiData;
  formError.hidden = false;
  return;
}

addProduct(newData);
closeProductModal();
```

Keduanya benar. Menghapus `else` membuat kode sedikit lebih rata, tetapi memakai `else` juga lebih eksplisit. Pilih yang paling mudah kamu baca.

---

### TODO 2.8 — Listener `"submit"` pada form

**Lokasi:** `js/script.js`, bagian 12 (EVENT LISTENERS)

**Kode**
```javascript
productForm.addEventListener("submit", handleFormSubmit);
```

**Cara kerja**
- Baris ini dijalankan **sekali** saat halaman dibuka. Ia memasang "kabel" antara form dan `handleFormSubmit()`.
- Saat pengguna mengirim form (klik Save **atau** tekan Enter), browser memanggil `handleFormSubmit(event)` dan mengirim object event sebagai argument.
- Function itu lalu menjalankan seluruh alur: `preventDefault()` → `getFormData()` → `validateProduct()` → `addProduct()` → `closeProductModal()`.

**Hasil tes**

| Yang dicek | Hasil |
|---|---|
| Listener `"submit"` terpasang di form | ✅ |
| Listener menunjuk ke `handleFormSubmit` | ✅ |
| Form kosong | error tampil, produk tetap 8 ✅ |
| Form valid | produk menjadi 9, error disembunyikan ✅ |

#### 📌 Learning Note: kenapa `"submit"` di form, bukan `"click"` di tombol

**Pertanyaan:** kenapa listener dipasang di `productForm` dengan event `"submit"`, bukan di tombol Save dengan event `"click"`?

**Jawaban yang benar:** karena form bisa dikirim dengan **dua cara** — klik tombol `type="submit"` dan tekan Enter — dan keduanya memicu event `submit` yang sama pada form.

| Listener dipasang di | Klik tombol Save | Tekan Enter |
|---|---|---|
| Tombol, event `"click"` | ✅ | ❌ halaman reload |
| Form, event `"submit"` | ✅ | ✅ |

Kalau memakai `"click"`, tombol Enter tidak tertangkap sehingga form melakukan perilaku bawaannya: **me-reload halaman**, dan semua data di array kembali ke dummy data. Selain itu, `event.preventDefault()` memang dirancang untuk dipanggil pada event `submit`.

**Bukti di HTML:** tombol Save punya `type="submit"` (`index.html` baris 276), bukan `type="button"`. Artinya tombol itu memang ditugaskan untuk mengirim form, bukan menjalankan aksi lain.

**Jawaban user:** menekan Enter tidak akan menyimpan input. **Tepat.** Lebih tepatnya: tanpa listener `submit` di form, browser menjalankan perilaku bawaan form, yaitu mengirim form dan **me-reload halaman**. Setelah reload, `script.js` dijalankan ulang dari awal dan `products` kembali ke dummy data — jadi input yang baru diketik hilang.

**Satu listener untuk semua jalur** — ini juga alasan kenapa `handleFormSubmit` dipisahkan dari listener (konsep APA vs KAPAN di [D.19](#19-addeventlistener)).

---

### TODO 3.1 — Memanggil `setupActionButtons()` di akhir `renderProducts`

**Lokasi:** `js/script.js`, bagian 5 (akhir `renderProducts`)

```javascript
setupActionButtons();
```

**Kenapa di akhir `renderProducts`?**
Karena tombol Delete dan Edit **baru dibuat** saat `renderProducts` menggambar tabel. Kalau `querySelectorAll(".btn-delete")` dijalankan sebelum tabel digambar, hasilnya kosong. Setiap kali tabel digambar ulang, tombolnya juga baru, sehingga listener harus dipasang ulang — dan itu dilakukan oleh `setupActionButtons()`.

---

### TODO 3.2 — `setupActionButtons()`

**Lokasi:** `js/script.js`, bagian 7 (Level 3)

**Tujuan:** memasang event listener pada **semua** tombol Delete di tabel.

**Kode**
```javascript
function setupActionButtons() {
  const btnDelete = document.querySelectorAll(".btn-delete");
  btnDelete.forEach((btn) =>
    btn.addEventListener("click", () => {
      const dataId = Number(btn.dataset.id);
      openDeleteConfirm(dataId);
    }),
  );
}
```

**Cara kerja langkah demi langkah**
1. **`document.querySelectorAll(".btn-delete")`** — mengambil **semua** tombol Delete (bukan hanya yang pertama). Hasilnya NodeList, mirip array.
2. **`forEach`** — memasang listener ke setiap tombol satu per satu.
3. **`btn.dataset.id`** — membaca atribut `data-id` milik tombol itu. Hasilnya **string**, sehingga dibungkus `Number()` supaya cocok dengan `id` produk yang bertipe number.
4. **`openDeleteConfirm(dataId)`** — mengirim ID tersebut ke function dialog.

**Kenapa `btn` di dalam listener menunjuk tombol yang benar?**
Karena `btn` adalah parameter callback `forEach`. Setiap putaran membuat `btn` baru, dan listener "mengingat" `btn` milik putarannya sendiri. Jadi klik tombol USB-C Hub mengirim `3`, klik tombol lain mengirim ID-nya masing-masing.

**Hasil tes**

| Yang dicek | Hasil |
|---|---|
| Listener memanggil `openDeleteConfirm` | ✅ |
| ID dari `dataset` dikonversi ke number | ✅ |
| Klik baris dengan `data-id="3"` | dialog produk id 3 ✅ |

---

### TODO 3.3 — `openDeleteConfirm(productId)`

**Lokasi:** `js/script.js`, bagian 7 (Level 3)

**Tujuan:** menampilkan dialog konfirmasi dengan nama produk yang akan dihapus.

**Kode**
```javascript
function openDeleteConfirm(productId) {
  productIdToDelete = productId;
  const product = products.find((p) => p.id === productIdToDelete);
  confirmMessage.textContent = `${product.name} will be permanently removed from your inventory.`;
  confirmModal.classList.add("is-open");
}
```

**Cara kerja langkah demi langkah**
1. **`productIdToDelete = productId`** — menyimpan pilihan ke **state global** (variabel yang sudah dibuat di bagian 2). Ditulis **tanpa** `const`/`let`, karena kalau memakai keduanya akan terbuat variabel baru di dalam function, dan state global tetap `null`.
2. **`products.find(...)`** — mencari produk berdasarkan **`id`**, bukan posisi array. Lihat [D.12](#12-find).
3. **`confirmMessage.textContent = ...`** — menulis pesan yang memuat nama produk. Ditulis **setelah** `find()` selesai, bukan di dalam callback.
4. **`confirmModal.classList.add("is-open")`** — menampilkan dialog.

**Hasil tes**

| Yang dicek | Hasil |
|---|---|
| Pesan dialog berisi nama produk yang benar | ✅ |
| `productIdToDelete` terisi ID yang dipilih | ✅ |
| Dialog mendapat class `is-open` | ✅ |

#### 📌 Learning Note: kenapa aksi tidak boleh ditulis di dalam callback `find()`

Percobaan pertama menaruh perubahan `textContent` di dalam callback:

```javascript
products.find((product) =>
  product.id === productIdToDelete
    ? (confirmMessage.textContent = `...`)
    : (confirmMessage.textContent = "")
);
```

**Kenapa salah?** Callback `find()` hanya boleh **mengembalikan `true`/`false`**. `find()` memakai nilai return itu untuk memilih item, bukan efek sampingnya. Akibatnya:

- pesan ditulis berkali-kali untuk setiap produk yang dibandingkan;
- hasil `find()` (produk yang ditemukan) tidak pernah disimpan;
- dialog tetap tidak terbuka karena tidak ada `classList.add("is-open")`.

**Aturan:** callback `find()` / `filter()` / `map()` hanya **return nilai**. Aksi (`textContent`, `classList`, `showToast`) ditulis **setelah** method selesai.

---

### TODO 3.4 — `closeDeleteConfirm()`

**Lokasi:** `js/script.js`, bagian 7 (Level 3)

**Kode**
```javascript
function closeDeleteConfirm() {
  confirmModal.classList.remove("is-open");
  productIdToDelete = null;
}
```

**Cara kerja**
1. Class `is-open` dihapus, sehingga CSS menyembunyikan dialog.
2. State `productIdToDelete` dikembalikan ke `null`, menandakan tidak ada produk yang sedang dipilih.

#### 📌 Learning Note: kenapa `productIdToDelete` harus di-reset ke `null`

**Jawaban user (inti):** `productIdToDelete` adalah wadah untuk menyimpan ID yang mau dihapus; kalau tidak di-`null`-kan, bisa berdampak buruk nanti.

**Penjelasan:**
- State ini adalah "ingatan" antara **klik Delete di tabel** dan **klik Delete di dialog**. Tombol di dialog tidak tahu baris mana yang dipilih, jadi ID-nya harus diingat.
- Ingatan itu hanya berlaku **selama dialog terbuka**. Setelah dialog ditutup, tidak ada pilihan aktif.
- Kalau dibiarkan berisi ID lama, pengecekan seperti `if (productIdToDelete !== null)` menjadi bohong: aplikasi mengira masih ada produk yang dipilih, sehingga bisa menghapus produk yang salah.
- `null` dipakai sebagai "kosong", bukan `0`, karena `0` bisa saja id yang sah.

**Analogi:** catatan di papan tulis "produk yang akan dihapus: 3". Setelah dialog ditutup, catatan itu harus dihapus. Kalau dibiarkan, orang berikutnya mengira produk 3 masih dipilih.

---

### TODO 3.5 — `deleteProduct(productId)`

**Lokasi:** `js/script.js`, bagian 7 (Level 3)

**Tujuan:** membuang satu produk dari array, menggambar ulang tabel, lalu memberi konfirmasi ke user.

**Kode**
```javascript
function deleteProduct(productId) {
  products = products.filter((p) => p.id !== productId);
  renderProducts(products);
  showToast(`Product deleted`);
}
```

**Cara kerja langkah demi langkah**
1. **`filter(...)`** — membuat array **baru** berisi produk yang **lolos** syarat. Syaratnya `p.id !== productId`, artinya "semua produk yang id-nya **tidak sama** dengan yang mau dihapus".
2. **`products = ...`** — hasil filter **menggantikan** isi `products`. Tanpa assignment ini, array baru hanya "lahir lalu dibuang", dan `products` lama tetap utuh. Inilah alasan `products` memakai `let`.
3. **`renderProducts(products)`** — menggambar ulang tabel dari data terbaru. Data berubah ≠ tampilan berubah; render tetap wajib dipanggil.
4. **`showToast("Product deleted")`** — memberi umpan balik bahwa aksi berhasil.

**Hasil tes**

| Yang dicek | Hasil |
|---|---|
| Jumlah produk sebelum | 8 |
| Jumlah produk sesudah `deleteProduct(3)` | 7 ✅ |
| Produk id 3 masih ada? | tidak ✅ |
| Toast | `"Product deleted"` + class `is-visible` ✅ |
| Produk lain tetap utuh | ✅ (id 1, 2, 4, 5, 6, 7, 8) |

#### 📌 Learning Note: `!==` vs `===` di dalam `filter()`

**Jawaban user:** kalau memakai `===`, hanya produk yang id-nya sama dengan `productId` yang tampil.

**Penjelasan:** `filter()` **menyimpan** item yang callback-nya mengembalikan `true`, dan **membuang** yang `false`. Jadi arah perbandingannya menentukan apa yang bertahan.

| Isi filter | Yang disimpan | Akibat |
|---|---|---|
| `p.id !== productId` | semua **kecuali** yang dipilih | ✅ produk terhapus |
| `p.id === productId` | **hanya** yang dipilih | ❌ semua produk lain terhapus |

Contoh nyata dari tes: dengan `===` dan id 4, isi array tinggal `["Ergonomic Office Chair"]`. Semua produk lain lenyap.

**Cara mengingatnya:** kita menulis **produk mana yang mau disimpan**, bukan yang mau dibuang. Karena yang disimpan adalah "sisanya", operatornya `!==`.

#### 📌 Catatan: kenapa toast tetap perlu walau data sudah benar

Produk memang sudah hilang dari tabel, tapi tanpa toast user tidak mendapat konfirmasi apa pun — bisa dikira tombolnya rusak atau kliknya tidak masuk. Toast adalah **umpan balik**, bukan bagian dari logika data.

---

### TODO 3.6 — Listener tombol pada dialog konfirmasi

**Lokasi:** `js/script.js`, bagian 13 (Event Listeners)

**Kode**
```javascript
cancelDeleteButton.addEventListener("click", closeDeleteConfirm);

confirmDeleteButton.addEventListener("click", function () {
  deleteProduct(productIdToDelete);
  closeDeleteConfirm();
});
```

**Cara kerja langkah demi langkah**
1. **Cancel** → cukup satu aksi (`closeDeleteConfirm`), jadi function-nya boleh dikirim langsung **tanpa** `()`.
2. **Confirm** → butuh **dua** aksi, jadi harus dibungkus `function () { ... }`:
   - `deleteProduct(productIdToDelete)` — menghapus produk yang ID-nya tadi disimpan.
   - `closeDeleteConfirm()` — menutup dialog **dan** mereset state ke `null`.
3. **Urutan penting:** hapus dulu, baru tutup. Kalau dibalik, `closeDeleteConfirm()` sudah mengubah `productIdToDelete` menjadi `null`, sehingga `deleteProduct(null)` tidak menemukan apa pun.

**Hasil tes**

| Yang dicek | Hasil |
|---|---|
| Klik Confirm → produk terhapus | 8 → 7 ✅ |
| Toast muncul | `"Product deleted"` ✅ |
| Dialog tertutup | class `is-open` hilang ✅ |
| State setelah Confirm | `null` ✅ |
| Klik Cancel → dialog tertutup | ✅ |
| State setelah Cancel | `null` ✅ |

#### 📌 Learning Note: kenapa tombol Confirm tidak boleh dikirim langsung

Percobaan pertama:
```javascript
confirmDeleteButton.addEventListener("click", deleteProduct);
```

`addEventListener` selalu mengirim **event object** ke function yang dipanggil. Jadi `productId` berisi object event, bukan angka:

```javascript
products.filter((p) => p.id !== eventObject);  // selalu true
```

Semua produk lolos → **tidak ada yang terhapus**, tetapi toast tetap berbunyi "Product deleted". Ini **silent bug**: user diberi tahu berhasil padahal gagal, dan Console tidak menampilkan error.

**Aturan:** kirim function langsung hanya jika ia tidak butuh argumen tertentu. Kalau butuh ID/angka, bungkus dengan `function () { ... }` dan panggil sendiri di dalamnya.

#### 📌 Learning Note: kenapa memakai `closeDeleteConfirm()`, bukan `classList.remove` langsung

Versi pertama menutup dialog secara manual:
```javascript
confirmModal.classList.remove("is-open");
```

Dialognya memang tertutup, tapi `productIdToDelete` **tidak di-reset** (tes menunjukkan state masih `3` setelah produk dihapus). Akibatnya:

- state menyimpan ID produk yang sudah tidak ada;
- pengecekan seperti `if (productIdToDelete !== null)` nanti bisa salah mengira masih ada produk terpilih;
- logika "tutup dialog" jadi ada di dua tempat, sehingga perubahan nanti harus dilakukan dua kali.

Memanggil `closeDeleteConfirm()` membuat satu sumber kebenaran: semua penutupan dialog — lewat Cancel, Confirm, atau nanti tombol Escape — melewati function yang sama.

---

### TODO 4.1 — `openEditModal(productId)`

**Lokasi:** `js/script.js`, bagian 8 (Level 4)

**Tujuan:** membuka modal yang sama dengan Add, tetapi form sudah terisi data produk yang dipilih dan mode berubah menjadi Edit.

**Kode**
```javascript
function openEditModal(productId) {
  editingProductId = productId;
  const produk = products.find((p) => p.id === productId);
  modalTitle.textContent = "Edit Product";
  submitProductButton.textContent = "Update Product";
  nameInput.value = produk.name;
  categoryInput.value = produk.category;
  priceInput.value = produk.price;
  stockInput.value = produk.stock;
  openProductModal(produk);
}
```

**Cara kerja langkah demi langkah**
1. **`editingProductId = productId`** — menandai bahwa form sedang mode Edit dan produk mana yang diedit. Ditulis **tanpa** `const`/`let` karena variabelnya sudah dibuat di bagian 2.
2. **`products.find(...)`** — mengambil object produk berdasarkan ID (bukan posisi array).
3. **`modalTitle.textContent`** dan **`submitProductButton.textContent`** — mengubah teks agar user tahu sedang di mode Edit.
4. **`nameInput.value` dst.** — mengisi form dengan data produk. `.value` selalu string, tapi number otomatis dikonversi.
5. **`openProductModal()`** — memakai function yang sudah ada, tidak menulis ulang `classList.add`.

**Hasil tes**

| Yang dicek | Hasil |
|---|---|
| `editingProductId` | `1` ✅ |
| Form terisi | Mechanical Keyboard / Electronics / 450000 / 12 ✅ |
| Judul modal | `"Edit Product"` ✅ |
| Teks tombol submit | `"Update Product"` ✅ |
| Modal terbuka | class `is-open` ✅ |

#### 📌 Learning Note: assignment terakhir yang menang

Versi pertama menulis judul dua kali:

```javascript
modalTitle.textContent = "Edit Product";      // ✅
// ...
modalTitle.textContent = "Update Element";    // ❌ menimpa yang atas
```

JavaScript menjalankan kode dari atas ke bawah. Kalau satu property di-assign berkali-kali, **nilai terakhir** yang tersimpan. Itu sebabnya judul akhirnya "Update Element".

**Pelajaran:** kalau hasil di layar tidak sesuai, cek apakah ada assignment lain untuk property yang sama di bawahnya.

#### 📌 Learning Note: `openProductModal(produk)` — argumen yang diabaikan

`openProductModal` dideklarasikan tanpa parameter:

```javascript
function openProductModal() {
  productModal.classList.add("is-open");
}
```

Jadi `produk` yang dikirim tidak dipakai. Tidak error, tapi membingungkan. Cukup `openProductModal()`.

---

### TODO 4.2 — `updateProduct(productId, productData)`

**Lokasi:** `js/script.js`, bagian 8 (Level 4)

**Tujuan:** menyimpan perubahan produk ke `products`, lalu memperbarui tampilan dan memberi toast.

**Kode final (Cara B)**
```javascript
function updateProduct(productId, productData) {
  products = products.map((p) => {
    if (p.id === productId) {
      return { ...p, ...productData };
    } else {
      return p;
    }
  });

  renderProducts(products);

  showToast("Product updated");
}
```

**Cara kerja langkah demi langkah**
1. **`products.map(...)`** — membuat array **baru**. Untuk setiap produk:
   - kalau `p.id === productId` → kembalikan object baru `{ ...p, ...productData }`;
   - kalau bukan → kembalikan `p` apa adanya.
2. **`products = ...`** — array baru itu **menggantikan** `products`. Ini langkah paling penting: tanpa assignment, array baru dibuang dan data lama tetap dipakai.
3. **`{ ...p, ...productData }`** — salin semua property produk lama (`id`, `name`, `category`, `price`, `stock`), lalu timpa dengan nilai baru dari form. Karena `productData` tidak punya `id`, `id` tetap dari `...p`.
4. **`renderProducts(products)`** — menggambar ulang tabel dari sumber data terbaru.
5. **`showToast("Product updated")`** — umpan balik ke user.

**Hasil tes**

| Yang dicek | Hasil |
|---|---|
| Jumlah produk sebelum → sesudah | 8 → 8 (tidak bertambah) ✅ |
| `products[0].name` | `"Mechanical Keyboard"` → `"Keyboard Baru"` ✅ |
| `products[0].id` | tetap `1` ✅ |
| Produk lain (id 2) | tidak berubah ✅ |
| Toast | `"Product updated"` ✅ |

#### 📌 Learning Note: dua cara memperbarui item (Cara A vs Cara B)

Di `script.js`, **Cara B yang aktif**. **Cara A didokumentasikan di sini** (tidak lagi disimpan sebagai komentar di file supaya kode tetap bersih).

**Cara A (komentar) — ubah object-nya langsung:**
```javascript
const produk = products.find((p) => p.id === productId);
produk.name = productData.name;
produk.category = productData.category;
produk.price = productData.price;
produk.stock = productData.stock;

renderProducts(products);
showToast("Product updated");
```

- `products` **tidak diganti**; array-nya tetap sama.
- Object di dalam array **berubah**, karena `find()` mengembalikan object **asli**, bukan salinan.
- Tidak perlu `let` untuk `products` (tapi di Stockify tetap `let` karena delete memakainya).

**Cara B (aktif) — buat array baru:**
```javascript
products = products.map((p) => {
  if (p.id === productId) {
    return { ...p, ...productData };
  }
  return p;
});

renderProducts(products);
showToast("Product updated");
```

- Array lama **tidak diubah**.
- `map` membuat object baru untuk produk yang diedit, lalu array baru itu menggantikan `products`.
- Object lama tetap utuh (berguna kalau nanti butuh fitur undo).

**Perbandingan**

| | Cara A | Cara B |
|---|---|---|
| Array `products` diganti? | tidak | ya |
| Object lama diubah? | ya | tidak |
| Perlu `let`? | tidak wajib | ya |
| Cocok untuk | kode sederhana | pola immutable (React, state management) |
| Dipakai di Stockify | sebagai komentar | ✅ aktif |

Hasil akhir **data sama**: produk yang diedit berisi nilai baru. Yang berbeda hanya **caranya**. Penjelasan konsep ada di [D.24](#24-object-modification).

**Kalau mau mencoba Cara A:** ganti sementara blok `map()` di `updateProduct()` dengan kode Cara A di atas, tes, lalu kembalikan ke Cara B supaya sesuai dokumentasi.

#### 📌 Learning Note: kenapa `products` bisa diubah padahal bukan parameter

User sempat mengira `products` tidak bisa dipakai karena bukan parameter function. Padahal:

- **Parameter** = nilai yang dikirim saat function dipanggil (`productId`, `productData`).
- **Variabel luar** (global) tetap bisa dibaca dan diubah dari dalam function.

```javascript
let total = 0;

function tambah(n) {
  total = total + n;   // total bukan parameter, tetap bisa diubah
}
```

`products` dideklarasikan dengan `let` di bagian atas file, justru supaya bisa di-assign ulang. Kalau memakai `const`, `products = ...` akan error.

#### 📌 Learning Note: perjalanan bug di TODO 4.2

Ini rangkaian kesalahan yang terjadi, dan pelajarannya:

| Versi | Yang ditulis | Yang terjadi | Pelajaran |
|---|---|---|---|
| 1 | `editingProductId = products.map(...)` | state mode Edit berisi array produk | state bukan tempat menyimpan hasil olahan data |
| 1 | `{ ...productId, ...productData }` | spread **angka** → `{}`, `id` hilang | yang di-spread harus **object produk**, bukan id |
| 2 | `const produk = products.map(...)` lalu `renderProducts(produk)` | tabel benar sementara, `products` tetap lama | tampilan benar ≠ data benar |
| 3 | `renderProducts(produk)` setelah `const produk` dihapus | `ReferenceError: produk is not defined` | nama variabel harus ikut berubah |

**Prinsip yang dipegang:** data adalah sumber kebenaran. Ubah `products` dulu, baru render dari `products`.

#### 📌 Learning Note: kenapa `{ ...p, ...productData }` tidak menghilangkan `id`

- `...p` menyalin **semua** property produk lama, termasuk `id`.
- `...productData` menimpa property yang namanya sama (`name`, `category`, `price`, `stock`).
- `productData` tidak punya `id`, jadi `id` dari `...p` tetap bertahan.

Kalau yang di-spread adalah `...products` (seluruh array), hasilnya object dengan key angka (`"0"`, `"1"`, …), bukan object produk.

---

### TODO 4.3 — Mode Add/Edit di `handleFormSubmit`

**Lokasi:** `js/script.js`, bagian 6 (Level 2, `handleFormSubmit`)

**Tujuan:** saat form disubmit, jalankan `updateProduct` jika sedang mode Edit, atau `addProduct` jika mode Add.

**Kode**
```javascript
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
```

**Cara kerja langkah demi langkah**
1. **`if (validasiData)`** — kalau ada error, tampilkan dan berhenti (`return`). Bagian ini tidak berubah dari Level 2.
2. **`else if (editingProductId !== null)`** — kalau state berisi ID, berarti form dibuka lewat Edit → panggil `updateProduct(id, data)`.
3. **`else`** — state `null` berarti mode Add → panggil `addProduct(data)`.
4. **`closeProductModal()`** di luar if/else — modal ditutup untuk kedua mode.

**Kenapa `!== null`, bukan `if (editingProductId)`?**
Karena ID produk bisa saja `0`, dan `0` dianggap falsy. `!== null` hanya bernilai false jika state benar-benar kosong.

**Hasil tes**

| Skenario | Hasil |
|---|---|
| Edit produk 1 | jumlah tetap 8, produk 1 berubah ✅ |
| Tambah produk baru | jumlah 8 → 9 ✅ |
| Produk lain saat edit | tidak berubah ✅ |

#### 📌 Learning Note: jangan jalankan dua function sekaligus

Versi pertama:
```javascript
} else {
  updateProduct(editingProductId, newData);
  addProduct(newData);
}
```
Hasil tes: edit produk 1 membuat jumlah produk **8 → 9**. Produk 1 berubah, tetapi data yang sama juga ditambahkan sebagai produk baru (dobel).

Selain itu, saat mode Add, `updateProduct(null, ...)` tetap dijalankan. `map` tidak menemukan id `null`, jadi array tidak berubah — tetapi `renderProducts` dan toast "Product updated" tetap dieksekusi. Toast-nya tertimpa toast berikutnya, sehingga bug ini tidak terlihat.

**Aturan:** satu aksi, satu function. Gunakan `if/else`, bukan dua panggilan berurutan.

#### 📌 Learning Note: kenapa `updateProduct` sebelum `closeProductModal`

`closeProductModal` (setelah TODO 4.4) mereset `editingProductId` menjadi `null`. Kalau modal ditutup **dulu**, ID-nya sudah hilang saat `updateProduct` dipanggil, sehingga tidak ada produk yang terupdate.

---

### TODO 4.4 — Reset mode di `closeProductModal`

**Lokasi:** `js/script.js`, bagian 6 (Level 2, `closeProductModal`)

**Tujuan:** mengembalikan modal ke mode Add setiap kali ditutup, supaya edit berikutnya tidak "bocor" ke mode Add.

**Kode**
```javascript
function closeProductModal() {
  productModal.classList.remove("is-open");
  productForm.reset();
  editingProductId = null;
  modalTitle.textContent = "Add Product";
  submitProductButton.textContent = "Save Product";
  formError.hidden = true;
}
```

**Cara kerja**
1. `classList.remove("is-open")` — menyembunyikan modal.
2. `productForm.reset()` — mengosongkan semua input.
3. `editingProductId = null` — kembali ke mode Add.
4. `modalTitle` dan `submitProductButton` — mengembalikan tulisan default.
5. `formError.hidden = true` — menyembunyikan pesan error lama.

**Hasil tes**

| Yang dicek setelah submit | Hasil |
|---|---|
| `editingProductId` | `null` ✅ |
| Judul modal | `"Add Product"` ✅ |
| Teks tombol submit | `"Save Product"` ✅ |

#### 📌 Learning Note: kenapa tampilan juga harus direset

**Jawaban user:** karena Add dan Edit memakai **satu modal yang sama**, dan default-nya mode Add. Kalau tulisan tidak dikembalikan, saat user menekan "Add Product" judulnya masih "Update Product". **Benar.**

Penjelasan tambahan:

- Satu modal dipakai dua mode. Mode ditentukan oleh **state** (`editingProductId`), tetapi user tidak melihat state — yang dilihat hanya **tulisan** di layar.
- Kalau state sudah `null` tapi tulisan masih "Update Product", logika dan tampilan jadi tidak sinkron: aplikasi akan **menambah** produk, tapi user mengira sedang **mengedit**.
- Karena itu, setiap kali mode berubah, **state dan tampilan harus diubah bersamaan**.

---

### TODO 4.5 — Listener tombol Edit

**Lokasi:** `js/script.js`, bagian 7 (`setupActionButtons`)

**Tujuan:** membuat tombol Edit di setiap baris membuka modal dengan data produk yang sesuai.

**Kode**
```javascript
const btnEdit = document.querySelectorAll(".btn-edit");
btnEdit.forEach((btn) => {
  btn.addEventListener("click", () => {
    const dataId = Number(btn.dataset.id);
    openEditModal(dataId);
  });
});
```

**Cara kerja**
1. `querySelectorAll(".btn-edit")` — mengambil semua tombol Edit di tabel.
2. `forEach` — memasang listener ke setiap tombol.
3. `Number(btn.dataset.id)` — `dataset.id` berupa string, sedangkan `id` produk berupa number.
4. `openEditModal(dataId)` — membuka modal dengan produk tersebut.

**Hasil tes (simulasi klik tombol Edit pada baris id 2)**

| Yang dicek | Hasil |
|---|---|
| Listener terpasang di tombol Edit | ✅ |
| Judul modal | `"Edit Product"` ✅ |
| Teks tombol | `"Update Product"` ✅ |
| `editingProductId` | `2` ✅ |
| Form terisi | `"Wireless Mouse"` ✅ |
| Modal terbuka | `is-open` ✅ |
| Setelah ubah nama + submit | produk id 2 berubah, jumlah tetap 8 ✅ |
| Setelah modal ditutup | judul `"Add Product"`, tombol `"Save Product"`, state `null` ✅ |

**Catatan:** `setupActionButtons()` dipanggil ulang setiap kali `renderProducts()` menggambar tabel. Tombol lama hilang, tombol baru dibuat, jadi listener harus dipasang ulang — pola yang sama dengan tombol Delete di TODO 3.2.

---

### TODO 5.1 — `applyFilters()`

**Lokasi:** `js/script.js`, bagian 9 (Level 5)

**Tujuan:** menampilkan hanya produk yang cocok dengan kata kunci pencarian **dan** kategori yang dipilih.

**Kode**
```javascript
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
```

**Cara kerja**
1. `searchInput.value` — mengambil teks dari kotak pencarian.
2. `.toLowerCase().trim()` — mengubah ke huruf kecil dan membuang spasi di awal/akhir, supaya `" Mouse "` tetap cocok dengan `"Wireless Mouse"`.
3. `categoryFilter.value` — mengambil kategori yang dipilih (`"all"`, `"Electronics"`, dan seterusnya).
4. `products.filter(...)` — membuat array baru berisi produk yang lolos:
   - `product.name.toLowerCase().includes(word)` — apakah nama produk mengandung kata kunci? Kata kunci kosong (`""`) selalu `true`, jadi semua produk lolos saat kotak pencarian kosong.
   - `kategori === "all" || kategori === product.category` — produk lolos jika pengguna memilih "all" **atau** kategorinya sama dengan pilihan.
   - `&&` — kedua syarat harus benar.
5. `const hasil = ...` — hasil filter disimpan di variabel baru.
6. `renderProducts(hasil)` — menggambar **hasil filter**, bukan seluruh `products`.
7. `updateResultInfo(hasil.length)` — mengirim jumlah hasil. Isi function ini masih TODO 5.2, jadi teksnya belum berubah.

**Kenapa hasil filter tidak dimasukkan ke `products`?**

`products` adalah data asli. Kalau hasil pencarian disimpan ke `products`, produk yang tidak cocok akan **hilang permanen** — menghapus kata kunci tidak akan memunculkannya lagi. Karena itu hasil filter disimpan di variabel terpisah (`hasil`) dan hanya dipakai untuk tampilan. Ini berbeda dengan `deleteProduct`, yang memang bertujuan mengubah data.

**Hasil tes (simulasi)**

| Input | Baris dirender | Produk |
|---|---|---|
| All + kotak kosong | 8 | semua produk |
| `"mouse"` + All | 1 | Wireless Mouse |
| `"MOUSE"` + All | 1 | Wireless Mouse (tidak peduli huruf besar/kecil) |
| `"  mouse  "` + All | 1 | spasi di awal/akhir di-trim |
| Electronics | 3 | Mechanical Keyboard, Wireless Mouse, 27-inch LED Monitor |
| Stationery | 2 | A5 Dotted Notebook, Gel Pen Set |
| Furniture | 1 | Ergonomic Office Chair |
| `"pen"` + Stationery | 1 | Gel Pen Set (12 pcs) |
| `"chair"` + Electronics | 0 | kombinasi tidak ada |
| `"zzz"` + All | 0 | tidak ada yang cocok |

**Learning Note — dua kesalahan yang sempat terjadi**

1. **Syarat kategori awalnya hanya `kategori === "all"`.** Saat kategori `"Electronics"`, `"Electronics" === "all"` bernilai `false`, sehingga `&&` membuat semua produk dibuang dan hasilnya array kosong. Perbaikannya: tambahkan kemungkinan kedua dengan `||` — pilih "all" **atau** kategori produk sama. Bagian ini harus dibungkus kurung karena `&&` dihitung lebih dulu daripada `||`.
2. **Hasil `filter` awalnya tidak ditampung.** `filter` mengembalikan array baru; kalau tidak disimpan, array itu dibuang dan `products` tetap 8. Akibatnya `renderProducts(products)` selalu menggambar semua produk. Solusinya: `const hasil = products.filter(...)`, lalu render `hasil`.

**Pelajaran:** `filter` dipakai untuk **menyaring tampilan** (hasil disimpan di variabel baru), sedangkan **mengubah data** (seperti menghapus produk) barulah yang menimpa `products`.

---

### TODO 5.2 — `updateResultInfo(count)`

**Lokasi:** `js/script.js`, bagian 9 (Level 5)

**Tujuan:** menampilkan teks "Showing X of Y products" dan empty state saat hasil pencarian kosong.

**Kode**
```javascript
function updateResultInfo(count) {
  // Tulis kode kamu di sini
  productCount.textContent = `Showing ${count} of ${products.length} products`;
  emptyState.hidden = count !== 0 ? true : false;
}
```

**Cara kerja**
1. `count` adalah jumlah hasil filter yang dikirim dari `applyFilters` (`hasil.length`).
2. `productCount.textContent = ...` — mengganti teks elemen `#product-count`. Template literal `${count}` dan `${products.length}` menyisipkan angka: X = jumlah hasil, Y = jumlah seluruh data.
3. `emptyState.hidden = count !== 0 ? true : false` — kalau ada hasil (`count !== 0`), empty state disembunyikan; kalau kosong (`count === 0`), empty state ditampilkan.

**Kenapa angka kedua `products.length`, bukan `count`?**

"Showing 1 of 8 products" berarti **1 hasil** dari **8 total produk**. `count` berubah mengikuti filter, sedangkan `products.length` tetap jumlah seluruh data asli. Kalau keduanya memakai `count`, teksnya akan menjadi "Showing 1 of 1 products" — kehilangan informasi total.

**Opsional (bukan wajib):** `count !== 0 ? true : false` menghasilkan nilai yang sama dengan `count !== 0`. Bisa disederhanakan menjadi:

```javascript
emptyState.hidden = count !== 0;
```

Kode yang sekarang tidak salah, hanya lebih panjang.

**Hasil tes (simulasi)**

| Panggilan | `#product-count` | `emptyState.hidden` |
|---|---|---|
| `applyFilters()` All + kosong | `"Showing 8 of 8 products"` | `true` (empty state disembunyikan) |
| `applyFilters()` `"mouse"` | `"Showing 1 of 8 products"` | `true` |
| `applyFilters()` `"zzz"` | `"Showing 0 of 8 products"` | `false` (empty state tampil) |
| `updateResultInfo(0)` | `"Showing 0 of 8 products"` | `false` |
| `updateResultInfo(5)` | `"Showing 5 of 8 products"` | `true` |

---

### TODO 5.3 — Listener search & filter

**Lokasi:** `js/script.js`, bagian 13 (Event Listeners)

**Tujuan:** menjalankan `applyFilters()` otomatis saat pengguna mengetik atau mengganti kategori.

**Kode**
```javascript
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
```

**Cara kerja**
1. `searchInput` — kotak pencarian. Event `"input"` menyala **setiap kali isinya berubah**, termasuk setiap huruf yang diketik.
2. `categoryFilter` — dropdown kategori. Event `"change"` menyala saat pilihan berubah.
3. Keduanya memanggil `applyFilters` — function yang sama, jadi pencarian dan filter selalu dihitung ulang bersamaan.
4. Nama function dikirim **tanpa `()`**, supaya browser yang memanggilnya nanti saat event terjadi.

**Hasil tes (simulasi event)**

| Aksi | Baris | Teks | Empty state |
|---|---|---|---|
| Program start | 8 | `"Showing 8 of 8 products"` | disembunyikan |
| Ketik `"m"` | 5 | `"Showing 5 of 8 products"` | disembunyikan |
| Ketik `"mouse"` | 1 | `"Showing 1 of 8 products"` | disembunyikan |
| Pilih Electronics | 3 | `"Showing 3 of 8 products"` | disembunyikan |
| Ketik `"zzz"` | 0 | `"Showing 0 of 8 products"` | tampil |
| Hapus kata kunci (Electronics tetap) | 3 | `"Showing 3 of 8 products"` | disembunyikan |

---

### TODO 5.4 — Ganti pemanggilan awal dengan `applyFilters()`

**Lokasi:** `js/script.js`, bagian 13 (Program Start)

**Tujuan:** saat halaman pertama dibuka, tabel dan teks jumlah produk langsung terisi dengan benar.

**Kode**
```javascript
// TODO 1.3 (Level 1): panggil renderProducts() dengan array products.
// renderProducts(products);

// TODO 5.4 (Level 5): ganti pemanggilan TODO 1.3 menjadi applyFilters()
applyFilters();
```

**Cara kerja**
1. Saat halaman dibuka, `applyFilters()` dipanggil sekali.
2. Isi kotak pencarian masih kosong (`""`) → semua nama cocok.
3. Kategori masih `"all"` → semua kategori lolos.
4. Hasilnya 8 produk, lalu `renderProducts(hasil)` menggambar tabel dan `updateResultInfo(hasil.length)` mengisi teks "Showing 8 of 8 products".
5. Kalau hanya memakai `renderProducts(products)`, tabel tetap tampil, tetapi teks jumlah produk dan empty state tidak ikut diatur.

**Catatan:** baris lama `renderProducts(products)` boleh dihapus atau dibiarkan sebagai komentar. Fungsinya sudah digantikan oleh `applyFilters()`.

**Hasil tes:** saat program start, tabel berisi 8 baris, teks `"Showing 8 of 8 products"`, dan empty state tersembunyi. ✅

---

### TODO 6.1 — `calculateTotalStock()`

**Lokasi:** `js/script.js`, bagian 10 (Level 6)

**Tujuan:** mengembalikan jumlah seluruh stok dari semua produk.

**Kode**
```javascript
function calculateTotalStock() {
  // Tulis kode kamu di sini
  const totalStok = products.reduce((total, item) => {
    return total + item.stock;
  }, 0);

  return totalStok;
}
```

**Cara kerja**
1. `products.reduce(...)` memproses array produk satu per satu.
2. `total` — accumulator, dimulai dari `0` (nilai awal di argumen kedua `reduce`).
3. `item` — produk yang sedang diproses.
4. `return total + item.stock` — menambahkan stok produk saat ini ke total sementara. Nilai ini menjadi `total` di putaran berikutnya.
5. Setelah semua produk diproses, hasil terakhir disimpan di `totalStok`, lalu di-`return` oleh function.

**Kenapa `0` penting di sini?**

Karena item array berupa **object**, bukan angka. Tanpa nilai awal, `reduce` memakai object produk pertama sebagai `total`, sehingga `object + angka` menjadi penggabungan string:

```
"[object Object]34641812009..."
```

Dengan `0`, accumulator selalu angka sehingga penjumlahannya benar.

**Hasil tes (simulasi)**

| Yang dicek | Hasil |
|---|---|
| `calculateTotalStock()` | `203` ✅ |
| Tipe hasil | `number` ✅ (bukan string) |
| Tanpa nilai awal `0` | `"[object Object]34641812009..."` ❌ |

**Learning Note:** user masih bingung membedakan dua parameter callback (`total` vs `item`) dan fungsi `0` di luar kurawal. Penjelasan lengkap ditambahkan di **README bagian 25** — termasuk trace 8 putaran dan contoh hasil jika `0` dihilangkan.

---

### TODO 6.2 — `calculateInventoryValue()`

**Lokasi:** `js/script.js`, bagian 10 (Level 6)

**Tujuan:** mengembalikan total nilai inventaris, yaitu jumlah dari `price × stock` setiap produk.

**Kode**
```javascript
function calculateInventoryValue() {
  // Tulis kode kamu di sini
  const totalInventoryValue = products.reduce((total, item) => {
    return (total += item.price * item.stock);
  }, 0);

  return totalInventoryValue;
}
```

**Cara kerja**
1. `products.reduce(...)` memproses setiap produk, dimulai dari `total = 0`.
2. `item.price * item.stock` menghitung nilai satu produk (harga dikali stok).
3. `total += ...` adalah singkatan dari `total = total + ...` — artinya **total lama dipakai**, lalu ditambah nilai produk saat ini.
4. Nilai hasil penjumlahan di-return, sehingga menjadi `total` di putaran berikutnya.
5. Setelah 8 produk, hasilnya disimpan di `totalInventoryValue` lalu di-`return` oleh function.

**Kenapa `+=` benar, sedangkan `=` salah?**

| Kode | Artinya | Akibat |
|---|---|---|
| `total = item.price * item.stock` | ganti total dengan nilai produk ini | total lama hilang, hasil akhir = produk terakhir |
| `total += item.price * item.stock` | tambahkan nilai produk ini ke total lama | total terus bertambah, hasil akhir = jumlah semua |

**Hasil tes (simulasi)**

| Percobaan | Hasil |
|---|---|
| Versi awal (tanpa `return` function) | `undefined` |
| Versi `return (total = ...)` | `21.150.000` (nilai Monitor saja) |
| Versi final `return (total += ...)` | **`48.860.000`** ✅ |

**Rincian nilai per produk**

| Produk | `price × stock` |
|---|---|
| Mechanical Keyboard | 5.400.000 |
| Wireless Mouse | 5.100.000 |
| USB-C Hub 7-in-1 | 1.650.000 |
| Ergonomic Office Chair | 7.400.000 |
| Aluminium Laptop Stand | 3.960.000 |
| A5 Dotted Notebook | 4.200.000 |
| Gel Pen Set (12 pcs) | 0 |
| 27-inch LED Monitor | 21.150.000 |
| **Total** | **48.860.000** |

**Catatan gaya (opsional):** `return total + item.price * item.stock;` juga menghasilkan nilai yang sama. `reduce` sudah otomatis menjadikan nilai return sebagai `total` berikutnya, jadi `+=` sebenarnya tidak wajib — tetapi tidak salah.

**Learning Note — jawaban pertanyaan pemahaman (2026-12-04)**

Pertanyaan: apa bedanya `total = ...` dengan `total += ...`?

Inti jawaban user yang **benar**: `+=` berarti "jumlah dan simpan" — nilai barunya dihitung dari total lama.

Koreksi bagian yang keliru:
- `total = ...` **tidak mengganti elemen array**. Yang diganti adalah nilai **accumulator** (`total`). Array `products` tetap utuh; `reduce` tidak mengubah array aslinya.
- Istilah "mendeklarasikan ulang" kurang tepat. Deklarasi variabel hanya terjadi sekali (`let`/`const`); tanda `=` di sini adalah **meng-assign ulang** (reassign).
- `+=` juga tetap meng-assign ulang. Bedanya, nilai barunya dihitung dari nilai lama: `total = total + ...`. Accumulator tetap menyimpan **satu angka**, bukan riwayat semua angka.

---

### TODO 6.3 — `countLowStock()`

**Lokasi:** `js/script.js`, bagian 10 (Level 6)

**Tujuan:** mengembalikan jumlah produk yang stoknya rendah (`stock <= LOW_STOCK_LIMIT`, termasuk stok 0).

**Kode**
```javascript
function countLowStock() {
  // Tulis kode kamu di sini
  const lowStockItem = products.filter(
    (item) => item.stock <= LOW_STOCK_LIMIT || item.stock === 0,
  );

  return lowStockItem.length;
}
```

**Cara kerja**
1. `products.filter(...)` menyaring produk yang lolos syarat.
2. `item.stock <= LOW_STOCK_LIMIT` — stok 10 atau kurang dianggap low stock.
3. `item.stock === 0` — sebenarnya **berlebihan**, karena `0 <= 10` sudah bernilai `true`. Tidak salah, hanya tidak perlu.
4. `filter` menghasilkan **array baru** berisi produk yang lolos.
5. `.length` menghitung jumlah isi array tersebut, lalu di-`return`.

**Catatan:** `|| item.stock === 0` boleh dihapus tanpa mengubah hasil. Kode yang lebih ringkas:

```javascript
const lowStockItem = products.filter(function (item) {
  return item.stock <= LOW_STOCK_LIMIT;
});
```

**Hasil tes (simulasi)**

| Yang dicek | Hasil |
|---|---|
| `countLowStock()` | `4` ✅ |
| Produk yang dihitung | USB-C Hub (6), Office Chair (4), Gel Pen Set (0), LED Monitor (9) ✅ |
| `products.length` setelah filter | tetap `8` ✅ (array asli tidak berubah) |

---

### TODO 6.4 — `updateStats()`

**Lokasi:** `js/script.js`, bagian 10 (Level 6)

**Tujuan:** menampilkan empat angka statistik ke kartu dashboard.

**Kode**
```javascript
function updateStats() {
  // Tulis kode kamu di sini
  totalProductsElement.textContent = products.length;
  totalStockElement.textContent = calculateTotalStock();
  lowStockCountElement.textContent = countLowStock();
  inventoryValueElement.textContent = formatCurrency(calculateInventoryValue());
}
```

**Cara kerja**
1. `totalProductsElement.textContent = products.length` — jumlah produk (8).
2. `totalStockElement.textContent = calculateTotalStock()` — total stok (203).
3. `lowStockCountElement.textContent = countLowStock()` — jumlah low stock (4).
4. `inventoryValueElement.textContent = formatCurrency(calculateInventoryValue())` — total nilai inventaris, diformat jadi rupiah.
5. `textContent` dipakai (bukan `innerHTML`) karena isinya teks/angka biasa, bukan HTML.

**Kenapa hanya Inventory Value yang memakai `formatCurrency()`?**

Karena nilainya **uang** (harga × stok). `formatCurrency()` menambahkan `"Rp"` dan pemisah ribuan, sehingga hasilnya `"Rp 48.860.000"` — bukan `48860000`.

Tiga kartu lainnya adalah **jumlah barang** (8 produk, 203 stok, 4 produk low stock). Kalau diberi `"Rp"`, justru salah: jumlah produk bukan uang.

**Hasil tes (simulasi)**

| Elemen | Isi |
|---|---|
| `#total-products` | `8` ✅ |
| `#total-stock` | `203` ✅ |
| `#low-stock-count` | `4` ✅ |
| `#inventory-value` | `"Rp 48.860.000"` ✅ |

**Learning Note — jawaban pertanyaan pemahaman (2026-12-04)**

Pertanyaan: kenapa `inventoryValueElement` memakai `formatCurrency()`, sedangkan tiga kartu lain tidak?

Jawaban user **benar**: Inventory Value adalah total nilai/harga, jadi tanpa `formatCurrency()` isinya hanya angka tanpa `"Rp"`. Tiga kartu lain berisi jumlah barang, bukan uang.

---

### TODO 6.5 — `applyFilters()` dan `updateStats()` setelah data berubah

**Lokasi:** `js/script.js`, di `addProduct`, `deleteProduct`, `updateProduct`, dan bagian 13 (Program Start)

**Tujuan:** setiap kali data berubah, tabel dan kartu statistik ikut diperbarui **tanpa kehilangan pencarian/filter yang sedang aktif**.

**Kode**
```javascript
// addProduct
products.push(newObject);
applyFilters();
updateStats();

// deleteProduct
products = products.filter((p) => p.id !== productId);
applyFilters();
updateStats();

// updateProduct
products = products.map(...);
applyFilters();
updateStats();

// Program Start
applyFilters();
updateStats();
```

**Kenapa `renderProducts(products)` diganti `applyFilters()`?**

`renderProducts(productList)` hanya menggambar **array yang dikirim**. Dia tidak tahu apa-apa soal kata kunci pencarian atau kategori yang dipilih.

Kalau setelah delete kita memanggil `renderProducts(products)`, yang digambar adalah **seluruh produk** — padahal kotak pencarian masih berisi `"mouse"`. Hasilnya, filter terlihat "hilang" sampai pengguna mengetik ulang.

`applyFilters()` melakukan tiga hal sekaligus:

1. membaca `searchInput.value` dan `categoryFilter.value`,
2. menyaring `products` menjadi `hasil`,
3. memanggil `renderProducts(hasil)` dan `updateResultInfo(hasil.length)`.

Jadi `applyFilters()` adalah versi tampilan yang **selalu menghormati filter aktif**.

**Kenapa `updateStats()` juga dipanggil?**

Kartu statistik dihitung dari `products`. Kalau produk ditambah, dihapus, atau diedit tetapi `updateStats()` tidak dipanggil, angkanya tetap angka lama. Memanggilnya setelah data berubah menjaga kartu tetap sinkron.

**Contoh skenario (simulasi)**

Pencarian `"mouse"` aktif, lalu Mechanical Keyboard dihapus:

| Yang dicek | Sebelum hapus | Sesudah hapus |
|---|---|---|
| Baris tabel | 1 (Wireless Mouse) | 1 (Wireless Mouse) ✅ filter tetap |
| Teks hasil | `"Showing 1 of 8 products"` | `"Showing 1 of 7 products"` ✅ |
| Total Products | 8 | 7 ✅ |
| Total Stock | 203 | 191 ✅ |
| Low Stock | 4 | 4 ✅ |
| Inventory Value | `"Rp 48.860.000"` | `"Rp 43.460.000"` ✅ |

Kalau tetap memakai `renderProducts(products)`, tabel akan menampilkan **7 produk** (semua), sedangkan teks hasil masih `"Showing 1 of 8 products"` — tidak sinkron.

**Learning Note — jawaban pertanyaan pemahaman (2026-12-04)**

Pertanyaan: kalau sedang mencari `"mouse"` lalu menghapus produk lain, apa yang terjadi jika tetap memakai `renderProducts(products)`?

Inti jawaban user **benar**: tampilan tidak akan mengikuti filter, karena `renderProducts` tidak menjalankan `applyFilters`.

Penjelasan lebih tepat: `renderProducts` tetap menggambar, tetapi yang digambar adalah **semua** `products` karena itulah array yang dikirim. Filter hanya ada di dalam `applyFilters()`. Selain itu `updateResultInfo` tidak dipanggil, sehingga teks jumlah hasil juga tidak ikut berubah.

---

### TODO 7.1 — `saveProducts()`

**Lokasi:** `js/script.js`, bagian 11 (Level 7)

**Tujuan:** menyimpan array `products` ke localStorage.

**Kode**
```javascript
function saveProducts() {
  // Tulis kode kamu di sini
  const data = JSON.stringify(products);
  localStorage.setItem(STORAGE_KEY, data);
}
```

**Cara kerja**
1. `JSON.stringify(products)` mengubah array of objects menjadi **string JSON**.
2. `localStorage.setItem(STORAGE_KEY, data)` menyimpan string itu dengan key `"stockify-products"`.
3. localStorage hanya menerima string, jadi object/array harus diubah dulu.

**Kenapa perlu `JSON.stringify()`?**

localStorage menyimpan pasangan key-value berupa **string**. Kalau array disimpan langsung, JavaScript mengubahnya menjadi `"[object Object],[object Object],..."` dan datanya rusak. `JSON.stringify()` menghasilkan teks yang masih menyimpan seluruh struktur, dan bisa dibaca kembali dengan `JSON.parse()`.

**Hasil tes (simulasi)**

| Yang dicek | Hasil |
|---|---|
| Key yang muncul | `"stockify-products"` ✅ |
| Tipe value | `string` ✅ |
| `JSON.parse()` hasilnya | array berisi 8 produk ✅ |
| Produk pertama | id 1, Mechanical Keyboard, Electronics, 450000, 12 ✅ |

**Catatan:** function ini dipanggil di TODO 7.3 — setelah data berubah di `addProduct`, `deleteProduct`, dan `updateProduct`.

---

### TODO 7.2 — `loadProducts()`

**Lokasi:** `js/script.js`, bagian 11 (Level 7)

**Tujuan:** membaca data dari localStorage saat halaman dibuka. Kalau belum ada data, tetap pakai dummy data.

**Kode**
```javascript
function loadProducts() {
  // Tulis kode kamu di sini
  const data = localStorage.getItem(STORAGE_KEY);
  if (data !== null) {
    products = JSON.parse(data);
  }
}
```

**Cara kerja**
1. `localStorage.getItem(STORAGE_KEY)` mengambil string dari localStorage. Kalau key belum pernah disimpan, hasilnya `null`.
2. `if (data !== null)` hanya menjalankan proses berikutnya kalau memang ada data.
3. `JSON.parse(data)` mengubah string JSON kembali menjadi array of objects.
4. `products = ...` mengganti isi array. Ini boleh karena `products` dideklarasikan dengan `let`.
5. Kalau hasilnya `null`, blok `if` dilewati, sehingga `products` tetap berisi dummy data.

**Kenapa hasil `getItem()` harus dicek `null` dulu?**

`JSON.parse(null)` memang tidak error (hasilnya `null`), tetapi `products` akan menjadi `null`. Setelah itu `products.length` atau `products.forEach` akan error. Pengecekan membuat aplikasi tetap memakai dummy data saat pertama kali dibuka.

**Hasil tes (simulasi)**

| Kondisi localStorage | Hasil |
|---|---|
| Kosong | `products.length` tetap `8` (dummy) ✅ |
| Berisi 2 produk | `products` menjadi 2 produk tersimpan ✅ |

**Catatan:** `loadProducts()` dipanggil **paling awal** di Program Start (TODO 7.3), sebelum `applyFilters()` dan `updateStats()`.

---

### TODO 7.3 — Memanggil `loadProducts()` dan `saveProducts()`

**Lokasi:** `js/script.js`, Program Start + `addProduct`, `deleteProduct`, `updateProduct`

**Tujuan:** data dimuat saat halaman dibuka dan disimpan setiap kali berubah.

**Kode**
```javascript
// Program Start (paling atas)
loadProducts();
applyFilters();
updateStats();

// addProduct
products.push(newObject);
...
saveProducts();

// deleteProduct
products = products.filter(...);
...
saveProducts();

// updateProduct
products = products.map(...);
...
saveProducts();
```

**Update setelah refactoring:** Program Start sekarang memanggil `loadProducts(); refreshUI();`. Lihat bagian **Refactoring: `refreshUI()`** di bawah.

**Cara kerja**
1. `loadProducts()` dijalankan paling awal. Kalau ada data tersimpan, `products` diganti dengan data itu; kalau tidak, dummy tetap dipakai.
2. `applyFilters()` dan `updateStats()` baru dijalankan setelahnya, sehingga membaca data yang benar.
3. Setiap function yang mengubah `products` memanggil `saveProducts()` di akhir, sehingga localStorage selalu sama dengan data di memori.

**Kenapa `loadProducts()` harus paling awal?**

Kalau ditaruh setelah `applyFilters()`, tabel sudah terlanjur digambar dengan dummy data. Setelah `loadProducts()` mengganti `products`, tampilan **tidak otomatis digambar ulang** — tabel tetap menampilkan dummy sampai ada event berikutnya. `updateStats()` juga bisa menampilkan angka yang tidak cocok dengan tabel.

**Hasil tes (simulasi "refresh")**

| Skenario | Hasil |
|---|---|
| Buka pertama, storage kosong | 8 dummy; storage langsung berisi 8 dummy karena `refreshUI()` memanggil `saveProducts()` saat start |
| Tambah Gaming Mouse | storage berisi 9 produk |
| Buka ulang | 9 baris, kartu 9, Gaming Mouse ada ✅ |
| Hapus id 1 lalu buka ulang | 8 produk, id 1 tidak ada ✅ |
| Update id 2 lalu buka ulang | harga 160000, stok 35 ✅ |

**Learning Note — jawaban pertanyaan pemahaman (2026-12-05)**

Pertanyaan: kalau `loadProducts()` dipanggil setelah `applyFilters()`, apa yang tampil?

Jawaban user **benar**: data dummy terlanjur tampil. Penjelasan: `applyFilters()` menggambar tabel dari `products` saat itu (masih dummy). Setelah `loadProducts()` mengganti `products`, tidak ada render ulang, jadi tabel tetap dummy sampai event berikutnya.

Pertanyaan kedua: kalau `saveProducts()` ditaruh **sebelum** `products.push(newObject)`, apa yang tersimpan?

Jawaban user **benar**: object baru tidak ikut tersimpan. Penjelasan: `saveProducts()` membaca `products` **saat itu juga**. Kalau dipanggil sebelum `push`, array yang di-stringify masih berisi data lama. Urutannya harus: ubah data dulu → baru simpan.

Pertanyaan ketiga: kalau localStorage berisi `[]`, kenapa `loadProducts()` tidak mengembalikan 8 dummy?

Jawaban user: karena data diambil dari localStorage, dan dummy sudah ikut tersimpan di sana. **Arahnya benar, dengan satu koreksi:** saat itu isi localStorage bukan dummy lagi, melainkan `[]` (hasil `saveProducts()` setelah semua produk dihapus). Yang menentukan dummy dipakai atau tidak adalah pengecekan `data !== null`: karena `[]` **bukan** `null`, blok `if` tetap jalan dan `products = JSON.parse("[]")` menghasilkan array kosong. Dummy hanya dipakai kalau key belum ada (`getItem` → `null`).

---

### Refactoring: `refreshUI()`

**Lokasi:** `js/script.js`, bagian 12 (Refresh UI); dipakai di bagian 6–8 (CRUD) dan bagian 14 (Program Start)

**Kode asli user (setelah dipindah & dipakai di CRUD)**
```javascript
// Bagian 12
function refreshUI() {
  // loadProducts() sengaja TIDAK dipanggil di sini.
  saveProducts();
  applyFilters();
  updateStats();
}

// Contoh di addProduct
products.push(newObject);
// Dulu tiga baris ini dipanggil terpisah:
//   applyFilters();
//   updateStats();
//   saveProducts();
// Diganti refreshUI() karena ketiganya selalu dipanggil berurutan
// setelah products berubah.
refreshUI();
showToast("Product added successfully");
```

**Tujuan:** membungkus tiga langkah yang selalu berulang setelah data berubah, supaya cukup dipanggil sekali.

**Cara kerja**
1. `saveProducts()` menyimpan `products` terbaru ke localStorage.
2. `applyFilters()` menggambar ulang tabel sesuai pencarian/filter aktif.
3. `updateStats()` memperbarui kartu statistik.

**Kenapa `saveProducts()` boleh jalan sebelum `applyFilters()`?**

`applyFilters()` hanya **membaca** `products` untuk menggambar tabel; ia tidak mengubah array. Jadi urutan simpan vs gambar tidak memengaruhi isi localStorage. Yang menentukan isi localStorage adalah kondisi `products` saat `saveProducts()` dipanggil. Selama data sudah diubah (`push`/`filter`/`map`) sebelum `refreshUI()`, hasilnya sama.

**Kenapa `loadProducts()` tidak boleh dimasukkan?**

`loadProducts()` **mengganti** `products` dengan isi localStorage. Kalau `refreshUI()` dipanggil setelah data berubah dan di dalamnya ada `loadProducts()`, perubahan tadi akan tertimpa data lama sebelum sempat disimpan.

Hasil simulasi dengan `loadProducts()` di dalam `refreshUI()`:

```
products.push({ id: 999, ... })
refreshUI()   // loadProducts() -> products kembali 8 -> saveProducts() menyimpan 8
produk id 999 masih ada? false
```

**Status saat ini (2026-12-05)**
- `refreshUI()` dipakai di Program Start dan di `addProduct`, `deleteProduct`, `updateProduct`.
- Kode lama di ketiga function CRUD tetap disimpan sebagai komentar beserta alasannya.
- Karena Program Start memanggil `refreshUI()`, 8 dummy langsung tersimpan ke localStorage pada kunjungan pertama.

**Learning Note — jawaban pertanyaan pemahaman (2026-12-05)**

Pertanyaan: kenapa `applyFilters()` tidak bisa mengubah isi localStorage, walaupun dipanggil sebelum `saveProducts()`?

Jawaban user: "karena filter-nya membaca dan mencari sesuai callback." **Arahnya benar.** Tambahan: `products.filter(callback)` mengembalikan array **baru** berisi item yang lolos callback; array `products` asli tidak diubah. `applyFilters()` hanya memakai hasil itu untuk `renderProducts()` dan tidak memanggil `saveProducts()`. localStorage baru berubah ketika `saveProducts()` dijalankan.

---

### Bonus — Tutup modal: klik overlay & tombol Escape

**Lokasi:** `js/script.js`, bagian 13 (Event Listeners)

**Kode asli user**
```javascript
// Klik area gelap (overlay)
productModal.addEventListener("click", function (event) {
  if (event.target === event.currentTarget) {
    closeProductModal();
  }
});

// Tombol Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProductModal();
  }
});
```

**Alur klik overlay**
1. Modal sedang terbuka (punya class `is-open`).
2. Klik di mana pun di dalam modal memicu listener overlay, karena event **bubbling** naik dari elemen yang diklik.
3. Saat listener berjalan: `event.target` = elemen yang benar-benar diklik, `event.currentTarget` = `#product-modal`.
4. Kalau keduanya sama, berarti yang diklik memang area gelap → `closeProductModal()`.
5. Kalau berbeda (input, judul, tombol), `if` dilewati → modal tetap terbuka.

**Alur tombol Escape**
1. Listener dipasang di `document`, jadi menangkap `keydown` dari mana pun.
2. `event.key` berisi nama tombol yang ditekan.
3. Hanya `"Escape"` yang masuk ke `if`; tombol lain diabaikan.
4. `closeProductModal()` menutup modal sekaligus mereset form dan mode Add/Edit.

**Kenapa harus ada pengecekan (`if`) di dua tempat itu?**

- Tanpa `if` di overlay: semua klik di dalam modal (termasuk saat mengetik di input) akan menutup modal.
- Tanpa `if` di `keydown`: semua tombol (huruf, Enter, Backspace) akan menutup modal.

**Hasil verifikasi (Chrome headless, 2026-12-06)**

| Aksi | Hasil |
|---|---|
| Buka modal → klik area gelap | modal tertutup |
| Buka modal → klik input / judul | modal tetap terbuka |
| Buka modal → tekan `Escape` | modal tertutup |
| Buka modal → tekan `Enter` atau huruf | modal tetap terbuka |
| Tekan `Escape` saat modal sudah tertutup | tidak error |

**Learning Note**
- Pertanyaan: kenapa listener Escape di `document`, bukan `productModal`? Jawaban user: "karena tombol bisa ditekan kapan saja." **Benar.** `document` adalah induk paling atas, jadi selalu menerima event keyboard dari elemen mana pun yang sedang fokus.
- `(event) => { ... }` (arrow function) dan `function (event) { ... }` berperilaku sama di sini. Nama `event` hanya konvensi; nama lain juga boleh.

---

## Future Development

Setelah frontend selesai, Stockify dapat dikembangkan menjadi aplikasi full-stack:

- **PHP** sebagai backend (menyediakan data lewat API).
- **MySQL** sebagai database. Struktur object produk (`id`, `name`, `category`, `price`, `stock`) sudah dirancang supaya mudah menjadi tabel database.
- **localStorage** nantinya diganti dengan Fetch API untuk mengambil dan mengirim data ke server.

Untuk saat ini, fokusnya adalah fundamental JavaScript.
