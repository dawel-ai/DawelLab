/** Tag 用于 URL 路径：encodeURIComponent，避免特殊字符破坏路由 */
export function tagToParam(tag: string): string {
  return encodeURIComponent(tag.trim());
}

export function paramToTag(param: string | undefined): string {
  if (!param) return '';
  try {
    return decodeURIComponent(param);
  } catch {
    return param;
  }
}
