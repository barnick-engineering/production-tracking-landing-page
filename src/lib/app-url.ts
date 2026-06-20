export function getAppUrl(plan?: string): string {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:5173'
  if (!plan) return base
  const url = new URL(base)
  url.searchParams.set('plan', plan)
  return url.toString()
}
