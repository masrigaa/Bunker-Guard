# PRD.md — Product Requirement Document

---

## TUJUAN

Dokumen ini mendefinisikan **apa** yang akan dibangun, **untuk siapa**,
dan **kenapa**. Semua keputusan fitur, prioritas, dan acceptance criteria
tercatat di sini supaya developer (manusia maupun AI) punya satu sumber
kebenaran sebelum menulis kode.

---

## ISI / STRUKTUR

### 1. Product Overview

| Item | Detail |
| --- | --- |
| **Product Name** | Bunker Guard — Official Download Page |
| **Vision** | Satu halaman static yang clean, gelap, dan profesional tempat pemain bisa langsung download Bunker Guard untuk Android & Windows — tanpa hambatan. |
| **Target Users** | Gamer kasual & indie-game enthusiast yang tertarik game text-input survival (mirip *That's Not My Neighbor*). |
| **Objectives** | 1) Menyediakan single source-of-truth untuk download game. 2) Membangun brand presence Bunker Guard di web. 3) Memberikan info tentang game (screenshots, about, FAQ). |
| **Success Metrics** | • Jumlah klik tombol download (tracked via analytics jika ditambahkan nanti). • Bounce rate < 40%. • Halaman load < 2 detik (Lighthouse ≥ 90). |

---

### 2. User Personas

#### Persona A — "Rafi" (Casual Mobile Gamer)

| Aspek | Detail |
| --- | --- |
| Demografis | 16-25 tahun, punya HP Android mid-range |
| Goals | Cari game seru baru, langsung install tanpa ribet |
| Pain Points | Malas daftar akun; link download sering broken |
| User Journey | Lihat post di socmed → klik link → baca sekilas → download APK → install |

#### Persona B — "Dina" (PC Gamer / Content Creator)

| Aspek | Detail |
| --- | --- |
| Demografis | 18-30 tahun, punya PC Windows |
| Goals | Download versi Windows untuk review / gameplay |
| Pain Points | Website game indie sering amburadul, gak jelas mana tombol download |
| User Journey | Dapat rekomendasi → buka web → lihat screenshots → download EXE → mainkan & review |

---

### 3. Feature Requirements

| # | Fitur | Deskripsi | User Story | Priority | Acceptance Criteria | Dependensi |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | **Hero Section** | Banner utama dengan tagline, logo, dan CTA download | Sebagai pengunjung, saya ingin langsung tahu ini game apa dan bisa download | **Must** | Logo tampil, tagline jelas, CTA button menuju section download | Logo asset |
| F2 | **Screenshots Gallery** | Carousel / grid screenshot in-game | Sebagai pengunjung, saya ingin lihat gameplay sebelum download | **Must** | Minimal 3 screenshot, bisa di-zoom/expand, lazy-loaded | Screenshot assets |
| F3 | **Download Section** | 4 tombol download: Android Full, Android Preview, Windows Full, Windows Preview | Sebagai pengunjung, saya ingin pilih versi yang sesuai device saya | **Must** | 4 tombol terpisah, badge platform (Android/Windows), badge tipe (Full/Preview), link ke Google Drive | Google Drive links |
| F4 | **About Section** | Penjelasan singkat game, genre, gameplay | Sebagai pengunjung, saya ingin tahu game ini tentang apa sebelum download | **Must** | Paragraf deskripsi + highlight fitur game | — |
| F5 | **FAQ Section** | Pertanyaan umum (cara install, minimum spec, dll) | Sebagai pengunjung, saya ingin jawaban cepat tanpa harus tanya developer | **Should** | Accordion expand/collapse, min 5 FAQ | — |
| F6 | **Contact / Social** | Link ke social media + form kontak sederhana | Sebagai pengunjung, saya ingin bisa menghubungi developer jika ada masalah | **Should** | Link sosmed (icon), opsional: mailto link | Social URLs |
| F7 | **Bilingual Toggle** | Switch bahasa Indonesia ↔ English | Sebagai pengunjung global, saya ingin baca dalam bahasa yang saya pahami | **Should** | Toggle di navbar, semua teks berubah tanpa reload | i18n JSON |
| F8 | **Scroll Animations** | Elemen muncul dengan animasi saat di-scroll | Sebagai pengunjung, saya ingin experience yang smooth & modern | **Should** | Intersection Observer, fade-in / slide-up, tidak mengganggu performa | — |
| F9 | **Responsive Design** | Layout adaptif untuk mobile, tablet, desktop | Sebagai pengunjung mobile, saya ingin halaman tetap rapi di HP | **Must** | Breakpoints: 480px, 768px, 1024px, 1440px | — |
| F10 | **Dark Theme** | Tema gelap sebagai default | Sebagai pengunjung, saya ingin tampilan yang nyaman di mata | **Must** | Background gelap, teks kontras tinggi, sesuai WCAG AA | — |

