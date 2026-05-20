export const THEME_STORAGE_KEY = 'dawellab-theme';
export const LANG_STORAGE_KEY = 'dawellab-lang';

export type Theme = 'light' | 'dark';
export type Lang = 'zh' | 'en';

export function resolveTheme(stored: string | null): Theme {
  if (stored === 'light' || stored === 'dark') return stored;
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function resolveLang(stored: string | null): Lang {
  if (stored === 'zh' || stored === 'en') return stored;
  return 'zh';
}

/** Inline in &lt;head&gt; — runs before paint to avoid theme/lang flash */
export const initSitePrefsScript = `(()=>{try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var theme=t==="light"||t==="dark"?t:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var l=localStorage.getItem("${LANG_STORAGE_KEY}");var lang=l==="zh"||l==="en"?l:"zh";var r=document.documentElement;r.dataset.theme=theme;r.dataset.lang=lang;r.lang=lang==="zh"?"zh-CN":"en";}catch(e){}})();`;
