# Catatan Keuangan Harian

Aplikasi sederhana untuk mencatat pemasukan dan pengeluaran harian. Data disimpan di Google Sheets, dan tampilannya berjalan di browser tanpa server tambahan.

## Fitur

- Kartu ringkasan: pemasukan dan pengeluaran hari ini, bulan ini, serta sisa saldo bulan ini
- Form tambah transaksi (pemasukan atau pengeluaran)
- Grafik batang pemasukan vs pengeluaran untuk 6 bulan terakhir
- Tabel transaksi per bulan, dengan fitur hapus
- Pilih bulan untuk melihat transaksi bulan tertentu

## Teknologi

- **Frontend:** HTML, CSS, dan JavaScript murni
- **Grafik:** Chart.js
- **Backend:** Google Apps Script
- **Penyimpanan data:** Google Sheets

## Struktur file

```
├── index.html   # Tampilan aplikasi
├── Code.gs      # Backend yang dijalankan di Google Apps Script
└── README.md
```

## Cara pasang

### 1. Siapkan spreadsheet dan Apps Script

1. Buat Google Sheets baru.
2. Buka **Extensions > Apps Script**.
3. Hapus isi default, lalu salin isi `Code.gs` ke editor.
4. Ganti nilai `TOKEN` di baris atas dengan kata sandi acak Anda sendiri. Simpan token ini, karena akan dipakai di langkah 4.
5. Klik **Save** (ikon disk).

Sheet bernama `Transaksi` akan dibuat otomatis saat aplikasi pertama kali dipakai.

### 2. Deploy sebagai Web App

1. Klik **Deploy > New deployment**.
2. Pilih tipe **Web app**.
3. Isi:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Klik **Deploy**, lalu salin **Web app URL** yang berakhiran `/exec`.

Setiap kali mengubah `Code.gs`, buat versi baru lewat **Deploy > Manage deployments > Edit > New version > Deploy**.

### 3. Jalankan aplikasi

Buka `index.html` di browser, atau gunakan GitHub Pages (lihat bagian di bawah).

### 4. Isi pengaturan

1. Klik tombol **Pengaturan** di pojok kanan atas.
2. Isi **URL Web App** dengan link `/exec` dari langkah 2.
3. Isi **Token** dengan nilai yang sama dengan `TOKEN` di `Code.gs`.
4. Klik **Simpan & muat ulang**.

Pengaturan disimpan di browser yang sedang dipakai. Jika membuka aplikasi dari perangkat atau browser lain, isi pengaturan ini lagi.

Ini sudah responsive

## Menjalankan di GitHub Pages

1. Buka **Settings > Pages** di repository ini.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Aplikasi akan tersedia di `https://USERNAME.github.io/NAMA-REPOSITORY/`.

## Catatan keamanan

- Jangan pernah memasukkan token asli ke dalam file yang diupload ke repository. Gunakan placeholder di `Code.gs`.
- Siapa pun yang memiliki URL Web App dan token dapat membaca atau menghapus data di spreadsheet. Jaga kerahasiaan keduanya.
- Jangan mengurutkan (sort) sheet `Transaksi` secara manual. Fitur hapus memakai nomor baris, sehingga urutan yang berubah bisa membuat baris yang salah terhapus.
