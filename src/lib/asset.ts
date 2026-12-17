/** public/ 기준 경로 → 배포 base(BASE_PATH)를 붙인 URL */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
