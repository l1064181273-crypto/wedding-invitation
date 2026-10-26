import { weddingConfig } from '../config/wedding'
const memory = new Map<string, string>()
export function readLocal<T>(key: string, fallback: T): T {
  const fullKey = `wedding:${weddingConfig.site.invitationId}:${key}`
  let raw = memory.get(fullKey)
  try {
    raw ??= localStorage.getItem(fullKey) ?? undefined
  } catch {
    /* 禁用存储时仍可使用本次会话数据。 */
  }
  try {
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}
export function writeLocal(key: string, value: unknown): { persisted: boolean } {
  const fullKey = `wedding:${weddingConfig.site.invitationId}:${key}`
  const raw = JSON.stringify(value)
  memory.set(fullKey, raw)
  try {
    localStorage.setItem(fullKey, raw)
    return { persisted: true }
  } catch {
    return { persisted: false }
  }
}
export function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}
