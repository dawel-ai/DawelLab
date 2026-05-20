import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { collectionEntryPublicPublished } from '../lib/contentFilters';

export const prerender = true;

export const GET: APIRoute = async (context) => {
  const site = context.site?.href ?? 'https://dawellab.pages.dev/';

  const [notes, industry] = await Promise.all([
    getCollection('notes', collectionEntryPublicPublished),
    getCollection('industry', collectionEntryPublicPublished),
  ]);

  const items = [...notes, ...industry]
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((entry) => {
      const path =
        entry.collection === 'notes' ? `/notes/${entry.id}` : `/industry/${entry.id}`;
      return {
        title: entry.data.title,
        pubDate: entry.data.date,
        description: entry.data.summary,
        link: new URL(path, site).href,
        categories: entry.data.tags,
      };
    });

  return rss({
    title: 'DawelLab',
    description:
      'Personal lab for AI infra, agents, quant systems, and technology observations.',
    site,
    items,
    trailingSlash: false,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    customData: '<language>zh-cn</language>',
  });
};
