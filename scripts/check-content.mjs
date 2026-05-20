/**
 * 扫描 src/content 与 content-drafts 下的 .md / .mdx，校验 frontmatter 与基础质量。
 * 有 error 时 exit(1)；仅有 warning 时 exit(0)。
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = process.cwd();
const roots = [path.join(root, 'src', 'content'), path.join(root, 'content-drafts')];

let errors = 0;
let warnings = 0;

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, name.name);
    if (name.isDirectory()) walk(p, acc);
    else if (/\.(md|mdx)$/i.test(name.name)) acc.push(p);
  }
  return acc;
}

function isDraftsPath(filePath) {
  return filePath.includes(`${path.sep}content-drafts${path.sep}`);
}

function isFormalContentPath(filePath) {
  return filePath.includes(`${path.sep}src${path.sep}content${path.sep}`);
}

function approxBodyLength(body) {
  if (!body || typeof body !== 'string') return 0;
  const stripped = body.replace(/```[\s\S]*?```/g, ' ').trim();
  return stripped.length;
}

function log(kind, file, msg) {
  const prefix = kind === 'error' ? 'ERROR' : 'WARN';
  console.log(`[${prefix}] ${path.relative(root, file)}: ${msg}`);
  if (kind === 'error') errors += 1;
  else warnings += 1;
}

for (const dir of roots) {
  for (const file of walk(dir)) {
    const raw = fs.readFileSync(file, 'utf8');
    if (!raw.trim()) {
      log('error', file, 'empty file');
      continue;
    }

    let data;
    let content;
    try {
      const parsed = matter(raw);
      data = parsed.data;
      content = parsed.content;
    } catch (e) {
      log('error', file, `frontmatter parse failed: ${e?.message ?? e}`);
      continue;
    }

    if (!data || typeof data !== 'object') {
      log('error', file, 'missing frontmatter / data');
      continue;
    }

    if (data.title == null || String(data.title).trim() === '') {
      log('error', file, 'title is empty');
    }
    if (data.summary == null || String(data.summary).trim() === '') {
      log('error', file, 'summary is empty');
    }
    if (!Array.isArray(data.tags) || data.tags.length === 0) {
      log('error', file, 'tags must be a non-empty array');
    }
    if (data.status == null || String(data.status).trim() === '') {
      log('error', file, 'status is required');
    }
    if (typeof data.draft !== 'boolean') {
      log('error', file, 'draft must be explicitly true or false');
    }

    if (data.date != null) {
      const d = new Date(data.date);
      if (Number.isNaN(d.getTime())) {
        log('error', file, 'date is not a valid date');
      }
    } else {
      log('error', file, 'date is required');
    }

    const formal = isFormalContentPath(file);
    const drafts = isDraftsPath(file);

    if (formal && data.status === 'published') {
      if (data.humanReviewed === false) {
        log('error', file, 'published content cannot have humanReviewed: false');
      }
      if (data.reviewStatus === 'unreviewed') {
        log('error', file, 'published content cannot have reviewStatus: unreviewed');
      }
    }

    if (formal && data.visibility && data.visibility !== 'public') {
      log('warn', file, `visibility is "${data.visibility}" (not public) — will not appear on public site`);
    }

    if (drafts) {
      if (data.draft !== true) {
        log('warn', file, 'content-drafts: expected draft: true');
      }
      if (data.reviewStatus === 'reviewed') {
        log('warn', file, 'content-drafts: reviewStatus "reviewed" is unusual before human merge');
      }
      if (data.humanReviewed === false) {
        log('warn', file, 'content-drafts: humanReviewed false (expected for AI drafts; remember human review before publish)');
      }
    }

    const len = approxBodyLength(content);
    if (len < 100) {
      log('warn', file, `body seems short (${len} chars after stripping fenced blocks); check substance`);
    }
  }
}

console.log(`\ncheck-content: ${errors} error(s), ${warnings} warning(s)\n`);
process.exit(errors > 0 ? 1 : 0);
