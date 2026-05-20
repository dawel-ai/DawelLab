/**
 * 正式站点列表 / RSS / 搜索索引等统一使用的「可公开展示」判定。
 * 与 docs/ai-publishing-workflow.md 中发布门槛一致。
 */
export type PublishableFrontmatter = {
  draft?: boolean;
  status?: string;
  visibility?: 'public' | 'private' | 'internal';
  humanReviewed?: boolean;
  reviewStatus?: 'unreviewed' | 'reviewed' | 'needs_revision';
};

export function isPublicPublishedData(data: PublishableFrontmatter): boolean {
  if (data.draft === true) return false;
  if (data.status !== 'published') return false;
  const visibility = data.visibility ?? 'public';
  if (visibility !== 'public') return false;
  if (data.humanReviewed === false) return false;
  const review = data.reviewStatus ?? 'reviewed';
  if (review === 'unreviewed') return false;
  return true;
}

/** getCollection 第二参数 */
export function collectionEntryPublicPublished({ data }: { data: PublishableFrontmatter }): boolean {
  return isPublicPublishedData(data);
}

export function sortByDateDesc<T extends { data: { date: Date } }>(entries: T[]): T[] {
  return [...entries].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function filterPublicPublished<T extends { data: PublishableFrontmatter }>(entries: T[]): T[] {
  return entries.filter((e) => isPublicPublishedData(e.data));
}
