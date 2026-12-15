export interface StoredValue<T> {
  exists: boolean
  value: T | null
}

export function readStoredValue<T>(key: string, validate: (value: unknown) => T | null): StoredValue<T> {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return { exists: false, value: null }
    const parsed: unknown = JSON.parse(raw)
    return { exists: true, value: validate(parsed) }
  } catch (error) {
    console.warn(`Unable to read stored data for "${key}".`, error)
    return { exists: true, value: null }
  }
}

export function writeStoredValue(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    throw new Error('Unable to save your changes in this browser.', { cause: error })
  }
}
