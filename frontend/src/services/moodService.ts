import { DEFAULT_USER_ID, STORAGE_KEYS } from '../config/appConfig'
import {
  getPrimaryEmotion,
  getSecondaryFeeling,
  mapLegacyMoodLabel,
  resolveMoodSelection,
} from '../config/moodConfig'
import type {
  CheckInMoodRecord,
  MoodCheckInInput,
  MoodRecord,
  SavedMoodResult,
} from '../types/mood'
import { getCurrentDateKey, loadPlantGrowth } from './plantGrowthService'

export const MOOD_STORAGE_KEY = STORAGE_KEYS.mood

export function sortMoodRecords(records: readonly MoodRecord[]): MoodRecord[] {
  return [...records].sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date)
    return b.createdAt.localeCompare(a.createdAt)
  })
}

export function getTodayMoodRecord(records: readonly MoodRecord[], today = getCurrentDateKey()): MoodRecord | undefined {
  return records.find(record => record.date === today)
}

function asNonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null
}

function isValidTimestamp(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '' && !Number.isNaN(Date.parse(value))
}

function sanitizeRecord(value: unknown): MoodRecord | null {
  if (!value || typeof value !== 'object') return null
  const raw = value as Record<string, unknown>
  const id = asNonEmptyString(raw.id)
  const date = asNonEmptyString(raw.date)
  if (!id || !date) return null

  const base = {
    id,
    userId: asNonEmptyString(raw.userId) ?? DEFAULT_USER_ID,
    date,
    createdAt: isValidTimestamp(raw.createdAt) ? raw.createdAt : `${date}T00:00:00.000Z`,
    ...(isValidTimestamp(raw.updatedAt) ? { updatedAt: raw.updatedAt } : {}),
    ...(asNonEmptyString(raw.note) ? { note: asNonEmptyString(raw.note) as string } : {}),
  }

  const selection = resolveMoodSelection(raw.primaryEmotionId, raw.secondaryFeelingId)
  if (selection) {
    return {
      ...base,
      primaryEmotionId: selection.primary.id,
      secondaryFeelingId: selection.secondary.id,
    }
  }

  return {
    ...base,
    primaryEmotionId: null,
    secondaryFeelingId: null,
    legacyLabel: asNonEmptyString(raw.legacyLabel) ?? 'Earlier mood check-in',
  }
}

function migrateLegacyMoodActivities(existing: readonly MoodRecord[]): MoodRecord[] {
  const knownDates = new Set(existing.map(record => record.date))
  const migrated: MoodRecord[] = []

  for (const activity of loadPlantGrowth().activities) {
    if (activity.type !== 'mood' || knownDates.has(activity.date)) continue
    const legacyMood = activity.label.replace(/\s+mood check-in$/i, '').trim() || activity.label.trim()
    const mapping = mapLegacyMoodLabel(legacyMood)
    const base = {
      id: `legacy:${activity.id}`,
      userId: DEFAULT_USER_ID,
      date: activity.date,
      createdAt: isValidTimestamp(activity.createdAt) ? activity.createdAt : `${activity.date}T00:00:00.000Z`,
    }
    if (mapping) {
      migrated.push({
        ...base,
        primaryEmotionId: mapping.primaryEmotionId,
        secondaryFeelingId: mapping.secondaryFeelingId,
      })
    } else {
      migrated.push({
        ...base,
        primaryEmotionId: null,
        secondaryFeelingId: null,
        legacyLabel: legacyMood || 'Earlier mood check-in',
      })
    }
    knownDates.add(activity.date)
  }

  return [...existing, ...migrated]
}

function persistRecords(records: readonly MoodRecord[]) {
  try {
    localStorage.setItem(MOOD_STORAGE_KEY, JSON.stringify(records))
  } catch (error) {
    throw new Error('Unable to save your mood check-in in this browser.', { cause: error })
  }
}

