import { DEFAULT_USER_ID, STORAGE_KEYS } from '../config/appConfig'
import { mockUserProfile } from '../data/mockData'
import type { UserProfile, UserProfileUpdate } from '../types'
import { readStoredValue, writeStoredValue } from './storage'

export function makeInitials(name: string): string {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('')
  return initials || mockUserProfile.initials
}

function sanitizeProfile(value: unknown): UserProfile | null {
  if (!value || typeof value !== 'object') return null
  const raw = value as Record<string, unknown>
  const name = typeof raw.name === 'string' ? raw.name.trim() : ''
  if (!name) return null
  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : DEFAULT_USER_ID,
    name,
    initials: typeof raw.initials === 'string' && raw.initials.trim()
      ? raw.initials.trim().slice(0, 3).toUpperCase()
      : makeInitials(name),
    accountLabel: typeof raw.accountLabel === 'string' && raw.accountLabel.trim()
      ? raw.accountLabel.trim()
      : mockUserProfile.accountLabel,
  }
}

export function loadUserProfile(): UserProfile {
  const stored = readStoredValue(STORAGE_KEYS.profile, sanitizeProfile)
  return stored.value ?? { ...mockUserProfile }
}

export function persistUserProfile(changes: UserProfileUpdate): UserProfile {
  const current = loadUserProfile()
  const name = changes.name !== undefined ? changes.name.trim() : current.name
  if (!name) throw new Error('Your name cannot be empty.')

  const accountLabel = changes.accountLabel !== undefined
    ? changes.accountLabel.trim()
    : current.accountLabel

  let initials = current.initials
  if (changes.initials !== undefined) {
    initials = changes.initials.trim().slice(0, 3).toUpperCase() || makeInitials(name)
  } else if (changes.name !== undefined) {
    initials = makeInitials(name)
  }

  const next: UserProfile = {
    ...current,
    name,
    initials,
    accountLabel: accountLabel || current.accountLabel,
  }
  writeStoredValue(STORAGE_KEYS.profile, next)
  return next
}
