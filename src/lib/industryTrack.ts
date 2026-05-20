export type IndustryTrack = 'llm' | 'agent';

export const industryTrackLabels: Record<
  IndustryTrack,
  { zh: string; en: string }
> = {
  llm: { zh: '大模型', en: 'LLM' },
  agent: { zh: 'Agent', en: 'Agent' },
};

export function getIndustryTrackLabel(track: IndustryTrack, lang: 'zh' | 'en' = 'zh'): string {
  return industryTrackLabels[track][lang === 'en' ? 'en' : 'zh'];
}

export function getIndustryTrackBadge(track: IndustryTrack, lang: 'zh' | 'en' = 'zh'): string {
  return getIndustryTrackLabel(track, lang);
}
