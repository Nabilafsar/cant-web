# Cant Web — Landing Page (Next.js + Tailwind CSS)

Landing page modern, responsif, dan siap dideploy langsung ke **Vercel** menggunakan framework **Next.js** (App Router) dan **Tailwind CSS**.

---

## 🚀 Fitur Utama

- **Framework**: Next.js (App Router & React Server Components)
- **Styling**: Tailwind CSS modern
- **Type Safety**: TypeScript bawaan
- **Optimalisasi**: Fast LCP, SEO-friendly metadata, performa tinggi
- **Deployment Ready**: Terkonfigurasi untuk Vercel (Zero-Config)

---

## 📁 Struktur Folder

```text
cant-web/
├── public/                 # Aset statis (gambar, icon, svg)
├── src/
│   ├── app/
│   │   ├── globals.css     # Styling global Tailwind
│   │   ├── layout.tsx      # Root layout & Metadata
│   │   └── page.tsx        # Halaman utama landing page
│   └── components/         # Komponen modular landing page
│       ├── Navbar.tsx      # Header & Navigasi
│       ├── Hero.tsx        # Hero section & CTA
│       ├── Features.tsx    # Fitur-fitur unggulan
│       ├── Pricing.tsx     # Tabel paket harga
│       ├── Faq.tsx         # Pertanyaan umum (FAQ)
│       └── Footer.tsx      # Footer & tautan navigasi
├── vercel.json             # Konfigurasi deployment Vercel
├── next.config.ts          # Konfigurasi Next.js
├── tsconfig.json           # Konfigurasi TypeScript
└── package.json            # Daftar script & dependencies
```

---

## 💻 Menjalankan Secara Lokal

1. Masuk ke direktori proyek:
   ```bash
   cd cant-web
   ```

2. Jalankan development server:
   ```bash
   npm run dev
   ```

3. Buka browser dan akses:
   [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Build untuk Produksi

Untuk memastikan tidak ada error sebelum dideploy:
```bash
npm run build
```

---

## 🌐 Panduan Deploy ke Vercel

Ada dua cara mudah untuk mendeploy proyek ini ke Vercel:

### Cara 1: Menggunakan Git & Vercel Dashboard (Rekomendasi)

1. **Inisialisasi Git dan Push ke GitHub**:
   ```bash
   cd cant-web
   git add .
   git commit -m "feat: initial landing page cant-web"
   git remote add origin https://github.com/<username-anda>/cant-web.git
   git branch -M main
   git push -u origin main
   ```
2. Buka [Vercel Dashboard](https://vercel.com/new).
3. Klik tombol **"Add New Project"** lalu pilih **"Import"** repository `cant-web`.
4. Vercel akan otomatis mendeteksi framework **Next.js**.
5. Klik **"Deploy"**. Dalam hitungan detik website Anda akan langsung aktif dengan URL Vercel (misal: `cant-web.vercel.app`).

### Cara 2: Menggunakan Vercel CLI

1. Install Vercel CLI jika belum terpasang:
   ```bash
   npm install -g vercel
   ```
2. Jalankan perintah deploy dari folder proyek:
   ```bash
   vercel
   ```
3. Ikuti petunjuk di terminal untuk menghubungkan akun Vercel Anda.
4. Untuk deploy ke production:
   ```bash
   vercel --prod
   ```
