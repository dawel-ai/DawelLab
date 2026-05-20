import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { collectionEntryPublicPublished } from '../lib/contentFilters';

export type SearchIndexItem = {
  title: string;
  summary: string;
  tags: string[];
  type: string;
  industryTrack?: 'llm' | 'agent';
  date: string;
  href: string;
};

export const prerender = true;

export const GET: APIRoute = async () => {
  const [notes, industry, projects, updates] = await Promise.all([
    getCollection('notes', collectionEntryPublicPublished),
    getCollection('industry', collectionEntryPublicPublished),
    getCollection('projects', collectionEntryPublicPublished),
    getCollection('updates', collectionEntryPublicPublished),
  ]);

  const items: SearchIndexItem[] = [];

  for (const e of notes) {
    items.push({
      title: e.data.title,
      summary: e.data.summary,
      tags: e.data.tags ?? [],
      type: 'note',
      date: e.data.date.toISOString(),
      href: `/notes/${e.id}`,
    });
  }
  for (const e of industry) {
    items.push({
      title: e.data.title,
      summary: e.data.summary,
      tags: e.data.tags ?? [],
      type: 'industry',
      industryTrack: e.data.industryTrack,
      date: e.data.date.toISOString(),
      href: `/industry/${e.id}`,
    });
  }
  for (const e of projects) {
    items.push({
      title: e.data.title,
      summary: e.data.summary,
      tags: [...(e.data.tags ?? []), ...(e.data.relatedTags ?? [])],
      type: 'project',
      date: e.data.date.toISOString(),
      href: `/projects/${e.id}`,
    });
  }
  for (const e of updates) {
    items.push({
      title: e.data.title,
      summary: e.data.summary,
      tags: e.data.tags ?? [],
      type: 'update',
      date: e.data.date.toISOString(),
      href: '/now',
    });
  }

  return new Response(
    JSON.stringify({ version: 1, generatedAt: new Date().toISOString(), items }),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    },
  );
};
