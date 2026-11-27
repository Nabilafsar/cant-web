# Design System & Architecture Slicing (`DESIGN.md`)

> **Visual Reference:** `lofliballs.com` (Single-Hero DTC Editorial E-Commerce)  
> **Adapted Domain:** Tropical Trio Canned Soda (Mango + Lychee + Orange Fusion — "Less Plastic")

---

## 1. Design Philosophy & Visual Slicing from `lofliballs.com`

Mengikuti pola `lofliballs.com` yang fokus pada satu hero produk ikonik:

1. **Single-Product Spotlight**  
   Seluruh hierarki visual mengarahkan mata ke **1 desain kaleng ikonik** dari berbagai sudut dan konteks penggunaan, menciptakan daya ingat brand (*brand recall*) yang kuat.

2. **High-Contrast Daylight Canvas**  
   Latar belakang terang bersih (`#FAFAFA`) membuat warna kemasan yang memadukan gradasi kuning mangga, pink leci, dan oranye jeruk tampil sangat mencolok.

3. **Oversized Display Typography**  
   Judul berukuran masif dengan *line-height* rapat (`0.92`) dan *letter-spacing* negatif (`-0.04em`) bertumpuk secara Z-index dengan kaleng minuman.

4. **Tactile Ingredient Depth**  
   Potongan mangga, leci, jeruk, dan cipratan soda berfungsi sebagai elemen partikel 3D yang memberikan sensasi segar dan dinamis saat di-*scroll*.

---

## 2. Design Tokens

### A. Color Palette

```css
:root {
  /* Base Surfaces */
  --bg-primary: #FAFAFA;        /* Latar utama halaman (Clean Daylight) */
  --bg-secondary: #F1F3F5;      /* Latar kontainer netral & exploded stage */
  --bg-card-white: #FFFFFF;     /* Kartu ulasan & drawer */

  /* Typography Colors */
  --text-primary: #111827;      /* Charcoal Black (Judul & Teks Utama) */
  --text-secondary: #4B5563;    /* Slate Gray (Paragraf deskripsi) */
  --text-muted: #9CA3AF;        /* Label kecil & caption */

  /* Brand & Trio Gradient Tokens */
  --brand-mango: #FFB800;       /* Golden Mango */
  --brand-lychee: #FF4D79;      /* Crisp Lychee Pink */
  --brand-orange: #FF6B00;      /* Zesty Orange */
  --trio-gradient: linear-gradient(135deg, #FFB800 0%, #FF6B00 50%, #FF4D79 100%);

  /* Eco & Action Accents */
  --accent-eco: #10B981;        /* Emerald Green (Less Plastic Indicator) */
  --accent-dark: #111827;       /* Tombol CTA Utama */
}
```

#### Ringkasan Token Warna

| Kategori | Token | Kode Hex / Nilai | Keterangan & Penggunaan |
| :--- | :--- | :--- | :--- |
| **Base Surfaces** | `--bg-primary` | `#FAFAFA` | Latar utama halaman (Clean Daylight) |
| | `--bg-secondary` | `#F1F3F5` | Latar kontainer netral & exploded stage |
| | `--bg-card-white` | `#FFFFFF` | Kartu ulasan & drawer |
| **Typography** | `--text-primary` | `#111827` | Charcoal Black (Judul & Teks Utama) |
| | `--text-secondary` | `#4B5563` | Slate Gray (Paragraf deskripsi) |
| | `--text-muted` | `#9CA3AF` | Label kecil & caption |
| **Brand Trio** | `--brand-mango` | `#FFB800` | Golden Mango |
| | `--brand-lychee` | `#FF4D79` | Crisp Lychee Pink |
| | `--brand-orange` | `#FF6B00` | Zesty Orange |
| | `--trio-gradient` | `linear-gradient(135deg, #FFB800 0%, #FF6B00 50%, #FF4D79 100%)` | Gradasi gabungan 3 rasa |
| **Accents** | `--accent-eco` | `#10B981` | Emerald Green (Less Plastic Indicator) |
| | `--accent-dark` | `#111827` | Tombol CTA Utama |

---

### B. Typography Scale

- **Display & Headings:** `Montserrat` (Weights: 800 ExtraBold, 900 Black)  
- **Body & UI Controls:** `Poppins` (Weights: 400 Regular, 500 Medium, 600 SemiBold)

