# Product Requirements Document (PRD)
**Nama Proyek:** Interactive Creative Portfolio — Rangga Syah Ghani Ashari  
**Versi:** 1.0  
**Tanggal:** Desember 2026  
**Pemilik Produk:** Rangga Syah Ghani Ashari (Media & Creative | Informatics Engineering)  

---

## 1. Ringkasan Eksekutif (Executive Summary)
Website ini adalah portofolio digital interaktif yang dirancang untuk menampilkan keahlian multidisiplin Rangga Syah Ghani Ashari di bidang **Desain Grafis, Fotografi, Manajemen Sosial Media, dan Web Development**. 

Berbeda dari portofolio statis biasa, website ini mengusung konsep **"Interactive Design Canvas"**—menggabungkan estetika *dark-mode* retro-futuristik (Y2K/pixel accents), antarmuka interaktif ala *design tools* (seperti Figma bounding box, toolbar melayang, dan kursor interaktif), serta tata letak informasi yang bersih dan terstruktur agar mudah dibaca oleh *recruiter* maupun klien potensial.

## 2. Tujuan & Target Audiens
### Tujuan Utama
1. Menampilkan 30+ pengalaman proyek komersial, organisasi, dan kepanitiaan secara visual dan menarik.
2. Memberikan pengalaman eksplorasi yang *memorable* melalui elemen interaktif yang mencerminkan gabungan latar belakang **Teknik Informatika** dan **Industri Kreatif**.
3. Mempermudah klien atau *recruiter* untuk menghubungi Rangga (konversi ke *Book a Call*, WhatsApp, atau Email).

### Target Audiens
* **Klien Lokal & Brand/Agensi:** Mencari jasa Desain Grafis, Social Media Management, Fotografi, atau Pembuatan Website.
* **HRD / Recruiter:** Mencari kandidat *Media & Creative*, *Graphic Designer*, atau *Junior Frontend/Web Developer*.
* **Komunitas & Organisasi:** Kolaborator proyek kreatif dan teknologi.

---

## 3. Arah Visual & Estetika (Design System)
Berdasarkan 3 referensi visual yang diberikan:
* **Tema Utama:** Dark Mode Futuristic Canvas (`#05050A` / Deep Black) dengan aksen gradien biru elektrik (`#4898F7`, `#2563EB`) dan ungu gelap (`#1E1B4B`) serta pola *vertical grid lines* tipis.
* **Elemen Grafis (Ref 1 & 2):**
  * Efek *starfield* halus dan elemen melayang (*floating 3D-like stars*, *pixel blocks*).
  * Komponen UI ala *Design Tool* (Figma-style): *Selection bounding box* dengan titik sudut (*resize handles*), label dimensi (`px`), *color swatch badge* (`#4898F7 | 100%`), dan *floating bottom toolbar*.
* **Tipografi:**
  * **Display / Heading:** Sans-serif geometris modern (contoh: *Plus Jakarta Sans* atau *Space Grotesk*) dipadukan dengan aksen font *pixel/retro* (contoh: *Silkscreen* atau *Press Start 2P*) untuk angka tahun (`2026`) atau label kategori.
  * **Body:** Sans-serif bersih dan mudah dibaca (contoh: *Inter*).
* **Struktur Konten (Ref 3):** Tata letak *About Me* dan *Navbar* yang bersih, proporsional, memiliki indikator status ketersediaan (`● Available for collaborate`), dan tombol CTA yang kontras.

---

## 4. Fitur Interaktif Utama (Core Interactive Features)
Agar pengunjung dapat berinteraksi langsung dengan website:

1. **Interactive Hero Canvas (Figma-Style Playground):**
   * Teks utama di Hero Section dibungkus dalam *bounding box* biru interaktif yang menampilkan dimensi dinamis.
   * Pengunjung dapat **menggeser (drag)** elemen dekoratif (bintang, stiker pixel, badge skill) di layar.
   * **Floating Bottom Toolbar:** Toolbar melayang di bagian bawah layar dengan tombol fungsional:
     * *Select Tool (Default):* Untuk klik dan drag elemen.
     * *Color Accent Switcher:* Pengunjung bisa mengganti warna aksen tema (misal: Electric Blue `#4898F7`, Cyber Lime `#84CC16`, Neon Purple `#A855F7`).
     * *Grid Toggle:* Menampilkan/menyembunyikan *layout grid* latar belakang.
     * *Magic/Sparkle Button ("Generate Vibe"):* Mengacak posisi elemen dekoratif atau memunculkan *easter egg* animasi partikel.
2. **Custom Interactive Cursor / Follower:**
   * Kursor kustom ringan atau *floating badge* (seperti label "Visitor" atau "Explore") saat mengarahkan kursor ke kartu proyek.
3. **Interactive Project Showcase & Filter:**
   * Filter kategori *real-time* dengan animasi transisi mulus: `All`, `Graphic Design`, `Web Development`, `Photography`, `Social Media`.
   * Klik kartu proyek akan membuka **Interactive Case Study Modal** (menampilkan detail peran, tools yang digunakan, dan galeri gambar).
