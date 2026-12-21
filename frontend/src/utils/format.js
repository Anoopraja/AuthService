export function formatDate(value) {
  const date = new Date(value)
  return value && !Number.isNaN(date.getTime()) ? new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(date) : '—'
}
export function initials(value = '') {
  return String(value).trim().split(/\s+/).slice(0, 2).map((x) => x[0]?.toUpperCase()).join('') || '?'
}
