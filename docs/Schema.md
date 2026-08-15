# Schema.md — Data Structure & Content Schema

---

## TUJUAN

Karena project ini adalah **static website tanpa database**, dokumen ini
mendefinisikan **struktur data** yang digunakan di sisi client:
JSON files untuk i18n, konfigurasi download links, FAQ content, dan
social links. Ini adalah "database" kita — dalam bentuk flat files.

---

## ISI / STRUKTUR

### 1. Daftar "Tabel" (Data Files)

| File | Lokasi | Kegunaan |
| --- | --- | --- |
| **i18n/id.json** | `i18n/id.json` | Semua teks UI dalam Bahasa Indonesia |
| **i18n/en.json** | `i18n/en.json` | Semua teks UI dalam English |
| **downloads config** | Di dalam i18n JSON | Data tombol download (label, URL, platform, tipe) |
| **FAQ data** | Di dalam i18n JSON | Pertanyaan & jawaban FAQ |
| **social links** | Di dalam i18n JSON atau hardcode di HTML | Link social media developer |

---

### 2. Schema per "Tabel"

#### 2.1 i18n JSON — Bahasa Indonesia (`id.json`)

```json
{
  "lang": "id",
  "meta": {
    "title": "Bunker Guard — Download Game",
    "description": "Download Bunker Guard untuk Android dan Windows. Game text-input survival."
  },
  "nav": {
    "screenshots": "Screenshots",
    "download": "Download",
    "about": "Tentang",
    "faq": "FAQ",
    "contact": "Kontak"
  },
  "hero": {
    "title": "BUNKER GUARD",
    "subtitle": "Survive. Inspect. Protect.",
    "cta": "Download Sekarang"
  },
  "screenshots": {
    "heading": "Screenshots",
    "subheading": "Lihat gameplay Bunker Guard"
  },
  "download": {
    "heading": "Download",
    "subheading": "Pilih platform dan versi yang sesuai",
    "full_label": "Full Version",
    "preview_label": "Preview",
    "full_desc": "Game lengkap dengan semua fitur",
    "preview_desc": "Coba demo gratis sebelum download full",
    "platforms": [
      {
        "id": "android",
        "name": "Android",
        "icon": "android",
        "versions": [
          {
            "type": "full",
            "url": "https://drive.google.com/LINK_ANDROID_FULL",
            "size": "~XX MB"
          },
          {
            "type": "preview",
            "url": "https://drive.google.com/LINK_ANDROID_PREVIEW",
            "size": "~XX MB"
          }
        ]
      },
      {
        "id": "windows",
        "name": "Windows",
        "icon": "windows",
        "versions": [
          {
            "type": "full",
            "url": "https://drive.google.com/LINK_WINDOWS_FULL",
            "size": "~XX MB"
          },
          {
            "type": "preview",
            "url": "https://drive.google.com/LINK_WINDOWS_PREVIEW",
            "size": "~XX MB"
          }
        ]
      }
    ]
  },
  "about": {
    "heading": "Tentang Game",
    "description": "Bunker Guard adalah game text-input survival di mana kamu bertugas menjaga bunker dari ancaman luar. Periksa setiap pengunjung, ajukan pertanyaan, dan putuskan siapa yang boleh masuk — dan siapa yang harus ditolak.",
    "features": [
      {
        "icon": "🎯",
        "title": "Text-Input Gameplay",
        "desc": "Ketik perintah dan pertanyaan secara bebas untuk menginterogasi pengunjung"
      },
      {
        "icon": "🔍",
        "title": "Inspeksi Menyeluruh",
        "desc": "Periksa dokumen, identitas, dan cerita setiap pengunjung"
      },
      {
        "icon": "⚔️",
        "title": "Keputusan Kritis",
        "desc": "Satu kesalahan bisa membahayakan seluruh bunker"
      }
    ]
  },
  "faq": {
    "heading": "FAQ",
    "subheading": "Pertanyaan yang sering ditanyakan",
    "items": [
      {
        "q": "Bagaimana cara install di Android?",
        "a": "Download file APK, buka file tersebut, lalu izinkan instalasi dari sumber tidak dikenal di pengaturan HP kamu."
      },
      {
        "q": "Apa minimum spec untuk Windows?",
        "a": "Windows 7 ke atas, RAM minimal 2GB, storage kosong 500MB."
      },
      {
        "q": "Apa bedanya Full vs Preview?",
        "a": "Full Version adalah game lengkap. Preview adalah demo gratis dengan konten terbatas supaya kamu bisa coba dulu."
      },
      {
        "q": "Apakah game ini gratis?",
        "a": "Ya, Bunker Guard gratis untuk didownload dan dimainkan."
      },
      {
        "q": "Bagaimana cara report bug?",
        "a": "Hubungi kami melalui social media atau email yang tertera di bagian kontak."
      }
    ]
  },
  "contact": {
    "heading": "Kontak & Social Media",
    "subheading": "Hubungi developer atau ikuti update terbaru",
    "email_label": "Email",
    "copyright": "© 2026 Bunker Guard. All rights reserved."
  },
  "footer": {
    "made_with": "Dibuat dengan ❤️"
  }
}
```