| Token Role | Font Family | Desktop Size | Mobile Size | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | Montserrat 900 | `6.5rem` (104px) | `3.25rem` (52px) | `0.92` | `-0.04em` |
| **Section Title (H2)** | Montserrat 800 | `3.75rem` (60px) | `2.25rem` (36px) | `1.00` | `-0.03em` |
| **Card Title (H3)** | Montserrat 800 | `1.75rem` (28px) | `1.50rem` (24px) | `1.15` | `-0.02em` |
| **Body Large** | Poppins 400 | `1.125rem` (18px) | `1.00rem` (16px) | `1.60` | `0em` |
| **UI Button / Badge** | Poppins 600 | `0.875rem` (14px) | `0.875rem` (14px) | `1.00` | `+0.02em` |

---

## 3. Daftar Aset Visual (5 File Utama di `/public/assets/`)

| File Aset | Dimensi | Format & Latar | Deskripsi Visual |
| :--- | :--- | :--- | :--- |
| `can-hero.webp` | 1200 x 2000 px | WebP, Transparan | Foto/mockup kaleng utama tampak depan (desain kemasan bernuansa perpaduan mangga-leci-jeruk). |
| `fruit-mango.webp` | 800 x 800 px | WebP, Transparan | Potongan dadu/irisan mangga segar melayang. |
| `fruit-lychee.webp` | 800 x 800 px | WebP, Transparan | Buah leci kupas bening melayang. |
| `fruit-orange.webp` | 800 x 800 px | WebP, Transparan | Irisan jeruk segar melayang. |
| `soda-splash.webp` | 1000 x 1000 px | WebP, Transparan | Cipratan air soda dan gelembung karbonasi transparan. |

---

## 4. Section-by-Section Layout & Motion Slicing

### Section 1: Sticky Navbar

- **Layout:**  
  `fixed top-0 z-50 w-full h-20 px-6 md:px-12 bg-[#FAFAFA]/80 backdrop-blur-md border-b border-black/5`
- **Elements:**  
  - **Kiri:** Logo
  - **Tengah:** 3 link navigasi:
    1. *Perpaduan Rasa*
    2. *Anatomi Kaleng*
    3. *Less Plastic*
  - **Kanan:** Tombol berbentuk pill (`rounded-full bg-[#111827] text-white px-5 py-2.5`) bertuliskan **Keranjang (0)**.

---

### Section 2: Hero Scrollytelling (`min-h-screen`)

- **Layering (Z-Index Stack):**
  - **`z-0`:** Radial glow lembut dengan gradasi `--trio-gradient` pada `opacity-15` di belakang kaleng.
  - **`z-10`:** Teks raksasa 2 baris rata tengah:
    - Baris 1: `3 BUAH. 1 SODA.`
    - Baris 2: `ZERO PLASTIK.`
  - **`z-20`:** Gambar kaleng utama (`/assets/can-hero.webp`, tinggi `440px` desktop / `300px` mobile) di tengah teks dengan rotasi awal `-10deg`.
  - **`z-30`:** Ketiga buah mengorbit di sekitar kaleng:
    - `/assets/fruit-mango.webp` di kiri atas
    - `/assets/fruit-lychee.webp` di kanan atas
    - `/assets/fruit-orange.webp` di kiri bawah

- **GSAP ScrollTrigger Spec:**
  - `trigger`: `#hero-section`
  - `start`: `"top top"`
  - `end`: `"+=100%"`
  - `scrub`: `1`
  - **Animasi Kaleng:** Berotasi `rotate: -10 -> 0`, bergeser `y: 0 -> 70`, membesar `scale: 1 -> 1.08`.
  - **Animasi Buah:** Ketiga buah bergerak ke atas dengan kecepatan berbeda (`y: -120`, `y: -180`, `y: -90`) untuk menciptakan kedalaman 3D.

---

### Section 3: 3-Pillar Value Prop

- **Layout:**  
  `max-w-7xl mx-auto py-24 px-6`, `grid grid-cols-1 md:grid-cols-3 gap-10`

- **Pillars:**
  1. **Perpaduan 3 Buah Tropis**  
     Manis mangga, harum leci, dan segar jeruk dalam satu kaleng.
  2. **100% Kaleng Aluminium**  
     Bebas botol plastik sekali pakai, lebih cepat dingin di kulkas.
  3. **Soda Halus & Crisp**  
     Karbonasi ringan yang menyegarkan tanpa rasa begah.

---

### Section 4: "The Trio Fusion" (Harmoni 3 Rasa dalam 1 Tegukan)

