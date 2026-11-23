# 📸 PANDUAN LENGKAP MENGGANTI FOTO PAWPIE

Halo bro! Semua foto anabul, produk petshop, dan logo sudah tersusun rapi di folder `public/images/`.
Sistem sudah dibuat otomatis: **kamu cukup drag & drop / copy-paste foto baru kamu ke folder ini dengan nama file yang sama**, dan website akan langsung otomatis ter-update!

---

## 📁 1. FOLDER FOTO ANABUL / HEWAN
📂 **Lokasi:** `public/images/pets/`

| Nama File | Nama Hewan di Web | Ras & Keterangan |
| :--- | :--- | :--- |
| `pet-1.jpg` | **Mochi 🍡** | Kucing British Shorthair Lilac |
| `pet-2.jpg` | **Boba 🧋** | Anjing Toy Poodle Apricot |
| `pet-3.jpg` | **Snowy 🐰** | Kelinci Holland Lop |
| `default-cat.jpg` | *Foto Baru Kucing* | Dipakai saat user daftar kucing baru |
| `default-dog.jpg` | *Foto Baru Anjing* | Dipakai saat user daftar anjing baru |
| `default-rabbit.jpg` | *Foto Baru Kelinci* | Dipakai saat user daftar kelinci baru |

---

## 📁 2. FOLDER FOTO PRODUK PETSHOP
📂 **Lokasi:** `public/images/products/`

| Nama File | Nama Produk di E-Catalog | Kategori |
| :--- | :--- | :--- |
| `product-1.jpg` | **Strawberry Milk Creamy Cat Treat 🍓🐾** | Snack & Vitamin |
| `product-2.jpg` | **Royal Canin Hair & Skin Adult 2kg** | Pakan Kering |
| `product-3.jpg` | **Matcha Tofu Cat Litter 7L** | Pasir Toilet Eco Flush |
| `product-4.jpg` | **Paw Gentle Cloud Slicker Brush** | Sisir Aksesoris |
| `product-5.jpg` | **Organic Strawberry Fur Conditioning Mist** | Shampo & Care Spray |
| `product-6.jpg` | **Dental Chews Bone Mint Vanilla** | Camilan Pembersih Gigi |

---

## 📁 3. LOGO RESMI
📂 **Lokasi:** `public/images/pawpie-logo.png`
* Logo utama berbentuk lingkaran stiker transparan PAWPIE (Anjing & Kucing lucu bersanding).

---

## 💡 TIPS & KELEBIHAN SISTEM INI:
1. **Dukungan Format Fleksibel:** Kamu bisa pakai format `.jpg` maupun `.png`. Sistem dilengkapi *auto-fallback* pintar sehingga jika kamu memasukkan `.png`, web tetap mendeteksinya tanpa error!
2. **Ukuran Ideal:** Disarankan foto berasio **1:1 (Persegi/Kotak)**, misalnya ukuran `400 x 400` atau `500 x 500` piksel agar tampilan di kartu rapi dan presisi.
3. **Live Reload:** Saat dev server aktif (`npm run dev`), setiap kali kamu menimpa file foto di folder ini, browser akan langsung me-refresh dan menampilkan foto barumu secara instan!
