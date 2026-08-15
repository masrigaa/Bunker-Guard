# Design.md — Design System & UI/UX Specification

---

## TUJUAN

Dokumen ini mendefinisikan **tampilan visual** dan **pengalaman pengguna**
website Bunker Guard. Semua keputusan desain — dari warna sampai spacing —
tercatat di sini supaya implementasi konsisten dan tidak perlu menebak-nebak.

---

## ISI / STRUKTUR

### 1. UI/UX Flow (User Journey Antar Section)

```
┌─────────────────────────────────────────────────┐
│                   NAVBAR                         │
│  [Logo]  [Screenshots] [Download] [About]       │
│  [FAQ] [Contact]            [ID|EN] toggle      │
└─────────────────────────────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────────────┐
│                HERO SECTION                      │
│                                                  │
│        🎮  BUNKER GUARD                          │
│        Tagline singkat tentang game               │
│                                                  │
│        [ ⬇ Download Sekarang ]  ← CTA button   │
│                                                  │
│        (background: dark gradient + subtle        │
│         pattern / game artwork)                   │
└─────────────────────────────────────────────────┘
                      │  scroll ↓
                      ▼
┌─────────────────────────────────────────────────┐
│             SCREENSHOTS GALLERY                  │
│                                                  │
│   ┌──────┐  ┌──────┐  ┌──────┐                 │
│   │ SS 1 │  │ SS 2 │  │ SS 3 │  ← clickable    │
│   └──────┘  └──────┘  └──────┘                 │
│                                                  │
│   (klik → lightbox fullscreen)                   │
└─────────────────────────────────────────────────┘
                      │  scroll ↓
                      ▼
┌─────────────────────────────────────────────────┐
│              DOWNLOAD SECTION                    │
│                                                  │
│   ┌─────────────────┐  ┌─────────────────┐      │
│   │ 🤖 Android       │  │ 🖥️ Windows      │      │
│   │                  │  │                  │      │
│   │ [Full Version]   │  │ [Full Version]   │      │
│   │ [Preview]        │  │ [Preview]        │      │
│   └─────────────────┘  └─────────────────┘      │
│                                                  │
│   Keterangan: Full = lengkap, Preview = demo     │
└─────────────────────────────────────────────────┘
                      │  scroll ↓
                      ▼
┌─────────────────────────────────────────────────┐
│               ABOUT SECTION                      │
│                                                  │
│   Paragraf deskripsi game + highlight fitur       │
│   (text-input survival, inspect visitors, dll)    │
└─────────────────────────────────────────────────┘
                      │  scroll ↓
                      ▼
┌─────────────────────────────────────────────────┐
│                FAQ SECTION                       │
│                                                  │
│   ▸ Bagaimana cara install di Android?           │
│   ▸ Minimum spec untuk Windows?                  │
│   ▸ Apa bedanya Full vs Preview?                 │
│   ▸ Apakah game ini gratis?                      │
│   ▸ Bagaimana cara report bug?                   │
│                                                  │
│   (accordion: klik → expand jawaban)             │
└─────────────────────────────────────────────────┘
                      │  scroll ↓
                      ▼
┌─────────────────────────────────────────────────┐
│            FOOTER / CONTACT                      │
│                                                  │
│   Social icons: [IG] [Twitter] [Discord] [YT]   │
│   Email: bunkerguard@email.com                   │
│   © 2026 Bunker Guard. All rights reserved.      │
└─────────────────────────────────────────────────┘
```

---

### 2. Design System

#### 2.1 Color Palette

Tema: **Dark Minimalist Military**

| Token | Hex | Penggunaan |
| --- | --- | --- |
| `--bg-primary` | `#0a0a0f` | Background utama (hampir hitam, sedikit biru) |
| `--bg-secondary` | `#12121a` | Background section alternatif |
| `--bg-card` | `#1a1a2e` | Background card / container |
| `--bg-card-hover` | `#222240` | Card hover state |
| `--surface` | `#16213e` | Surface elevated (navbar, modal) |
| `--text-primary` | `#e8e8f0` | Teks utama (off-white) |
| `--text-secondary` | `#9ca3af` | Teks sekunder / caption |
| `--text-muted` | `#6b7280` | Teks placeholder / disabled |
| `--accent-primary` | `#4f8cff` | Accent utama (biru cerah — tombol, link) |
| `--accent-hover` | `#6ba3ff` | Accent hover state |
| `--accent-glow` | `rgba(79, 140, 255, 0.15)` | Glow effect di sekitar elemen accent |
| `--accent-green` | `#34d399` | Badge "Full Version" |
| `--accent-amber` | `#fbbf24` | Badge "Preview" |
| `--border` | `#2a2a3e` | Border card / divider |
| `--border-glow` | `rgba(79, 140, 255, 0.3)` | Border hover glow |
| `--danger` | `#ef4444` | Error state |
| `--success` | `#22c55e` | Success state |

#### 2.2 Typography