---

### 4. User Flows

#### Flow Utama: Download Game

```
[Landing Page / Hero]
       │
       ▼
 Scroll / klik CTA
       │
       ▼
 [Screenshots] ← opsional, bisa skip
       │
       ▼
 [Download Section]
       │
       ├─ Pilih Platform: Android / Windows
       │
       ├─ Pilih Tipe: Full / Preview
       │
       ▼
 [Redirect ke Google Drive]
       │
       ▼
 [User download file dari Drive]
```

#### Alternative / Error Path

- **Link Drive rusak**: Tampilkan pesan "Link sedang diperbaiki, hubungi kami di [social]".
- **User bingung pilih versi**: Tooltip / keterangan singkat di tiap tombol ("Full = game lengkap", "Preview = demo gratis").
- **User ingin bahasa lain**: Klik toggle bahasa di navbar.

---

### 5. Non-Functional Requirements

| Kategori | Requirement |
| --- | --- |
| **Performance** | Lighthouse score ≥ 90 (all categories). First Contentful Paint < 1.5s. Total page size < 2 MB (excl. images lazy-loaded). |
| **Security** | Semua link external pakai `rel="noopener noreferrer"`. Tidak ada form yang menyimpan data (static site). |
| **Compatibility** | Chrome, Firefox, Edge, Safari (2 versi terakhir). Mobile: Android 8+, iOS 14+ browser. |
| **Accessibility** | Target WCAG 2.1 AA. Semua gambar punya alt text. Keyboard navigable. Kontras warna ≥ 4.5:1. |
| **SEO** | Meta title, description, og:image per halaman. Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`). |

---

### 6. Technical Specs

| Layer | Teknologi |
| --- | --- |
| **Frontend** | HTML5 + CSS3 + Vanilla JavaScript (no framework, no build step) |
| **Styling** | Vanilla CSS dengan CSS custom properties (variables) |
| **Animations** | CSS transitions + Intersection Observer API |
| **i18n** | JSON-based (id.json, en.json), di-switch via JS |
| **Hosting** | GitHub Pages (gratis, cocok untuk static site) |
| **Download Links** | Google Drive direct links |
| **Version Control** | Git + GitHub |
| **Assets** | Logo & screenshots dari developer (optimized WebP/PNG) |

---

### 7. Release Planning

#### MVP v1.0
- Hero section + Download section + About + Dark theme + Responsive
- Bilingual (ID/EN)
- Deploy ke GitHub Pages

#### v1.1
- Screenshots gallery
- FAQ section
- Scroll animations
- Contact / Social links

#### v2.0 (Future)
- Download counter / analytics (opsional, jika mau tracking)
- Blog / changelog section
- Trailer video embed
- SEO optimization + sitemap

---

### 8. Open Questions & Assumptions

| # | Item | Status |
| --- | --- | --- |
| 1 | Link Google Drive sudah ada dan bisa diakses publik? | ⏳ Menunggu konfirmasi |
| 2 | Logo & screenshots akan dikirimkan sebelum coding? | ⏳ Menunggu aset |
| 3 | Social media links yang mau ditampilkan apa aja? (IG, Twitter, Discord, dll) | ⏳ Menunggu info |
| 4 | Minimum spec game untuk FAQ (RAM, OS, storage) | ⏳ Menunggu info |
| 5 | Apakah ada domain custom, atau pakai `username.github.io/bunker-guard`? | Asumsi: GitHub Pages subdomain |

---

**Dokumen ini adalah sumber kebenaran untuk semua keputusan fitur.**
Setiap perubahan harus di-update di sini sebelum implementasi.
