# BENAHI Website

Website landing page responsif untuk memperkenalkan aplikasi BENAHI (InfraReport).

## Isi folder
- `index.html` — struktur halaman
- `style.css` — tampilan dan responsive layout
- `script.js` — menu mobile, tahun otomatis, dan tombol download
- `assets/` — logo dan gambar showcase

## Menjalankan secara lokal
Cukup buka `index.html` di browser. Untuk pengalaman pengembangan yang lebih nyaman, gunakan ekstensi Live Server di Visual Studio Code.

## Mengaktifkan tombol Download Android
Saat APK sudah selesai dibuat:
1. Salin file APK ke folder `assets/`, misalnya `assets/benahi-release.apk`.
2. Buka `script.js`.
3. Ubah:
   `const APK_URL = "";`
   menjadi:
   `const APK_URL = "assets/benahi-release.apk";`
4. Simpan dan deploy ulang website.

Saat ini tombol sengaja menampilkan informasi bahwa APK belum tersedia, supaya pengunjung tidak diarahkan ke file yang belum ada.

## Deploy gratis

### GitHub Pages
1. Buat repository GitHub baru, misalnya `benahi-website`.
2. Upload seluruh isi folder ini ke root repository (pastikan `index.html` ada di root).
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu proses deploy selesai. URL website akan muncul di halaman Pages.

### Netlify
1. Buka https://app.netlify.com/drop
2. Drag-and-drop folder `benahi-website` (atau hasil ekstraknya).
3. Netlify akan memberikan URL website secara otomatis.
4. Domain bisa diubah melalui pengaturan Site configuration.

Catatan: website ini adalah landing page statis. Belum ada backend, autentikasi, atau integrasi Firebase, karena fungsinya saat ini hanya memperkenalkan aplikasi dan menyediakan tautan unduhan ketika APK sudah tersedia.
