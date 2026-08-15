# Rules.md — Coding Conventions & Project Rules

---

## TUJUAN

Dokumen ini mendefinisikan **aturan main** yang WAJIB diikuti oleh
semua kontributor (manusia maupun AI) saat bekerja di project ini.
Tujuannya: kode konsisten, bersih, dan gampang di-maintain.

---

## ISI / STRUKTUR

### 1. Coding Conventions

#### 1.1 Penamaan

| Jenis | Convention | Contoh |
| --- | --- | --- |
| File HTML/CSS/JS | lowercase, hyphen-separated | `main.js`, `style.css`, `faq.js` |
| Folder | lowercase, hyphen-separated | `assets/images/screenshots/` |
| CSS class | BEM-like (block__element--modifier) | `.download__btn--full` |
| CSS custom property | `--kebab-case` | `--bg-primary`, `--space-lg` |
| JS variable/function | camelCase | `loadLanguage()`, `currentLang` |
| JS constant | UPPER_SNAKE_CASE | `DEFAULT_LANG`, `ANIMATION_DURATION` |
| i18n key | dot.notation | `hero.title`, `download.platforms` |
| Image file | lowercase-hyphen + nomor urut | `ss-01.webp`, `hero-bg.webp` |
| ID attribute (HTML) | kebab-case | `id="download-section"` |

#### 1.2 Indentasi & Formatting

| Bahasa | Indentasi | Max Line Length |
| --- | --- | --- |
| HTML | 2 spaces | 120 chars (soft limit) |
| CSS | 2 spaces | 100 chars |
| JavaScript | 2 spaces | 100 chars |
| JSON | 2 spaces | — (auto-formatted) |
| Markdown | 2 spaces (list) | 80 chars (body text) |

#### 1.3 Umum

- **Semicolons**: Wajib di JS (`const x = 1;`)
- **Quotes**: Single quotes di JS (`'hello'`), double quotes di HTML (`class="btn"`)
- **Trailing comma**: Ya, di JS objects dan arrays
- **No trailing whitespace**
- **File ends with newline** (LF, bukan CRLF)
- **UTF-8 encoding** untuk semua file

---

### 2. Style Guide per Bahasa

#### 2.1 HTML

```html
<!-- ✅ DO -->
<section id="download" class="download" aria-labelledby="download-heading">
  <div class="container">
    <h2 id="download-heading" class="section__heading" data-i18n="download.heading">
      Download
    </h2>
  </div>
</section>

<!-- ❌ DON'T -->
<div id="Download_Section">
  <div>
    <h2>Download</h2>  <!-- Missing data-i18n, missing semantic class -->
  </div>
</div>
```

- Gunakan **semantic HTML5**: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- Setiap `<section>` harus punya `id` (untuk navbar anchor)
- Semua teks yang bisa diterjemahkan: `data-i18n="key"`
- Gambar wajib punya `alt`, `width`, `height`, `loading="lazy"`
- External links: `target="_blank" rel="noopener noreferrer"`

#### 2.2 CSS

```css
/* ✅ DO */
.download__btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-xl);
  background: var(--accent-primary);
  color: #ffffff;
  border: none;
  border-radius: var(--radius-md);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.download__btn:hover {
  background: var(--accent-hover);
  box-shadow: 0 0 20px var(--accent-glow);
  transform: translateY(-2px);
}

/* ❌ DON'T */
.downloadBtn {
  padding: 16px 32px;      /* Hardcoded, pakai variable! */
  background: #4f8cff;     /* Hardcoded, pakai variable! */
  border-radius: 10px;     /* Hardcoded, pakai variable! */
}
```

- **Selalu pakai CSS custom properties** — jangan hardcode warna, spacing, radius
- **Mobile-first**: base styles = mobile, `@media (min-width)` untuk larger
- Urutan properties: display → positioning → box model → typography → visual → misc
- **No `!important`** (kecuali utility class dengan alasan jelas)
- Group related properties, pisahkan dengan blank line

#### 2.3 JavaScript

```javascript
// ✅ DO
const DEFAULT_LANG = 'id';
const ANIMATION_THRESHOLD = 0.15;

function initAnimations() {
  const elements = document.querySelectorAll('[data-animate]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: ANIMATION_THRESHOLD });

  elements.forEach((el) => observer.observe(el));
}

// ❌ DON'T
function init_animations() {    // snake_case — pakai camelCase
  var els = document.querySelectorAll('.animate');  // var — pakai const/let
  // ...
}
```

- **`const` > `let` > jangan pakai `var`**
- **Arrow functions** untuk callbacks: `(entry) => { ... }`
- **Template literals** untuk string interpolation: `` `Hello ${name}` ``
- **No global variables** — encapsulate di module/function
- **Setiap JS file = 1 module** dengan 1 `init()` function
- **Error handling**: `try/catch` untuk async operations (fetch)
- **No `console.log` di production** — hapus sebelum commit
- **No inline JS di HTML** — semua logic di file `.js`

---

### 3. Commit & PR Format

#### Conventional Commits (WAJIB)

Format: `type(scope): description`

| Type | Kapan Dipakai | Contoh |
| --- | --- | --- |
| `feat:` | Fitur baru | `feat(download): add Windows download cards` |
| `fix:` | Bug fix | `fix(i18n): fix language toggle not persisting` |
| `style:` | CSS / visual changes (bukan logic) | `style(hero): adjust gradient opacity` |
| `refactor:` | Restructure tanpa ubah behavior | `refactor(js): split main.js into modules` |
| `docs:` | Dokumentasi | `docs: update PRD with new FAQ items` |
| `chore:` | Maintenance (config, deps) | `chore: add .nojekyll file` |
| `perf:` | Performance improvement | `perf(images): convert screenshots to webp` |
| `a11y:` | Accessibility improvement | `a11y(nav): add aria-labels to icon buttons` |

