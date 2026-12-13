import type { FieldHook } from 'payload'

function toSlug(val: string): string {
  return val
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Auto-generates a clean URL slug from `sourceField` (e.g. 'title' or 'name')
 * whenever the slug field is left blank on Create/Update.
 */
export const autoSlug =
  (sourceField: string): FieldHook =>
  ({ data, operation, value }) => {
    if (typeof value === 'string' && value.trim().length > 0) {
      return toSlug(value)
    }

    if (operation === 'create' || !value) {
      const source = data?.[sourceField]
      if (typeof source === 'string' && source.trim().length > 0) {
        return toSlug(source)
      }
    }

    return value
  }
