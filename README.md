# Sakinah Mukenah - Premium Muslim Wear

## Deskripsi
Website e-commerce sederhana untuk brand **Sakinah Mukenah**, yang menyediakan berbagai koleksi mukenah premium dengan bahan berkualitas tinggi. Website ini dirancang untuk memberikan pengalaman belanja yang nyaman dengan desain elegan dan modern.

Fitur unggulan meliputi katalog produk interaktif, keranjang belanja yang dinamis, checkout langsung via WhatsApp, serta asisten virtual (Chatbot) yang siap membantu menjawab pertanyaan pelanggan.

## Fitur Utama

### 🛍️ E-Commerce Features
- **Katalog Produk**: Menampilkan daftar produk mukenah dengan gambar, deskripsi, dan harga.
- **Keranjang Belanja (Shopping Cart)**:
  - Menambahkan produk ke keranjang.
  - Mengubah jumlah item (tambah/kurang).
  - Menghapus item dari keranjang.
  - Penyimpanan data keranjang menggunakan `LocalStorage` (keranjang tidak hilang saat browser di-refresh).
- **Checkout WhatsApp**: Mengirim detail pesanan (nama barang, jumlah, total harga) secara otomatis ke WhatsApp admin untuk proses pembayaran.

### 💬 Sakinah AI Assistant (Chatbot)
Fitur chatbot cerdas yang dapat menjawab pertanyaan seputar:
- Harga dan biaya produk.
- Kualitas dan jenis bahan (Sutra Armani, Katun Jepang).
- Informasi pengiriman dan ongkos kirim.
- Cara pemesanan.
- Lokasi toko offline.
- Ketersediaan warna dan motif.

### 📱 Desain Responsif
- Tampilan yang optimal dan responsif untuk berbagai perangkat (Desktop, Tablet, dan Smartphone).
- Navigasi yang mudah digunakan (Hamburger menu pada mobile).

## Teknologi yang Digunakan
- **HTML5**: Struktur semantik halaman web.
- **CSS3**: Styling manual (Vanilla CSS) tanpa framework CSS berat, mencakup animasi dan layout modern (Flexbox/Grid).
- **JavaScript (ES6+)**: Logika aplikasi untuk manajemen keranjang, interaksi DOM, dan simulasi respon AI pada chatbot.
- **Font Awesome**: Ikon vektor untuk UI yang lebih menarik.
- **Google Fonts**: Tipografi premium (Playfair Display & Lato).

## Cara Menjalankan Project
Project ini adalah static web page, sehingga tidak memerlukan instalasi backend khusus.

1. **Download/Clone** repository ini ke komputer Anda.
2. Pastikan file gambar tersedia di folder `images/` (jika ada).
3. Buka file `index.html` menggunakan browser modern (Chrome, Firefox, Edge, Safari).
   - Bisa dengan cara double-click file `index.html`.
   - Atau klik kanan > Open with > Google Chrome.
4. Website siap dijalankan!

## Struktur File
- `index.html`: File utama yang memuat struktur website.
- `styles.css`: File CSS utama untuk styling halaman landing dan produk.
- `chatbot.css`: File CSS khusus untuk tampilan widget chatbot.
- `script.js`: Script utama untuk logika produk, keranjang belanja, dan checkout.
- `chatbot.js`: Script untuk menangani logika interaksi chatbot.
- `images/`: Folder penyimpanan aset gambar produk dan hero section.

## Lisensi
&copy; 2025 Sakinah Mukenah. All Rights Reserved.