#### 2.2 i18n JSON — English (`en.json`)

```json
{
  "lang": "en",
  "meta": {
    "title": "Bunker Guard — Download Game",
    "description": "Download Bunker Guard for Android and Windows. A text-input survival game."
  },
  "nav": {
    "screenshots": "Screenshots",
    "download": "Download",
    "about": "About",
    "faq": "FAQ",
    "contact": "Contact"
  },
  "hero": {
    "title": "BUNKER GUARD",
    "subtitle": "Survive. Inspect. Protect.",
    "cta": "Download Now"
  },
  "screenshots": {
    "heading": "Screenshots",
    "subheading": "See Bunker Guard gameplay"
  },
  "download": {
    "heading": "Download",
    "subheading": "Choose your platform and version",
    "full_label": "Full Version",
    "preview_label": "Preview",
    "full_desc": "Complete game with all features",
    "preview_desc": "Try the free demo before downloading full",
    "platforms": [
      {
        "id": "android",
        "name": "Android",
        "icon": "android",
        "versions": [
          {
            "type": "full",
            "url": "https://drive.google.com/LINK_ANDROID_FULL",
            "size": "~XX MB"
          },
          {
            "type": "preview",
            "url": "https://drive.google.com/LINK_ANDROID_PREVIEW",
            "size": "~XX MB"
          }
        ]
      },
      {
        "id": "windows",
        "name": "Windows",
        "icon": "windows",
        "versions": [
          {
            "type": "full",
            "url": "https://drive.google.com/LINK_WINDOWS_FULL",
            "size": "~XX MB"
          },
          {
            "type": "preview",
            "url": "https://drive.google.com/LINK_WINDOWS_PREVIEW",
            "size": "~XX MB"
          }
        ]
      }
    ]
  },
  "about": {
    "heading": "About the Game",
    "description": "Bunker Guard is a text-input survival game where you're tasked with protecting a bunker from outside threats. Inspect every visitor, ask questions, and decide who gets in — and who must be turned away.",
    "features": [
      {
        "icon": "🎯",
        "title": "Text-Input Gameplay",
        "desc": "Type commands and questions freely to interrogate visitors"
      },
      {
        "icon": "🔍",
        "title": "Thorough Inspection",
        "desc": "Check documents, identities, and stories of each visitor"
      },
      {
        "icon": "⚔️",
        "title": "Critical Decisions",
        "desc": "One mistake could endanger the entire bunker"
      }
    ]
  },
  "faq": {
    "heading": "FAQ",
    "subheading": "Frequently asked questions",
    "items": [
      {
        "q": "How to install on Android?",
        "a": "Download the APK file, open it, then allow installation from unknown sources in your phone settings."
      },
      {
        "q": "What are the minimum specs for Windows?",
        "a": "Windows 7 or above, minimum 2GB RAM, 500MB free storage."
      },
      {
        "q": "What's the difference between Full and Preview?",
        "a": "Full Version is the complete game. Preview is a free demo with limited content so you can try it first."
      },
      {
        "q": "Is this game free?",
        "a": "Yes, Bunker Guard is free to download and play."
      },
      {
        "q": "How to report a bug?",
        "a": "Contact us through social media or the email listed in the contact section."
      }
    ]
  },
  "contact": {
    "heading": "Contact & Social Media",
    "subheading": "Reach the developer or follow the latest updates",
    "email_label": "Email",
    "copyright": "© 2026 Bunker Guard. All rights reserved."
  },
  "footer": {
    "made_with": "Made with ❤️"
  }
}
```

---

### 3. Relasi Antar Data

Karena ini flat JSON (bukan relational DB), relasi bersifat implisit:

```mermaid
graph TD
    A[i18n/id.json] --> B[nav keys]
    A --> C[hero keys]
    A --> D[download.platforms]
    A --> E[about.features]
    A --> F[faq.items]
    A --> G[contact keys]
    
    D --> D1["platform.versions[].url → Google Drive"]
    
    H[i18n/en.json] -.-> |same structure| A
    
    I[index.html] --> |data-i18n attribute| A
    I --> |data-i18n attribute| H
```

