/**
 * i18n.js — Language switcher module
 *
 * Translations are embedded in js/i18n-data.js (window.I18N_DATA) so the
 * toggle works even when the page is opened directly via file:// (browsers
 * block fetch() of local JSON there, which is why the old toggle felt dead).
 * Falls back to fetching i18n/{lang}.json if the embedded data is missing.
 *
 * Stores preference in localStorage.
 */

const DEFAULT_LANG = 'id';
const STORAGE_KEY = 'bunkerguard-lang';

let currentLang = DEFAULT_LANG;
let translations = {};
let dataReady = false;

/**
 * Get nested value from object using dot notation
 * e.g. getNestedValue(obj, 'hero.title') => obj.hero.title
 */
function getNestedValue(obj, path) {
  return path.split('.').reduce((o, k) => o?.[k], obj);
}

/**
 * Apply translations to all [data-i18n] elements
 */
function applyTranslations(data) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = getNestedValue(data, key);
    if (value && typeof value === 'string') {
      const attr = el.getAttribute('data-i18n-attr');
      if (attr) {
        el.setAttribute(attr, value);
      } else if (el.children.length > 0) {
        // Element has child nodes (e.g. FAQ button with SVG icon).
        // Only update the first text node to preserve child elements.
        let textNode = null;
        for (const node of el.childNodes) {
          if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
            textNode = node;
            break;
          }
        }
        if (textNode) {
          // Preserve leading/trailing whitespace pattern
          textNode.textContent = '\n              ' + value + '\n              ';
        } else {
          // No existing text node — prepend one before the first child
          el.insertBefore(document.createTextNode(value + ' '), el.firstChild);
        }
      } else {
        el.textContent = value;
      }
    }
  });

  // Update meta tags
  if (data.meta) {
    document.title = data.meta.title || document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.meta.description) {
      metaDesc.setAttribute('content', data.meta.description);
    }
  }

  // Update html lang attribute
  document.documentElement.lang = data.lang || currentLang;
}

/** Update the language toggle button states */
function updateToggleUI(lang) {
  document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
    const btnLang = btn.getAttribute('data-lang');
    btn.classList.toggle('active', btnLang === lang);
    btn.setAttribute('aria-pressed', String(btnLang === lang));
  });
}

/** Load from embedded data (fast, works on file://) */
function loadFromEmbedded(lang) {
  if (!window.I18N_DATA || !window.I18N_DATA[lang]) return false;
  translations = window.I18N_DATA[lang];
  currentLang = lang;
  localStorage.setItem(STORAGE_KEY, lang);
  applyTranslations(translations);
  updateToggleUI(lang);
  window.dispatchEvent(new CustomEvent('langchange', { detail: { lang, translations } }));
  return true;
}

/** Fallback: fetch JSON (only works over http(s)) */
async function loadFromFetch(lang) {
  try {
    const response = await fetch(`i18n/${lang}.json`);
    if (!response.ok) throw new Error(`Failed to load ${lang}.json`);
    translations = await response.json();
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations(translations);
    updateToggleUI(lang);
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang, translations } }));
  } catch (err) {
    console.error('i18n error:', err);
  }
}

/** Public: switch language */
function loadLanguage(lang) {
  if (!lang || lang === currentLang) return;
  if (!loadFromEmbedded(lang)) {
    loadFromFetch(lang);
  }
}

/** Initialize i18n module */
function initI18n() {
  const savedLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;

  // Bind toggle buttons
  document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      loadLanguage(lang);
    });
  });

  // Apply initial language (embedded data is synchronous)
  if (!loadFromEmbedded(savedLang)) {
    loadFromFetch(savedLang);
  }
  dataReady = true;
}

// Export for main.js
window.I18n = { init: initI18n, loadLanguage };