4. **Interactive Experience & Timeline Switcher:**
   * Tab interaktif untuk beralih antara: `Work Experience`, `Organizations & Events`, dan `Education & Certifications`.
5. **One-Click Copy Email & Interactive Contact:**
   * Tombol salin email (`ranggasyahghani@gmail.com`) dengan notifikasi *toast* ("Email copied!").
   * Tombol CTA **"Book a Call / Let's Collaborate"** yang terhubung langsung ke WhatsApp (`+62 851-5971-1915`) atau formulir pesan interaktif.

---

## 5. Arsitektur Informasi & Konten (Berdasarkan CV)

### A. Navigation Bar (Sticky / Floating)
* **Kiri:** Logo / Monogram (`rangga.` atau `RSG.`).
* **Tengah:** Link navigasi (`Home`, `About`, `Projects`, `Experience`).
* **Kanan:** Teks email singkat + Tombol CTA `Contact Me`.

### B. Hero Section
* **Status Badge:** `● Available for collaborate & freelance`
* **Headline:** `Rangga Syah Ghani` / `Portfolio 2026` (dengan perpaduan font modern + pixel dan *bounding box* interaktif).
* **Sub-headline:** `Media & Creative • Graphic Design • Web Development • Photography`
* **Interactive Floating Toolbar** di bagian bawah Hero.

### C. About Me Section (Terinspirasi Ref 3)
* **Kolom Kiri:** Foto profil, ikon sosial media (LinkedIn, Instagram, Email, Portofolio lama), Nama Lengkap (**Rangga Syah Ghani Ashari**), Role utama, dan tombol CTA kontras (`Book a Call ↗`).
* **Kolom Kanan:** Bio singkat dari CV:
  * Mahasiswa S1 Teknik Informatika di **Jakarta Global University** yang berfokus pada industri kreatif.
  * Berpengalaman 2+ tahun dengan **30+ proyek** komersial & organisasi (termasuk klien seperti **BNI** dan **PT. Generasi Farma Kreatif / @Temanfarmasi**).
* **Skill Marquee / Interactive Pills:**
  * *Design:* Adobe Photoshop, Illustrator, Canva, Affinity.
  * *Web & IT:* HTML, CSS, JavaScript, WordPress, Mikrotik, Cisco, Linux.
  * *Creative:* Content Planning, Copywriting, Photography.

### D. Featured Projects Section
* Grid proyek interaktif (Bento Grid / Masonry) dengan placeholder yang mudah diganti oleh Rangga nanti, dikelompokkan berdasarkan pengalaman nyata di CV:
  1. **Bank Negara Indonesia (BNI)** — *Event Creative & Visual Design*
  2. **@Temanfarmasi (PT. Generasi Farma Kreatif)** — *Social Media Graphic Design*
  3. **Jurnal Visual** — *Social Media Creative & Content Planning*
  4. **IT's Day 2025** — *Web Development (HTML/CSS) & 10+ Merchandise Design*
  5. **Wisuda JGU Ke-27** — *Event Photography (200+ Curated Photos) & Digital Design*

### E. Experience, Organization & Certifications (Tabbed Section)
* **Work Experience:**
  * *Jr. Media & Creative (Freelance)* — Agu 2023 - Sekarang
  * *Computer & Laptop Service (Freelance)* — Mei 2023 - Sekarang
  * *Social Media Creative (Jurnal Visual)* — Mar - Jun 2024
  * *Data Entry & Social Media Admin (PT. Binar Media Strategy)* — Des 2023 - Feb 2024
  * *IT Support (SMA Arrahman Depok)* — Des 2021 - Mar 2022
* **Organizations & Committees:**
  * *Ketua Umum* — UKM Multimedia JGU (Okt 2025 - Sekarang)
  * *Anggota PSDA & Medinfo* — HIMATIF JGU (2024 - Sekarang)
  * *Koordinator Kegiatan* — Seminar AI & Data Innovation Zenith (Des 2025)
  * *Ketua Pelaksana* — HIMATIF Berbagi (Mar 2025)
* **Certifications:**
  * BNSP Digital Marketing (2023-2026)
  * BNSP Sosial Media Marketing (2023-2026)
  * Cisco Certification CCNA 7 (2023-2026)
  * TOEIC English Certification — Score 650 (2023)

### F. Footer & Contact Section
* Ajakan kolaborasi ("Let's create something amazing together!").
* Link cepat ke Email, WhatsApp, LinkedIn, dan tombol *Download CV (PDF)*.

---

## 6. Spesifikasi Teknis (Tech Stack Rekomendasi)
* **Framework:** Next.js (App Router) atau Vite + React + TypeScript.
* **Styling:** Tailwind CSS.
* **Animasi & Interaktivitas:** Framer Motion (untuk *drag-and-drop*, transisi tab, dan animasi masuk).
* **Ikon:** Lucide React.
* **Responsivitas:** Mobile-first responsive design (elemen *drag* disesuaikan agar tetap nyaman di layar sentuh/mobile).