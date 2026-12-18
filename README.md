# Portofolio Rian Fadila

## Menjalankan situs

Gunakan Node.js 22.20 atau lebih baru. Jalankan `npm ci` jika dependensi belum terpasang, lalu `npm start`. Buka http://127.0.0.1:8787/#contact. Untuk pengujian lokal tanpa email nyata, jalankan `npm test`.

## Mengaktifkan Gmail

1. Aktifkan verifikasi dua langkah dan buat sandi aplikasi di https://myaccount.google.com/apppasswords untuk akun pengirim.
2. Jika .env belum ada, salin .env.example menjadi .env. Isi GMAIL_USER dan GMAIL_APP_PASSWORD dengan akun pengirim dan sandi aplikasinya. Jangan gunakan kata sandi utama. Server membaca konfigurasi setiap kali menerima pesan.
3. Penerima tetap di server.js adalah rianfadila.tpm4@gmail.com. Reply-To memakai email pengunjung. Status berhasil berarti SMTP menerima pesan, bukan jaminan pesan masuk ke kotak utama.

## Menambahkan sertifikat

Isi daftar `certificates` di `js/data.js` dengan satu objek per sertifikat.
Entri baru masuk ke Pelatihan secara otomatis. Tambahkan `category: "certification"` untuk memasukkannya ke Sertifikasi.

```js
certificates: [
  { title: "Nama sertifikat", issuer: "Nama penerbit", date: "2026-01", url: "assets/certificates/nama.pdf" }
],
```

Gunakan URL verifikasi HTTPS atau simpan berkas publik di `assets/certificates/`. Gunakan nama berkas tanpa spasi, hanya huruf, angka, tanda hubung, atau garis bawah dengan ekstensi PDF, JPG, JPEG, atau PNG. Semua berkas dengan format tersebut di folder ini dapat dibuka langsung melalui server. Tanpa URL, kartu hanya menampilkan informasi sertifikat.

Untuk pratinjau PDF lokal, tambahkan `preview: true` pada entri sertifikat. Simpan halaman pertama sebagai dua JPEG di folder yang sama. Untuk `nama.pdf`, gunakan `nama-thumb.jpg` (lebar 680 piksel) dan `nama-preview.jpg` (lebar 1650 piksel). Jika gambar belum siap, biarkan properti ini kosong agar kartu tetap menampilkan tautan PDF.

## Publikasi

Gunakan hosting Node.js dengan HTTPS dan akses SMTP keluar ke smtp.gmail.com port 465. Atur HOST=0.0.0.0 bila diperlukan oleh hosting, PORT sesuai layanan, dan kredensial melalui pengaturan rahasia hosting. Jangan unggah .env atau gunakan server statis untuk membagikan folder proyek. Server hanya menyajikan berkas publik yang terdaftar. Batas pengiriman 5 percobaan per 10 menit per alamat koneksi, disimpan dalam memori. Jika menggunakan reverse proxy, batas ini bisa berlaku bersama untuk pengunjung yang melewati proxy tersebut.

Ubah isi profil dan proyek di js/data.js. Bila alamat penerima berubah, perbarui juga server.js dan pengujiannya.
