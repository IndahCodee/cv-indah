# Website CV Indah Tri Hartini

Website statis bertema cokelat–pink dengan ilustrasi ruang kerja interaktif. Isi profesional bersumber dari CV yang diberikan, dengan tambahan penghargaan lulusan terbaik saat wisuda sesuai informasi pemilik CV. Website berbahasa Inggris, mengikuti bahasa CV.

## Cara tercepat: GitHub Pages

1. Ekstrak ZIP ini di komputer. Buka folder `indah-cv-website` hasil ekstraksi.
2. Masuk ke GitHub dan buat repository baru. Gunakan **Public** jika memakai GitHub Free.
3. Pilih nama repository:
   - Untuk alamat utama: `USERNAME.github.io`, dengan USERNAME diganti username GitHub yang benar.
   - Untuk alamat proyek: nama bebas, misalnya `portfolio`.
   - CV mencantumkan `indahcodee.github.io`. Jika akun yang dipakai memang `indahcodee`, nama repository utama adalah `indahcodee.github.io`.
4. Di repository, pilih **Add file → Upload files**. Unggah **isi folder** hasil ekstraksi, bukan file ZIP dan bukan folder pembungkusnya. `index.html` harus langsung terlihat di halaman utama repository, sejajar dengan `styles.css`, `script.js`, dan folder `assets`.
5. Klik **Commit changes**.
6. Buka **Settings → Pages**. Pada **Build and deployment**, pilih:
   - **Source:** Deploy from a branch
   - **Branch:** main
   - **Folder:** / (root)
7. Klik **Save**. Tunggu proses GitHub Pages selesai. Alamat website akan muncul di halaman **Settings → Pages**.

Website ini tidak memerlukan npm install, database, API key, atau proses build untuk di-host. Semua jalur CSS, JavaScript, font, favicon dan PDF bersifat relatif sehingga mendukung repository utama maupun repository proyek.

**Jika repository sudah berisi website lain:** simpan salinannya terlebih dahulu, atau gunakan repository baru. Mengganti `index.html` akan mengganti halaman utamanya. Jangan menghapus folder proyek lain yang sudah ada.

Dokumentasi resmi: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## File yang dipakai website

| File | Fungsi |
| --- | --- |
| `index.html` | Isi CV, struktur halaman, ilustrasi SVG |
| `styles.css` | Warna, tipografi, layout responsif, animasi |
| `script.js` | Tema, navigasi ponsel, filter publikasi, salin email |
| `assets/CV_Indah_Tri_Hartini.pdf` | PDF asli untuk tombol Download CV |
| `assets/*.woff` | Font lokal; tidak bergantung pada Google Fonts |
| `assets/favicon.svg` | Ikon tab browser |
| `assets/*LICENSE.txt` | Lisensi font yang disertakan |
| `.nojekyll` | Menonaktifkan pemrosesan Jekyll |
| `package.json`, `preview.mjs` | Pratinjau lokal opsional; tidak diperlukan oleh GitHub Pages |

Jika `.nojekyll` tidak terlihat di komputer, itu adalah file tersembunyi. Di macOS, tekan **Command + Shift + .** untuk menampilkannya. Dengan konten statis pada paket ini, file HTML/CSS/JS tetap dapat dipublikasikan oleh GitHub Pages tanpa build khusus.

## Mencoba di komputer sebelum upload

Buka `index.html` langsung di browser. Untuk pratinjau paling konsisten dan fungsi salin email, gunakan salah satu server lokal berikut dari dalam folder website:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`. Jika memakai Node.js, alternatifnya:

```bash
npm run dev
```

Lalu buka `http://localhost:4173`. Tidak ada paket tambahan yang perlu di-install.

## Interaksi yang bisa dicoba

- **Lampu di meja / tombol bulan di header:** beralih antara Blush Afternoon dan Cocoa Evening. Pilihan diingat pada browser.
- **Laptop:** menuju proyek otomasi.
- **Buku:** menuju riset dan publikasi.
- **Amplop:** menuju kontak.
- **Pause motion:** menghentikan animasi dekoratif. Preferensi reduced motion pada perangkat juga dihormati.
- **Pengalaman kerja:** klik judul untuk membuka atau menutup detail.
- **Filter riset:** All work, Published, atau Under review.
- **Copy email:** menyalin alamat email. Jika akses clipboard tidak tersedia, alamat dipilih agar bisa disalin manual.
- **Download CV:** mengunduh PDF asli yang disertakan.
- **Menu ponsel:** navigasi lipat; bisa ditutup dengan Escape.

Animasi meliputi uap kopi, awan dan kelopak yang bergerak pelan, tanaman bergoyang, grafik laptop, efek hover pada objek dan kartu, serta kemunculan bagian saat di-scroll. Tidak ada audio otomatis, pelacak, atau permintaan layanan eksternal untuk merender halaman.

## Mengubah konten

- Edit teks, tanggal kerja, judul publikasi dan tautan di `index.html`.
- Warna utama ada pada `:root` dan `[data-theme=cocoa]` di bagian awal `styles.css`.
- Ganti PDF di `assets` dengan nama yang sama untuk memperbarui CV unduhan.
- Jika email berubah, perbarui alamat pada `index.html` **dan** `script.js`.
- Ubah tahun footer saat diperlukan.
- Status pekerjaan dan riset mengikuti CV November 2026. Manuskrip Accounting Forum diberi label **under review**; ZISWAFier Lite diberi label **prototype**. Perbarui status ketika informasi resminya berubah.
- Gambar pada kartu proyek adalah ilustrasi alur, bukan screenshot produk atau bukti hasil pengukuran.

Paket ini siap diunggah, tetapi belum dipublikasikan atau di-push ke akun GitHub mana pun.
