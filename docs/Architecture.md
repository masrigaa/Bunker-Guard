# Architecture.md — Arsitektur Sistem

---

## TUJUAN

Dokumen ini menjelaskan **bagaimana** sistem dibangun secara teknis:
tech stack, struktur folder, alur data, dan keputusan arsitektur.
Panduan ini memastikan setiap kontributor (manusia/AI) memahami
"mengapa" di balik setiap pilihan teknis.

---

## ISI / STRUKTUR

### 1. High-Level Overview

Bunker Guard Download Page adalah **static website** (zero-backend)
yang terdiri dari satu halaman HTML dengan multiple sections.
Semua konten bersifat statis — tidak ada database, tidak ada API call
(kecuali external link ke Google Drive). Website di-deploy ke
**GitHub Pages** langsung dari branch `main`. Internationalisasi (i18n)
ditangani client-side via JSON files dan vanilla JavaScript.

---

### 2. Tech Stack

| Layer | Teknologi | Versi | Alasan |
| --- | --- | --- | --- |
| Markup | HTML5 | — | Standar web, SEO-friendly, no build step |
| Styling | CSS3 (Vanilla) | — | Full kontrol, CSS custom properties, no dependency |
| Logic | Vanilla JavaScript | ES2020+ | Ringan, no framework overhead, Intersection Observer native |
| i18n | JSON files | — | Simpel, gampang di-maintain, no library |
| Icons | SVG inline / icon set | — | Scalable, no extra HTTP request |
| Fonts | Google Fonts (Inter) | — | Modern, readable, widely supported |
| Hosting | GitHub Pages | — | Gratis, custom domain support, auto-deploy |
| VCS | Git + GitHub | — | Standard industry, gratis |

---

### 3. Directory / Source Map

```
WebForMyGame/
├── docs/                    # Dokumen setup project (JANGAN diedit sembarangan)
│   ├── PRD.md
│   ├── Architecture.md      # ← File ini
│   ├── Design.md
│   ├── Schema.md
│   └── Rules.md
│
├── assets/                  # Semua aset statis
│   ├── images/
│   │   ├── logo.png         # Logo game (disediakan developer)
│   │   ├── hero-bg.webp     # Background hero section
│   │   ├── screenshots/     # Screenshot in-game
│   │   │   ├── ss-01.webp
│   │   │   ├── ss-02.webp
│   │   │   └── ss-03.webp
│   │   └── icons/           # Platform icons (android, windows)
│   │       ├── android.svg
│   │       └── windows.svg
│   └── fonts/               # (opsional, jika self-host)
│
├── i18n/                    # File terjemahan
│   ├── id.json              # Bahasa Indonesia
│   └── en.json              # English
│
├── css/
│   └── style.css            # Satu file CSS utama (design system + layout)
│
├── js/
│   ├── main.js              # Entry point: init semua module
│   ├── i18n.js              # Language switcher logic
│   ├── animations.js        # Scroll-based animations (IntersectionObserver)
│   ├── gallery.js           # Screenshot gallery / lightbox
│   └── faq.js               # FAQ accordion toggle
│
├── index.html               # Single page — semua section di sini
├── 404.html                 # Custom 404 page (GitHub Pages)
├── CNAME                    # (opsional) custom domain
├── .gitignore
├── .nojekyll                # Disable Jekyll processing di GitHub Pages
└── README.md                # Project readme
```

---

### 4. Key Modules & Responsibilities

| Module | File | Tanggung Jawab |
| --- | --- | --- |
| **Main** | `js/main.js` | DOMContentLoaded entry point, inisialisasi semua module |
| **i18n** | `js/i18n.js` | Load JSON bahasa, apply text ke elemen `[data-i18n]`, simpan preference di localStorage |
| **Animations** | `js/animations.js` | Setup IntersectionObserver, add/remove class `.visible` untuk trigger CSS transitions |
| **Gallery** | `js/gallery.js` | Klik screenshot → buka lightbox overlay, navigasi prev/next, close on ESC/click-outside |
| **FAQ** | `js/faq.js` | Accordion toggle: klik pertanyaan → expand/collapse jawaban, hanya 1 buka sekaligus |
| **Styles** | `css/style.css` | Design tokens (CSS variables), layout, components, responsive breakpoints, animations |

---

### 5. Data Flow

Karena ini static site, "data flow" sangat sederhana:

