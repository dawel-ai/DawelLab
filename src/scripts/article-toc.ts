import { slugifyHeading } from '../lib/slugify';

function initArticleToc() {
  const prose = document.querySelector<HTMLElement>('.article-prose[data-article-body]');
  const list = document.querySelector<HTMLElement>('[data-article-toc-list]');
  const empty = document.querySelector<HTMLElement>('[data-article-toc-empty]');
  if (!prose || !list) return;

  const headings = [...prose.querySelectorAll<HTMLHeadingElement>('h2, h3')];
  list.innerHTML = '';

  if (headings.length === 0) {
    empty?.classList.remove('hidden');
    return;
  }

  empty?.classList.add('hidden');
  const used = new Set<string>();

  for (const el of headings) {
    const text = el.textContent?.trim() ?? '';
    if (!text) continue;

    let id = el.id || slugifyHeading(text);
    if (!id) id = 'section';
    let n = 2;
    while (used.has(id)) {
      id = `${slugifyHeading(text)}-${n++}`;
    }
    used.add(id);
    el.id = id;

    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${id}`;
    a.textContent = text;
    a.className =
      el.tagName === 'H3'
        ? 'article-toc-link article-toc-link--h3'
        : 'article-toc-link article-toc-link--h2';
    li.appendChild(a);
    list.appendChild(li);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initArticleToc);
} else {
  initArticleToc();
}