| Element | Font | Size | Weight | Line Height |
| --- | --- | --- | --- | --- |
| **Heading 1** (Hero) | Inter | 3.5rem (56px) | 800 (ExtraBold) | 1.1 |
| **Heading 2** (Section) | Inter | 2.25rem (36px) | 700 (Bold) | 1.2 |
| **Heading 3** (Card) | Inter | 1.5rem (24px) | 600 (SemiBold) | 1.3 |
| **Body** | Inter | 1rem (16px) | 400 (Regular) | 1.6 |
| **Body Large** | Inter | 1.125rem (18px) | 400 | 1.6 |
| **Caption** | Inter | 0.875rem (14px) | 400 | 1.5 |
| **Small** | Inter | 0.75rem (12px) | 500 | 1.4 |
| **Button** | Inter | 1rem (16px) | 600 (SemiBold) | 1 |

Font stack fallback: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

#### 2.3 Spacing & Border Radius

**Spacing Scale** (base 4px):

| Token | Value |
| --- | --- |
| `--space-xs` | 4px |
| `--space-sm` | 8px |
| `--space-md` | 16px |
| `--space-lg` | 24px |
| `--space-xl` | 32px |
| `--space-2xl` | 48px |
| `--space-3xl` | 64px |
| `--space-4xl` | 96px |
| `--space-section` | 120px |

**Border Radius**:

| Token | Value | Penggunaan |
| --- | --- | --- |
| `--radius-sm` | 6px | Badge, small chip |
| `--radius-md` | 10px | Button, input |
| `--radius-lg` | 16px | Card |
| `--radius-xl` | 24px | Large container |
| `--radius-full` | 9999px | Pill / circle |

---

### 3. Component Library

#### 3.1 Button

| Variant | Background | Text | Border | Hover |
| --- | --- | --- | --- | --- |
| **Primary** | `--accent-primary` | `#ffffff` | none | `--accent-hover` + shadow glow |
| **Secondary** | transparent | `--accent-primary` | 1px solid `--accent-primary` | bg `--accent-glow` |
| **Ghost** | transparent | `--text-secondary` | none | text `--text-primary` |

Semua button: `padding: 12px 28px`, `border-radius: --radius-md`,
`font-weight: 600`, `cursor: pointer`, `transition: all 0.3s ease`.

#### 3.2 Download Card

```
┌────────────────────────────────┐
│  [Platform Icon]               │
│  Platform Name                 │
│  ─────────────────────         │
│                                │
│  ┌──────────────────────────┐  │
│  │ ⬇ Full Version     [●]  │  │  ← green badge
│  └──────────────────────────┘  │
│                                │
│  ┌──────────────────────────┐  │
│  │ ⬇ Preview          [◐]  │  │  ← amber badge
│  └──────────────────────────┘  │
│                                │
│  File size info                │
└────────────────────────────────┘
```

- Background: `--bg-card`
- Border: 1px solid `--border`
- Hover: border → `--border-glow`, subtle scale(1.02)
- Padding: `--space-xl`
- Border-radius: `--radius-lg`

#### 3.3 Screenshot Card

- Aspect ratio: 16:9
- Border-radius: `--radius-lg`
- Overflow: hidden
- Hover: scale(1.05) + overlay gradient
- Cursor: zoom-in
- Transition: transform 0.4s ease

#### 3.4 FAQ Accordion Item

```
┌──────────────────────────────────────┐
│  ▸ Pertanyaan di sini?          [+]  │  ← collapsed
└──────────────────────────────────────┘

┌──────────────────────────────────────┐
│  ▾ Pertanyaan di sini?          [-]  │  ← expanded
│  ────────────────────────────────    │
│  Jawaban di sini. Bisa panjang.      │
│  Multi-line juga boleh.              │
└──────────────────────────────────────┘
```

- Background: `--bg-card`
- Border-bottom: 1px solid `--border`
- Padding: `--space-lg`
- Animasi expand: `max-height` transition 0.4s

#### 3.5 Navbar

- Position: fixed top, z-index 1000
- Background: `--bg-primary` with `backdrop-filter: blur(12px)` + opacity 0.9
- Height: 64px
- Shadow on scroll: `box-shadow: 0 2px 20px rgba(0,0,0,0.3)`
- Items: logo (kiri) + nav links (tengah/kanan) + language toggle (kanan)

#### 3.6 Language Toggle

- Pill shape: `--radius-full`
- 2 opsi: `ID` | `EN`
- Active: bg `--accent-primary`, text white
- Inactive: bg transparent, text `--text-secondary`

#### 3.7 Lightbox Modal

- Overlay: `rgba(0, 0, 0, 0.9)`
- Image: max 90vw × 90vh, object-fit contain
- Close button: top-right, `×` icon
- Navigation: `‹` `›` arrows (kiri/kanan)
- Close on: ESC key, click overlay, click `×`
- Animasi: fade-in 0.3s

---

### 4. Layout & Spacing

#### 4.1 Grid

