import type { JournalMoodValue } from '../types'

export const DEFAULT_USER_ID = 'user_001'

export const STORAGE_KEYS = {
  growth: 'bloom-plant-growth-v1',
  mood: 'bloom-mood-records-v1',
  journal: 'bloom-journal-entries-v1',
  profile: 'bloom-user-profile-v1',
} as const

export const JOURNAL_FEELING_OPTIONS: readonly { value: JournalMoodValue; label: string }[] = [
  { value: 1, label: 'Very difficult' },
  { value: 2, label: 'A little difficult' },
  { value: 3, label: 'Somewhere in between' },
  { value: 4, label: 'Mostly good' },
  { value: 5, label: 'Very good' },
]

export const DEFAULT_JOURNAL_MOOD: JournalMoodValue = 3

export const JOURNAL_LIMITS = {
  titleMaxLength: 100,
  contentMaxLength: 5000,
} as const

export const MOOD_NOTE_MAX_LENGTH = 400

export const WELLNESS_LIMITS = {
  water: { min: 0.1, max: 20, step: 0.1 },
  sleep: { min: 0.1, max: 24, step: 0.1 },
  movement: { maxLength: 100 },
} as const