- **Layout:**  
  `max-w-7xl mx-auto px-6 py-20`  
  Bagian atas menampilkan judul *"Tiga Karakter. Satu Kesegaran."*, diikuti 3 kartu horizontal/grid interaktif (`rounded-[32px] p-8`) yang merepresentasikan lapisan rasa dalam satu kaleng:

| Kartu Rasa | Latar | Badge | Aset Visual | Deskripsi Karakter |
| :--- | :--- | :--- | :--- | :--- |
| **Kartu 1** | `#FFE6EC` | `01 / FIRST SIP` | `/assets/fruit-lychee.webp` | Aroma Awal — Crisp Lychee |
| **Kartu 2** | `#FFF4D2` | `02 / FULL BODY` | `/assets/fruit-mango.webp` | Rasa Utama — Tropical Mango |
| **Kartu 3** | `#FFEAD6` | `03 / CRISP FINISH` | `/assets/fruit-orange.webp` | Sensasi Akhir — Zesty Orange |

- **Interaksi:**  
  Saat kursor diarahkan ke salah satu kartu, kartu tersebut terangkat (`-translate-y-2 shadow-lg`) dan ikon buah berotasi halus.

---

### Section 5: "The Inside Story" (Exploded Can Anatomy)

- **Layout:**  
  `min-h-screen flex items-center justify-center relative overflow-hidden bg-[#F1F3F5]`

- **Desktop Pinning (min-width: 768px):**
  - **ScrollTrigger:** `pin: true`, `end: "+=150%"`, `scrub: 1`

- **Timeline Sequence:**
  - Kaleng `/assets/can-hero.webp` berada tepat di tengah layar (`x: 0, y: 0`).
  - Saat di-*scroll*, 4 elemen menyebar keluar secara radial dari balik kaleng:

| Elemen Aset | Posisi Arah Radial | Parameter Gerakan | Label Penjelasan |
| :--- | :--- | :--- | :--- |
| `/assets/fruit-mango.webp` | Kiri Atas | `x: -240`, `y: -130`, `rotate: -20` | Sari Mangga Matang |
| `/assets/fruit-lychee.webp` | Kanan Atas | `x: 240`, `y: -120`, `rotate: 25` | Ekstrak Leci Segar |
| `/assets/fruit-orange.webp` | Kiri Bawah | `x: -220`, `y: 130`, `rotate: 15` | Perasan Jeruk Asli |
| `/assets/soda-splash.webp` | Kanan Bawah | `x: 220`, `y: 110`, `scale: 1.15` | Air Soda Murni |

  - **Anotasi:**  
    Garis anotasi SVG (`strokeDashoffset: 200 -> 0`) tergambar menghubungkan tiap elemen ke label penjelasannya masing-masing.

---

### Section 6: Interactive Pack Selector & "Less Plastic" Impact

- **Layout:**  
  Container `max-w-5xl mx-auto rounded-[32px] bg-white p-8 md:p-14 shadow-sm border border-black/5`

- **Interactive Controls:**  
  Segmented control 3 pilihan paket:
  1. **6 Kaleng**
  2. **12 Kaleng (Populer)**
  3. **24 Kaleng**

- **Dynamic Content:**
  - Menampilkan visual paket kaleng sesuai jumlah yang dipilih, harga paket, dan tombol utama **"Tambah ke Keranjang"**.
  - Di bawahnya, terdapat 2 bar perbandingan animasi:

#### Perbandingan: Kaleng Aluminium vs Botol Plastik PET

| Parameter | Kaleng Aluminium | Botol Plastik PET |
| :--- | :--- | :--- |
| **Sampah Plastik** | **0g** | • Paket 6 Kaleng: `150g`<br>• Paket 12 Kaleng: `300g`<br>• Paket 24 Kaleng: `600g` |
| **Waktu Dingin di Kulkas** | **15 Menit** (Kaleng) | **35+ Menit** (Botol Plastik) |

---

### Section 7: Reviews Carousel & Slide-Out Cart Drawer

- **Reviews Carousel:**  
  Kartu ulasan horizontal dengan rating bintang 5 dan badge `"Verified Buyer"`.

- **Slide-Out Cart Drawer:**  
  Panel kanan `max-w-md bg-white` dengan Eco-Impact Banner hijau di atas (*"Pesanan ini menyelamatkan {totalCans} botol plastik sekali pakai!"*).
