export const CATEGORIES = [
  'food',
  'transport',
  'housing',
  'bills',
  'shopping',
  'entertainment',
  'salary',
  'other',
]

const CATEGORY_KEY_MAP = Object.fromEntries(
  CATEGORIES.map((k) => [k, `cat${k[0].toUpperCase()}${k.slice(1)}`]),
)

export function getCategoryLabel(catKey, t) {
  if (!catKey) return ''
  return t[CATEGORY_KEY_MAP[catKey]] || catKey
}