**Aturan**:
- `id.json` dan `en.json` HARUS punya **key yang identik**.
- Jika menambah key baru di satu file, WAJIB tambahkan di file lainnya.
- URL download di `platforms[].versions[].url` harus sama di kedua bahasa
  (link tidak berubah berdasarkan bahasa).

---

### 4. Index & Constraint Penting

| Constraint | Detail |
| --- | --- |
| **Unique Keys** | Setiap key di JSON harus unik (standar JSON) |
| **Required Fields** | `lang`, `meta.title`, `meta.description`, `hero.title`, `download.platforms` |
| **URL Format** | Semua URL harus dimulai dengan `https://` |
| **Platform ID** | Harus salah satu dari: `"android"`, `"windows"` |
| **Version Type** | Harus salah satu dari: `"full"`, `"preview"` |
| **FAQ Min Items** | Minimal 5 FAQ items |
| **Features Min Items** | Minimal 3 feature items di about section |

---

### 5. Migration Notes

#### v1.0 (Initial)
- Struktur JSON flat, semua data di dalam i18n files.
- Download links hardcoded di JSON.

#### v1.1 (Planned — jika perlu)
- **Pisahkan download data** ke file terpisah (`data/downloads.json`)
  jika link sering berubah, supaya tidak perlu edit 2 file i18n
  sekaligus.
- **Tambahkan changelog data** (`data/changelog.json`) jika ada
  fitur update log.

**Alasan v1.0 → v1.1**: Awalnya disatukan di i18n untuk simplicity.
Jika maintenance jadi ribet (lupa update salah satu bahasa), pisahkan
data non-translatable ke file sendiri.

---

### 6. Seed Data (Contoh)

#### Download Links (placeholder — ganti dengan link asli)

| Platform | Type | URL (placeholder) | Size |
| --- | --- | --- | --- |
| Android | Full | `https://drive.google.com/file/d/ANDROID_FULL_ID/view` | ~XX MB |
| Android | Preview | `https://drive.google.com/file/d/ANDROID_PREVIEW_ID/view` | ~XX MB |
| Windows | Full | `https://drive.google.com/file/d/WINDOWS_FULL_ID/view` | ~XX MB |
| Windows | Preview | `https://drive.google.com/file/d/WINDOWS_PREVIEW_ID/view` | ~XX MB |

#### Social Links (placeholder)

| Platform | URL |
| --- | --- |
| Instagram | `https://instagram.com/bunkerguard` |
| Twitter/X | `https://x.com/bunkerguard` |
| YouTube | `https://youtube.com/@bunkerguard` |
| Discord | `https://discord.gg/bunkerguard` |
| Email | `bunkerguard@email.com` |

---

### 7. ERD (Entity Relationship — Simplified)

```
┌─────────────────┐       ┌─────────────────────┐
│   i18n File     │       │   HTML Elements      │
│   (id/en.json)  │       │   (index.html)       │
│                 │       │                      │
│ key: string ────┼──────►│ data-i18n="key"      │
│ value: string   │       │ textContent = value  │
└─────────────────┘       └─────────────────────┘
        │
        │  contains
        ▼
┌─────────────────┐
│   platforms[]   │
│                 │
│ id: "android"   │
│    └── versions[]
│        ├── type: "full"
│        │   url: "https://..."
│        │   size: "~XX MB"
│        └── type: "preview"
│            url: "https://..."
│            size: "~XX MB"
└─────────────────┘
```

---

### Contoh: Cara Akses Data di JavaScript

```javascript
// i18n.js — load dan apply translations
async function loadLanguage(lang) {
  const response = await fetch(`i18n/${lang}.json`);
  const data = await response.json();
  
  // Apply semua teks
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const value = getNestedValue(data, key);
    if (value) el.textContent = value;
  });
  
  // Update meta tags
  document.title = data.meta.title;
  document.querySelector('meta[name="description"]')
    .setAttribute('content', data.meta.description);
  
  // Render download buttons dynamically
  renderDownloads(data.download);
  
  // Render FAQ dynamically
  renderFAQ(data.faq);
}

function getNestedValue(obj, path) {
  return path.split('.').reduce((o, k) => o?.[k], obj);
}
```

---

**Dokumen ini adalah sumber kebenaran untuk semua data content.
Jika menambah/mengubah key, update KEDUA file JSON (id + en).**
