# Product Requirements Document (PRD)
**Project:** Cant  — Direct-to-Consumer (DTC) E-Commerce Landing Page
**Reference Style:** LoFli Balls (`lofliballs.com`) — Single-Hero Product Focus, Scrollytelling, Bold Typography.
**Core Concept:** 1 Signature Recipe (Perpaduan Sari Buah Mangga, Leci, & Jeruk dalam Soda Dingin) dengan kemasan kaleng aluminium 100% bebas plastik (*Less Plastic*).

---

## 1. Product Overview & Objectives
Membangun website *flagship* e-commerce berbasis *scrollytelling* untuk memasarkan **satu produk minuman soda kaleng unggulan (*Signature Blend*)** yang memadukan tiga buah tropis sekaligus (**Mangga + Leci + Jeruk**) dalam kemasan kaleng aluminium ramah lingkungan.

### Primary Goals
1. **Single-Hero Positioning:** Memfokuskan seluruh perhatian pengguna pada satu kaleng *signature* dan filosofi di balik perpaduan tiga rasanya (*Tropical Trio Blend*) serta gerakan *Less Plastic*.
2. **Visual Ingredient Storytelling:** Menunjukkan bagaimana tiga karakter rasa buah (manis mangga, harum leci, segar jeruk) menyatu dengan karbonasi soda di dalam satu kaleng melalui animasi *scroll* (*exploded view*).
3. **High-Converting Pack Selector:** Menyederhanakan keputusan pembelian pengguna menjadi pilihan kuantitas paket (**6-Pack**, **12-Pack**, **24-Pack**) melalui *Slide-Out Cart Drawer*.

---

## 2. Target Audience
* **Gen Z & Millennials Urban:** Menyukai minuman dengan karakter rasa kompleks namun menyegarkan, desain kemasan estetik, dan pengalaman belanja digital yang cepat.
* **Eco-Conscious Consumers:** Konsumen yang ingin menghindari botol plastik sekali pakai (*Less Plastic*) dalam konsumsi minuman harian.

---

## 3. Product Catalog (Single Hero SKU — Pack Tiers)
Hanya terdapat **1 varian rasa utama** (*Tropical Trio: Mango, Lychee, Orange*) dalam kemasan kaleng *sleek* 330ml, dengan 3 opsi paket pembelian:

| SKU ID | Nama Paket | Isi | Target Penggunaan |
| :--- | :--- | :--- | :--- |
| `TRIO-06` | **Starter Pack (6 Kaleng)** | 6 x 330ml | Coba pertama kali / stok kulkas mingguan |
| `TRIO-12` | **Crowd Favorite (12 Kaleng)** | 12 x 330ml | Paling laris (*Best Value*) + Hemat ongkir |
| `TRIO-24` | **Party / Stock Box (24 Kaleng)** | 24 x 330ml | Stok bulanan / acara kumpul (*Max Eco Impact*) |

---

## 4. Functional Requirements & User Flows

### F1. Global Navigation & Smooth Scroll
* **Lenis Smooth Scroll:** Menggantikan *native scroll* dengan guliran halus berinersia tinggi yang tersinkronisasi dengan GSAP `ScrollTrigger`.
* **Sticky Glassmorphism Navbar:** Menampilkan logo brand, navigasi *anchor* (`Perpaduan Rasa`, `Anatomi Kaleng`, `Less Plastic`, `Ulasan`), dan tombol keranjang dengan *badge* jumlah kaleng.

### F2. Hero Scrollytelling Section
* Menampilkan kaleng utama di posisi tengah melayang di depan *headline* raksasa.
* **Scroll Behavior:** Saat pengguna menggulir dari `0vh` ke `100vh`, kaleng berputar tegak (`-10deg -> 0deg`), sementara potongan buah **Mangga, Leci, dan Jeruk** serta cipratan soda bergerak mengelilingi kaleng dengan efek *parallax*.

### F3. "The Trio Fusion" (3-Layer Flavor Profile Section)
* Menggantikan katalog multi-varian. Section ini membedah **3 harmoni rasa di dalam satu tegukan** secara interaktif:
  1. **Top Note — Crisp Lychee:** Aroma floral leci segar yang langsung tercium saat kaleng dibuka (*"Pssshh!"*).
  2. **Body Note — Tropical Mango:** Rasa manis lembut mangga matang yang memberi tekstur *juicy*.
  3. **Finish Note — Zesty Orange:** Sentuhan asam segar jeruk di akhir tegukan yang membersihkan langit-langit mulut.
* Pengguna dapat mengklik/hover tiap lapisan rasa untuk menyorot karakteristik rasanya secara visual.

### F4. "The Inside Story" (Exploded Product Anatomy)
* Mengadaptasi fitur *cross-section* `lofliballs.com`.
* Pada viewport desktop (`>= 768px`), section ini di-**pin** selama durasi scroll tertentu. Kaleng *Signature* berada di titik pusat, sementara ketiga buah (**Mangga, Leci, Jeruk**) dan **Gelembung Soda** memisah keluar secara bersamaan dari balik kaleng disertai garis anotasi SVG (`strokeDashoffset`).

### F5. Interactive "Less Plastic" & Pack Calculator
* Pengguna memilih paket (`6 Kaleng`, `12 Kaleng`, atau `24 Kaleng`) untuk melihat kalkulasi dampak lingkungan dan keunggulan kaleng dibandingkan botol plastik:
  1. **Sampah Plastik Dihindari:** `0 gram` plastik (vs. `150g` / `300g` / `600g` sampah botol PET).
  2. **Kecepatan Dingin:** Kaleng aluminium dingin **2x lebih cepat** di kulkas dibanding botol plastik.
* Dilengkapi tombol CTA langsung **"Masukkan Paket ke Keranjang"** di bagian bawah komponen.

### F6. Social Proof & Slide-Out Cart Drawer
* **Reviews Carousel:** Ulasan pembeli mengenai kombinasi unik rasa mangga-leci-jeruk dan kesegaran sodanya.
* **Slide-Out Cart Drawer:** Menampilkan paket yang dipilih, kontrol kuantitas, indikator *Eco-Impact* (*"Kamu menyelamatkan X botol plastik sekali pakai"*), dan progres gratis ongkir.

---

## 5. Non-Functional Requirements & Guardrails
1. **Performance:** Skor Lighthouse Performance minimal 90+. Semua aset gambar menggunakan format `.webp` transparan terkompresi.
2. **Animation FPS:** Stabil di 60 FPS menggunakan properti GPU-accelerated (`transform`, `opacity`, `clip-path`).
3. **Mobile Degradation:** Efek `pin: true` pada GSAP dinonaktifkan pada layar `< 768px` menggunakan `gsap.matchMedia()` dan diubah menjadi transisi *fade-up* bertahap.