# 🌟 Kata-Kata Hari Ini

## 📖 Description
**Kata-Kata Hari Ini** adalah sebuah website interaktif untuk menampilkan kutipan inspirasional dari tokoh-tokoh terkenal secara acak.  
Website ini dibuat untuk memberikan pengalaman sederhana namun bermakna: pengguna bisa mendapatkan motivasi baru setiap hari, menyimpan kutipan favorit, dan menyalinnya dengan mudah.  

Latar belakang proyek: banyak orang membutuhkan dorongan motivasi dalam aktivitas sehari-hari. Dengan menyediakan kutipan bijak secara instan, aplikasi ini menjadi teman ringan yang dapat diakses kapan saja.  

---

## 📸 Screenshots

Berikut adalah beberapa tampilan dari website **Kata-Kata Hari Ini**:

![Halaman Utama Tema Terang](images/preview1.png)  
*Halaman utama website dengan tema terang. Kutipan yang muncul dapat di-copy serta disimpan sebagai favorit.*

![Halaman Utama Tema Gelap](images/preview2.png)  
*Halaman utama website dengan tema gelap. Kutipan yang muncul dapat di-copy serta disimpan sebagai favorit.*

![Sidebar Favorit](images/preview3.png)  
*Sidebar yang menampilkan daftar kutipan favorit. Kutipan favorit dapat dibuka kembali ataupun dapat dihapus dari daftar favorit.*


- 👉 [Live Demo on Netlify](https://katakata-hari-ini.netlify.app)  

---

## 🛠 Technologies Used
- **HTML5** → struktur konten aplikasi.
- **CSS3 (vanilla, responsive)** → styling, tema dark/light, animasi sidebar.
- **JavaScript (vanilla, ES6)** → logika aplikasi (generate kutipan, favorit, copy).
- **LocalStorage API** → penyimpanan kutipan favorit di browser.
- **JSON file** → sumber data kutipan.
- **Netlify** → deployment hosting statis gratis dengan HTTPS.

**Alasan pemilihan teknologi:**
- **Ringan & sederhana** → cocok untuk aplikasi statis, tidak perlu menggunakan framework berat.  
- **Mudah dipelihara** → data kutipan terpisah dalam JSON, dapat diperbarui tanpa ubah kode.  
- **Fokus UX** → LocalStorage dipilih agar favorit tetap tersimpan tanpa database eksternal.  
- **Deployment cepat** → Netlify memungkinkan publikasi hanya dengan drag & drop folder project.  

---

## ✨ Features
- 🎲 **Generate Random Quote** → tampilkan kutipan secara acak dari dataset JSON.  
- ⭐ **Favorites** → simpan kutipan favorit, dilengkapi:
  - Nomor urut.
  - Nama tokoh & perannya.
  - Tanggal & waktu kutipan ditambahkan.
- 📋 **Copy to Clipboard** → kutipan dapat dengan mudah disalin ke clipboard.  
- 🌓 **Dark/Light Theme Toggle** → pengaturan tema gelap / terang sesuai kenyamanan pengguna.  
- 📑 **Favorites Sidebar (kanan)** → daftar kutipan favorit dengan:
  - Tombol **hapus** favorit.
  - Tombol **close** sidebar.
  - Sidebar mendorong layout aplikasi agar responsif dan tidak menutupi konten.  

---

## ⚙️ Setup Instructions
● Clone repository ke komputer lokal  
```
git clone https://github.com/username/kata-kata-hari-ini.git
```

● Masuk ke folder project  
```
cd kata-kata-hari-ini
```

● Jalankan secara lokal  
– Buka file `index.html` langsung di browser, atau  
– Gunakan ekstensi *Live Server* di VS Code untuk pengalaman lebih baik  

● Deploy (opsional)  
– **Netlify**: Login ke https://app.netlify.com/, klik *Add new site → Deploy manually*, lalu drag & drop seluruh folder project.  
– **Vercel**: Login ke https://vercel.com/, hubungkan repository GitHub, Vercel akan otomatis build & deploy.  
– **Firebase Hosting**: Pastikan Firebase CLI sudah terinstal, lalu jalankan:  
```
firebase init
firebase deploy
```

---

## 🤖 AI Support Explanation
Dalam tahap pengembangan, proyek ini memanfaatkan **IBM Granite AI** untuk:  
● Menghasilkan dataset kutipan (file JSON) yang berisi kutipan inspiratif lengkap dengan nama tokoh, peran, dan foto.  
● Mempercepat proses pengumpulan data, sehingga developer dapat fokus pada pembuatan fitur aplikasi.  
● Membantu dokumentasi (misalnya README, ide fitur, alur teknis) dan mempercepat eksplorasi solusi styling dan struktur kode.

Penting dicatat bahwa **AI tidak disertakan dalam produk akhir**. AI hanya digunakan sebagai **alat bantu** selama fase pengembangan (misalnya untuk menghasilkan data dummy, inspirasi kutipan, dan dokumentasi). Produk akhir tetap berjalan sepenuhnya dengan teknologi web murni tanpa ketergantungan pada AI.

---

