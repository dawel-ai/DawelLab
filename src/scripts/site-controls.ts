import { formatMessage, t, type Lang } from '../lib/i18n';
import { LANG_STORAGE_KEY, THEME_STORAGE_KEY, type Theme } from '../lib/site-prefs';

function getLang(): Lang {
  const v = document.documentElement.dataset.lang;
  return v === 'en' ? 'en' : 'zh';
}

function getTheme(): Theme {
  const v = document.documentElement.dataset.theme;
  return v === 'light' ? 'light' : 'dark';
}

function setLang(lang: Lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    /* ignore */
  }
  applyI18n(lang);
  syncLangButtons(lang);
}

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* ignore */
  }
  syncThemeButtons(theme);
}

function applyI18n(lang: Lang) {
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key) return;
    el.textContent = t(lang, key);
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (!key || !(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
    el.placeholder = t(lang, key);
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (!key) return;
    el.setAttribute('aria-label', t(lang, key));
  });

  document.querySelectorAll<HTMLElement>('[data-track-badge]').forEach((el) => {
    const zh = el.dataset.trackZh;
    const en = el.dataset.trackEn;
    if (!zh && !en) return;
    el.textContent = lang === 'en' ? en ?? zh ?? '' : zh ?? en ?? '';
  });
}

function syncThemeButtons(theme: Theme) {
  document.querySelectorAll<HTMLButtonElement>('[data-theme-value]').forEach((btn) => {
    const active = btn.dataset.themeValue === theme;
    btn.classList.toggle('control-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function syncLangButtons(lang: Lang) {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-value]').forEach((btn) => {
    const active = btn.dataset.langValue === lang;
    btn.classList.toggle('control-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function initMoreMenu() {
  const root = document.querySelector<HTMLElement>('[data-more-menu]');
  const toggle = root?.querySelector<HTMLButtonElement>('[data-more-toggle]');
  const panel = root?.querySelector<HTMLElement>('[data-more-panel]');
  if (!root || !toggle || !panel) return;

  const open = () => {
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    root.classList.add('is-open');
  };

  const close = () => {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    root.classList.remove('is-open');
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (panel.hidden) open();
    else close();
  });

  panel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => close());
  });

  document.addEventListener('click', (e) => {
    if (!root.contains(e.target as Node)) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

function initThemeToggle() {
  document.querySelectorAll<HTMLButtonElement>('[data-theme-value]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.themeValue;
      if (value === 'light' || value === 'dark') setTheme(value);
    });
  });
  syncThemeButtons(getTheme());
}

function initLangToggle() {
  document.querySelectorAll<HTMLButtonElement>('[data-lang-value]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.langValue;
      if (value === 'zh' || value === 'en') setLang(value);
    });
  });
  syncLangButtons(getLang());
}

/** Exposed for search page inline script */
declare global {
  interface Window {
    DawelLabI18n?: {
      t: typeof t;
      formatMessage: typeof formatMessage;
      getLang: typeof getLang;
    };
  }
}

function boot() {
  window.DawelLabI18n = { t, formatMessage, getLang };
  applyI18n(getLang());
  initMoreMenu();
  initThemeToggle();
  initLangToggle();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
