# Portofolio & CV Digital — Mohamad Rizki Firdous

Website portofolio satu halaman dengan tema biru profesional. Dibuat dengan HTML, CSS, dan JavaScript murni, tanpa proses build.

## Fitur
- Hero dengan foto Rizki di gokart listrik (bingkai bulat), mockup laptop LinkedIn, teks peran berganti (Team Leader, Inspeksi & Pemeliharaan, dst.), dan panel informasi
- Alur halaman: Home → About (kepemimpinan & statistik) → Education (cincin IPK 3,38) → Skills → Experience → Projects → Achievements (sorotan kepemimpinan + sertifikat) → Gallery → Contact (salin email + form pesan cepat)
- Navbar tetap dengan indikator section aktif, menu mobile, dan progress bar scroll
- Animasi scroll reveal, floating, parallax, dan teks bertahap (mati otomatis bila perangkat memakai *reduced motion*)
- Filter proyek dan sertifikat, modal detail proyek, lightbox galeri, dan penampil sertifikat
- Tombol Download CV (PDF)

## Struktur
```
index.html          struktur halaman
css/style.css       tampilan, warna (lihat :root), responsif
js/data.js          SEMUA isi website — edit di sini
js/main.js          render konten, animasi, interaksi
js/icons.js         ikon SVG (Lucide, Simple Icons)
assets/             foto, font, CV
vercel.json         konfigurasi deploy
```

## Menjalankan di komputer
Buka `index.html` di browser, atau jalankan `python -m http.server 8000` lalu buka http://localhost:8000.

## Memperbarui isi
Edit `js/data.js`:
- IPK: `profile.gpa` (sekarang 3,38; cincin IPK di bagian Education ikut menyesuaikan)
- Kata kepemimpinan: `profile.intro`, `profile.roles` (teks berganti di hero), `about.leadership`, dan `leadership` (kartu di Achievements)
- Instagram / GitHub: `contact.instagram`, `contact.github`
- Foto TechComFest: `experience` dan `gallery` (taruh file di `assets/img/`)
- Gambar sertifikat: taruh di `assets/img/certificates/`, isi `certificates[].image`
- CV baru: timpa `assets/cv/CV_Mohamad_Rizki_Firdous.pdf`
- Foto hero: timpa `assets/img/rizki-ev.jpg`. Untuk bingkai kotak membulat, ubah `class="portrait"` menjadi `class="portrait sq"` di `index.html`

Sertifikat ditampilkan dari Google Drive, jadi atur akses tiap file ke **Siapa saja yang memiliki link**.

## Upload ke GitHub
1. Buat repository baru di github.com (tanpa README).
2. Di folder proyek ini:
```bash
git init
git add .
git commit -m "Website portofolio pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```
Tanpa terminal: di halaman repository pilih **uploading an existing file**, lalu seret semua isi folder.

## Deploy ke Vercel
1. Masuk ke vercel.com dengan akun GitHub.
2. **Add New > Project**, pilih repository ini.
3. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan.
4. Klik **Deploy**.

## Proses Vibe Coding
Website dibuat dengan bantuan AI (Claude) berdasarkan prompt tertulis:
1. Prompt awal: struktur section, animasi, dan interaksi.
2. Prompt revisi: hero baru (foto di kiri, identitas di kanan) dan palet biru-putih-kuning.
3. Arahan tambahan: foto utama, screenshot di dalam mockup laptop, IPK, dan pengalaman TechComFest 2026.
4. Revisi lanjutan: alur halaman disamakan dengan portofolio Nisrina, IPK 3,38, kata-kata kepemimpinan dari CV, dan foto hero gokart listrik dengan bingkai bulat.
5. Pengujian: desktop, tablet, HP, modal, navigasi, dan unduh CV.

> Tambahkan catatan revisi Anda sendiri di sini, beserta tautan website hasil deploy.
