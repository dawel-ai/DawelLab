/**
 * 轻量阅读时间估算：中文偏字符、英文偏词，不做精确分词。
 * 返回至少 1 分钟。
 */
export function estimateReadingMinutes(
  body: string | undefined,
  _lang: 'zh' | 'en' = 'zh',
): number {
  if (!body?.trim()) return 1;

  const text = body.replace(/\s+/g, ' ').trim();
  // CJK 统一字符（含中文标点附近常见汉字区）
  const cjkMatches = text.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/g);
  const cjk = cjkMatches?.length ?? 0;
  const withoutCjk = text.replace(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uff00-\uffef]/g, ' ');
  const words = withoutCjk
    .split(/[\s,.;:!?()[\]{}'"`]+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 0).length;

  // 中文约 420 字/分钟，英文约 220 词/分钟；混合时加权求和
  const minutesZh = cjk / 420;
  const minutesEn = words / 220;
  const blended = minutesZh + minutesEn;
  const total = Math.ceil(blended > 0 ? blended : text.length / 900);

  return Math.max(1, total);
}