#### Rules

- Subject: imperative mood, lowercase, no period
  - ✅ `feat(hero): add scroll-to-download cta`
  - ❌ `Added the hero scroll button.`
- Max 72 chars untuk subject line
- Body (opsional): jelaskan **kenapa**, bukan **apa**
- Breaking changes: tambahkan `BREAKING CHANGE:` di footer

---

### 4. Branch Strategy

```
main (protected — deploy otomatis ke GitHub Pages)
  │
  ├── feat/hero-section
  ├── feat/download-cards
  ├── feat/i18n-toggle
  ├── fix/mobile-navbar
  ├── style/dark-theme-tweaks
  └── docs/update-prd
```

| Rule | Detail |
| --- | --- |
| `main` = production | Auto-deploy ke GitHub Pages. JANGAN push langsung. |
| Branch naming | `type/deskripsi-singkat` (contoh: `feat/faq-accordion`) |
| Review | Semua PR ke `main` wajib review (jika tim > 1 orang) |
| Merge strategy | Squash merge untuk riwayat bersih |
| Delete branch | Hapus branch setelah merge |

> **Catatan**: Jika solo developer, boleh push langsung ke `main`
> untuk iterasi cepat. Tapi tetap pakai commit convention.

---

### 5. Batasan buat AI / Kontributor

#### WAJIB DIIKUTI

1. **Jangan ubah struktur i18n JSON tanpa update KEDUA file** (id + en).
   Kalau tambah key di `id.json`, HARUS tambah juga di `en.json`.

2. **Jangan ubah docs/ tanpa diskusi**. File di `docs/` adalah sumber
   kebenaran. Ubah hanya jika requirement berubah.

3. **Secret / credential masuk `.env`**, JANGAN di-commit.
   (Untuk project ini mungkin tidak ada, tapi aturan tetap berlaku.)

4. **Jangan install npm package / library JS**. Project ini
   zero-dependency by design.

5. **Jangan ubah struktur folder** tanpa update `Architecture.md`.

6. **Jangan hardcode teks** di HTML/JS. Semua teks translatable
   harus pakai `data-i18n`.

7. **Jangan hapus komentar dokumentasi** yang sudah ada, kecuali
   sudah tidak relevan.

---

### 6. Do / Don't List

#### ✅ DO

- Pakai CSS custom properties untuk semua warna, spacing, radius
- Pakai semantic HTML (`<section>`, `<nav>`, `<footer>`)
- Test di mobile viewport sebelum commit
- Compress images ke WebP sebelum commit
- Tambahkan `alt` text ke semua `<img>`
- Gunakan `loading="lazy"` untuk gambar di bawah fold
- Tulis commit message yang jelas
- Keep functions kecil (< 30 baris)
- Pakai `const` by default, `let` hanya jika reassign

#### ❌ DON'T

- Jangan pakai `!important` di CSS
- Jangan pakai `var` di JS
- Jangan pakai jQuery atau library external
- Jangan inline styles (`style="..."`) di HTML
- Jangan inline JS (`onclick="..."`) di HTML
- Jangan hardcode warna hex di CSS (pakai variable)
- Jangan commit file > 5MB ke repo
- Jangan commit `.env` atau credentials
- Jangan pakai `document.write()`
- Jangan pakai `eval()`
- Jangan bikin file JS/CSS baru tanpa update `Architecture.md`

---

### 7. Do-Not-Touch List

File-file berikut **JANGAN dimodifikasi** tanpa diskusi & approval:

| File | Alasan |
| --- | --- |
| `docs/PRD.md` | Sumber kebenaran requirements |
| `docs/Architecture.md` | Sumber kebenaran arsitektur |
| `docs/Design.md` | Sumber kebenaran desain |
| `docs/Schema.md` | Sumber kebenaran data structure |
| `docs/Rules.md` | File ini. Meta-rules. |
| `.gitignore` | Kecuali menambah entry baru (jangan hapus yang ada) |
| `.nojekyll` | Jangan hapus — dibutuhkan GitHub Pages |
| `CNAME` | Jangan ubah tanpa diskusi domain |

---

### Contoh: Setup Baru dari Nol

```bash
# Clone repo
git clone https://github.com/USERNAME/bunker-guard-web.git
cd bunker-guard-web

# Tidak perlu npm install — langsung buka di browser
# Option 1: buka file langsung
start index.html

# Option 2: pakai live server (VS Code extension)
# Klik kanan index.html → "Open with Live Server"

# Option 3: simple HTTP server
npx -y serve .

# Buat branch baru untuk fitur
git checkout -b feat/nama-fitur

# Commit
git add .
git commit -m "feat(section): deskripsi singkat"

# Push
git push origin feat/nama-fitur
```

---

### Contoh: Menambah FAQ Baru

1. Buka `i18n/id.json`
2. Tambahkan item di `faq.items[]`:
   ```json
   {
     "q": "Pertanyaan baru?",
     "a": "Jawaban baru."
   }
   ```
3. Buka `i18n/en.json`
4. Tambahkan item yang sama (dalam English):
   ```json
   {
     "q": "New question?",
     "a": "New answer."
   }
   ```
5. Test di browser (kedua bahasa)
6. Commit: `feat(faq): add question about XYZ`

---

**Dokumen ini adalah hukum. Langgar = review ditolak.**
