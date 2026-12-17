# 💛 Untuk Nabila Salsa Oktrino

Halaman kecil berisi kata-kata semangat, kartu semangat, tombol anti-badmood, dan satu game receh
(**Tangkap Bintang**). Dibuat khusus supaya dia nggak badmood.

Semua statis — HTML, CSS, JavaScript biasa. Nggak ada build, nggak ada install, nggak ada dependensi.

## Isi halaman

| Bagian | Isi |
| --- | --- |
| Hero | Sapaan + judul besar |
| Foto | Fotonya dipasang berbingkai kayak polaroid |
| Tombol badmood | Sekali tekan → langsung keluar kalimat penyemangat acak |
| Kartu semangat | 14 kalimat, ditarik satu per satu, bisa diacak ulang |
| Tangkap bintang | Game 30 detik: kejar bintang jatuh pakai keranjang, hati = 3 poin |
| Alasan kamu | Daftar kenapa dia layak dicintai |

## Cara jalanin di komputer

Buka `index.html` langsung di browser, atau jalankan server kecil:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Lalu buka `http://localhost:8000`.

## Cara upload ke GitHub + deploy otomatis

### 1. Buat repository

Buat repo baru di GitHub (nama bebas, contoh: `untuk-nabila`), **tanpa** README, `.gitignore`, atau lisensi.

### 2. Push kodenya

Dari folder ini, jalankan:

```bash
git init
git add .
git commit -m "Untuk Nabila: kata semangat + game tangkap bintang"
git branch -M main
git remote add origin https://github.com/USERNAME/UNTUK-NABILA.git
git push -u origin main
```

Ganti `USERNAME` dan `UNTUK-NABILA` dengan punya kamu.

### 3. Nyalakan GitHub Pages

1. Buka tab **Settings** di repository.
2. Pilih **Pages** di menu kiri.
3. Di bagian **Build and deployment**, pilih **Source: GitHub Actions**.
4. Simpan.

Workflow di `.github/workflows/deploy.yml` jalan otomatis tiap kali kamu push ke `main`.
Tunggu 1–2 menit di tab **Actions**, selesai. Situsnya ada di:

```
https://USERNAME.github.io/UNTUK-NABILA/
```

### 4. Update isi kata-kata

Semua teks ada di dua tempat, ganti lalu push:

- `index.html` — judul, sapaan, daftar alasan.
- `app.js` — array `QUOTES` (kartu semangat) dan `PEP_TALKS` (tombol badmood).
- Durasi game: `DURATION` di `app.js` (default 30 detik).

## Aksesibilitas

- Game bisa dimainkan pakai keyboard (`←` `→`), bukan cuma mouse/touch.
- Semua teks punya kontras kuat dan fokus keyboard terlihat.
- Animasi dekoratif otomatis mati kalau perangkat mengaktifkan *reduce motion*.