export function loadMoodRecords(): MoodRecord[] {
  let stored: MoodRecord[] = []
  try {
    const saved = localStorage.getItem(MOOD_STORAGE_KEY)
    if (saved) {
      const parsed: unknown = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        stored = parsed
          .map(sanitizeRecord)
          .filter((record): record is MoodRecord => record !== null)
      }
    }
  } catch (error) {
    console.warn('Unable to read saved mood records from local storage.', error)
  }

  const merged = migrateLegacyMoodActivities(stored)
  if (merged.length !== stored.length) {
    try {
      localStorage.setItem(MOOD_STORAGE_KEY, JSON.stringify(merged))
    } catch (error) {
      console.warn('Unable to store migrated mood records in local storage.', error)
    }
  }

  return sortMoodRecords(merged)
}

export function seedMoodRecordsIfNeeded(seed: readonly MoodRecord[]): MoodRecord[] {
  const existing = loadMoodRecords()
  let hasStoredKey = false
  try {
    hasStoredKey = localStorage.getItem(MOOD_STORAGE_KEY) !== null
  } catch (error) {
    console.warn('Unable to check stored mood records in local storage.', error)
  }
  if (hasStoredKey || existing.length > 0) return existing

  const seeded = seed.map(record => ({ ...record }))
  try {
    localStorage.setItem(MOOD_STORAGE_KEY, JSON.stringify(seeded))
  } catch (error) {
    console.warn('Unable to store sample mood records in local storage.', error)
  }
  return sortMoodRecords(seeded)
}

export function getMoodActivityLabel(input: Pick<MoodCheckInInput, 'primaryEmotionId' | 'secondaryFeelingId'>): string {
  const selection = resolveMoodSelection(input.primaryEmotionId, input.secondaryFeelingId)
  if (!selection) throw new Error('The selected mood is not valid.')
  return `${selection.primary.name} · ${selection.secondary.label} mood check-in`
}

export function saveMoodCheckIn(input: MoodCheckInInput): SavedMoodResult {
  const selection = resolveMoodSelection(input.primaryEmotionId, input.secondaryFeelingId)
  if (!selection) {
    throw new Error('Please choose a primary emotion and one of its feelings.')
  }

  const records = loadMoodRecords()
  const today = getCurrentDateKey()
  const now = new Date().toISOString()
  const note = input.note?.trim() ? input.note.trim() : undefined
  const todayIndex = records.findIndex(record => record.date === today)
  const existing = todayIndex >= 0 ? records[todayIndex] : undefined

  const record: CheckInMoodRecord = existing
    ? {
        id: existing.id,
        userId: existing.userId,
        primaryEmotionId: selection.primary.id,
        secondaryFeelingId: selection.secondary.id,
        ...(note ? { note } : {}),
        date: existing.date,
        createdAt: existing.createdAt,
        updatedAt: now,
      }
    : {
        id: `mood-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        userId: DEFAULT_USER_ID,
        primaryEmotionId: selection.primary.id,
        secondaryFeelingId: selection.secondary.id,
        ...(note ? { note } : {}),
        date: today,
        createdAt: now,
      }

  const nextRecords = existing
    ? records.map((item, index) => (index === todayIndex ? record : item))
    : [...records, record]
  persistRecords(nextRecords)

  return {
    record,
    records: sortMoodRecords(nextRecords),
    updated: Boolean(existing),
  }
}

export function describeMoodRecord(record: MoodRecord): {
  emoji: string
  title: string
  feeling: string | null
  isLegacy: boolean
} {
  if (record.primaryEmotionId === null || record.secondaryFeelingId === null) {
    return { emoji: '🌿', title: record.legacyLabel, feeling: null, isLegacy: true }
  }
  const primary = getPrimaryEmotion(record.primaryEmotionId)
  const feeling = getSecondaryFeeling(record.secondaryFeelingId)
  if (!primary || !feeling) {
    return { emoji: '🌿', title: 'Earlier mood check-in', feeling: null, isLegacy: true }
  }
  return { emoji: primary.emoji, title: primary.name, feeling: feeling.label, isLegacy: false }
}