| Breakpoint | Max Width | Columns | Gutter |
| --- | --- | --- | --- |
| Mobile (< 480px) | 100% | 1 | 16px |
| Tablet (480–768px) | 100% | 1-2 | 20px |
| Desktop (768–1024px) | 960px | 2-3 | 24px |
| Large (1024–1440px) | 1140px | 2-4 | 32px |
| XLarge (> 1440px) | 1280px | 2-4 | 32px |

#### 4.2 Section Spacing

- Antar section: `padding: var(--space-section) 0` (120px)
- Container: `max-width: 1140px`, `margin: 0 auto`, `padding: 0 var(--space-lg)`
- Section title → content gap: `--space-2xl` (48px)

#### 4.3 Mobile Responsive Notes

- Navbar: hamburger menu (3-line icon → slide-in menu)
- Download cards: stack vertikal (1 kolom)
- Screenshots: 1 kolom, full width
- Hero heading: scale down ke 2rem
- Section padding: reduce ke 64px

---

### 5. States & Feedback

| State | Visual Treatment |
| --- | --- |
| **Loading** | Skeleton screen (shimmer animation) untuk images |
| **Hover (button)** | Background lighten, box-shadow glow, scale(1.02) |
| **Hover (card)** | Border glow, subtle lift (translateY -2px) |
| **Active (button)** | Scale(0.98), darker bg |
| **Focus** | 2px outline `--accent-primary`, offset 2px (keyboard a11y) |
| **Disabled** | Opacity 0.5, cursor not-allowed |
| **Error (link broken)** | Red text + icon warning |
| **Empty (no screenshots)** | Placeholder message: "Screenshots coming soon" |
| **Success** | Green checkmark icon |
| **Scroll animation** | Elements start `opacity: 0; translateY: 30px` → animate to `opacity: 1; translateY: 0` |

---

### 6. Technical Design Decisions

#### 6.1 Responsive Strategy
- **Mobile-first**: CSS default = mobile, `@media (min-width)` untuk larger screens
- Breakpoints: 480px, 768px, 1024px, 1440px
- Images: `loading="lazy"`, `srcset` jika perlu multiple resolusi

#### 6.2 Dark Mode
- Dark mode = **default dan satu-satunya mode** (sesuai permintaan)
- Tidak ada light mode toggle (simplify)
- Semua warna didefinisikan via CSS custom properties untuk easy theming nanti

#### 6.3 Accessibility (a11y)
- Kontras teks ≥ 4.5:1 (WCAG AA)
- Semua interactive elements keyboard-focusable
- `aria-label` pada tombol yang hanya icon
- `alt` text pada semua gambar
- `role="dialog"` pada lightbox
- Skip-to-content link (hidden, visible on focus)
- `prefers-reduced-motion`: disable animations

#### 6.4 Performance
- CSS + JS di-load di `<head>` (CSS) dan before `</body>` (JS)
- Images: WebP format, lazy-loaded
- Fonts: `font-display: swap` untuk avoid FOIT
- Total asset target: < 2MB
- No render-blocking resources

---

### 7. Assets & Naming Convention

#### File Naming
- Lowercase, hyphen-separated: `hero-bg.webp`, `ss-gameplay-01.webp`
- Icons: `icon-{name}.svg` (contoh: `icon-android.svg`, `icon-windows.svg`)
- No spaces, no uppercase, no special chars

#### Image Specs

| Asset | Format | Max Size | Dimensions |
| --- | --- | --- | --- |
| Logo | PNG (transparent) | 100KB | 200×200px |
| Hero background | WebP | 300KB | 1920×1080px |
| Screenshots | WebP | 200KB each | 1280×720px |
| Icons (platform) | SVG | 5KB | Scalable |
| Favicon | ICO + PNG | 10KB | 32×32, 192×192 |

#### CSS Class Naming (BEM-like)

```
.section-name              → block
.section-name__element     → element
.section-name--modifier    → modifier

Contoh:
.hero                      → hero section
.hero__title               → judul di hero
.hero__cta                 → tombol CTA di hero
.download                  → download section
.download__card            → card di download section
.download__card--android   → card khusus android
.download__btn             → tombol download
.download__btn--full       → tombol untuk full version
.download__btn--preview    → tombol untuk preview version
```

---

### Contoh Implementasi: Hero Section

```html
<section id="hero" class="hero">
  <div class="container">
    <img src="assets/images/logo.png" alt="Bunker Guard Logo"
         class="hero__logo" width="120" height="120">
    <h1 class="hero__title" data-i18n="hero.title">
      BUNKER GUARD
    </h1>
    <p class="hero__subtitle" data-i18n="hero.subtitle">
      Survive. Inspect. Protect.
    </p>
    <a href="#download" class="btn btn--primary hero__cta"
       data-i18n="hero.cta">
      Download Sekarang
    </a>
  </div>
</section>
```

```css
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: linear-gradient(
    180deg,
    var(--bg-primary) 0%,
    var(--surface) 100%
  );
  position: relative;
  overflow: hidden;
}

.hero__title {
  font-size: 3.5rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-bottom: var(--space-md);
}
```

---

**Dokumen ini adalah single source-of-truth untuk semua keputusan
visual. Jangan deviate tanpa update dokumen ini dulu.**
