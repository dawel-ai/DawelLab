import { getCollection } from 'astro:content';
import { collectionEntryPublicPublished } from './contentFilters';

/** 所有已发布且可公开展示的内容中出现的标签（含 projects.relatedTags） */
export async function getAllUniqueTags(): Promise<string[]> {
  const s = new Set<string>();
  const [notes, industry, projects, updates] = await Promise.all([
    getCollection('notes', collectionEntryPublicPublished),
    getCollection('industry', collectionEntryPublicPublished),
    getCollection('projects', collectionEntryPublicPublished),
    getCollection('updates', collectionEntryPublicPublished),
  ]);
  for (const e of notes) {
    for (const t of e.data.tags ?? []) {
      const k = t.trim();
      if (k) s.add(k);
    }
  }
  for (const e of industry) {
    for (const t of e.data.tags ?? []) {
      const k = t.trim();
      if (k) s.add(k);
    }
  }
  for (const e of projects) {
    for (const t of e.data.tags ?? []) {
      const k = t.trim();
      if (k) s.add(k);
    }
    for (const t of e.data.relatedTags ?? []) {
      const k = t.trim();
      if (k) s.add(k);
    }
  }
  for (const e of updates) {
    for (const t of e.data.tags ?? []) {
      const k = t.trim();
      if (k) s.add(k);
    }
  }
  return [...s];
}