```
┌──────────────┐
│   Browser     │
│  (User buka)  │
└──────┬───────┘
       │  HTTP GET
       ▼
┌──────────────┐
│ GitHub Pages  │
│ (Static Host) │
└──────┬───────┘
       │  index.html + CSS + JS + assets
       ▼
┌──────────────────────────────────────────────┐
│              Client-Side (Browser)            │
│                                               │
│  1. HTML parsed → DOM ready                   │
│  2. main.js → init modules                    │
│  3. i18n.js → load id.json/en.json            │
│     → apply text ke [data-i18n] elements      │
│  4. animations.js → IntersectionObserver      │
│     → add .visible class on scroll            │
│  5. gallery.js → lightbox on click            │
│  6. faq.js → accordion toggle                 │
│                                               │
│  [User klik Download]                         │
│     → <a href="https://drive.google.com/..."> │
│     → Browser redirect ke Google Drive        │
│     → User download file dari Drive           │
└──────────────────────────────────────────────┘
```

---

### 6. Key Invariants (Aturan yang HARUS Dijaga)

1. **Zero build step** — Website harus bisa dibuka langsung di browser
   tanpa `npm install`, `npm run build`, atau tool apapun.
2. **Single HTML file** — Semua section ada di `index.html`. Tidak ada
   routing, tidak ada SPA behavior.
3. **No external JS dependencies** — Tidak boleh ada jQuery, React,
   atau library JS apapun. Vanilla only.
4. **Google Drive as source of truth** — Link download HANYA
   mengarah ke Google Drive. Tidak ada file game yang di-host di repo.
5. **i18n via data attributes** — Semua teks yang perlu diterjemahkan
   harus punya atribut `data-i18n="key"`. Tidak boleh hardcode teks
   di JS.
6. **Mobile-first** — CSS ditulis mobile-first, lalu progressive
   enhancement via `@media (min-width: ...)`.

---

### 7. Design Decisions / ADR

#### ADR-001: Kenapa Vanilla HTML/CSS/JS, bukan React/Next.js?

- **Konteks**: Website ini 100% statis, tidak ada dynamic content.
- **Keputusan**: Vanilla HTML/CSS/JS.
- **Alasan**: Zero build step, zero dependency, deploy langsung ke
  GitHub Pages tanpa CI/CD. Ukuran total < 500KB.
- **Alternatif ditolak**: React (overkill untuk 1 halaman statis),
  Astro (butuh build step, unnecessary complexity).

#### ADR-002: Kenapa GitHub Pages, bukan Netlify/Vercel?

- **Konteks**: Butuh hosting gratis untuk static site.
- **Keputusan**: GitHub Pages.
- **Alasan**: Sudah pakai GitHub untuk VCS, deploy otomatis dari
  branch `main`, no config needed. Netlify/Vercel require account
  terpisah.
- **Alternatif ditolak**: Netlify (fitur overkill), Vercel (idem).

#### ADR-003: Kenapa Google Drive untuk download?

- **Konteks**: File game (APK/EXE) terlalu besar untuk GitHub repo.
- **Keputusan**: Google Drive links.
- **Alasan**: Sudah ada file di Drive, gratis, no bandwidth limit
  (within reason). User familiar dengan Drive.
- **Trade-off**: User experience sedikit kurang smooth (redirect ke
  Drive page), tapi acceptable untuk indie game.

#### ADR-004: Kenapa i18n pakai JSON, bukan library?

- **Konteks**: Perlu bilingual (ID/EN).
- **Keputusan**: Custom i18n via JSON + vanilla JS.
- **Alasan**: Hanya 2 bahasa, < 100 string. Library i18n (i18next, dll)
  overkill. JSON files gampang di-edit.

---

### 8. Patterns

| Pattern | Implementasi |
| --- | --- |
| **Component-based CSS** | Setiap section punya class prefix: `.hero-*`, `.download-*`, `.about-*`, dll |
| **BEM-like naming** | `.section__element--modifier` untuk class CSS |
| **Module pattern (JS)** | Setiap file JS export satu `init()` function, dipanggil dari `main.js` |
| **Progressive Enhancement** | HTML readable tanpa JS. JS menambah interaktivitas (animations, toggle). |
| **Mobile-first responsive** | Base styles = mobile, `@media` queries untuk tablet & desktop |

---

### 9. Integrations & Batasan Sistem

| Integrasi | Detail | Batasan |
| --- | --- | --- |
| **Google Drive** | 4 link download (APK full, APK preview, EXE full, EXE preview) | Tidak bisa track jumlah download tanpa analytics. Link bisa expired jika sharing settings berubah. |
| **Google Fonts** | Load font Inter via `<link>` di `<head>` | Butuh koneksi internet. Fallback: system font stack. |
| **GitHub Pages** | Auto-deploy dari branch `main` | Max repo size 1GB. Max site size 1GB. Bandwidth limit 100GB/bulan. |
| **Social Media** | Link ke profile developer (outbound only) | Tidak ada embed/iframe social feed. |

---

**Dokumen ini adalah referensi arsitektur. Update jika ada perubahan
tech stack atau struktur folder.**
