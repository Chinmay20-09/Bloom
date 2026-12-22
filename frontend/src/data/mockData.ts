import { DEFAULT_USER_ID } from '../config/appConfig'
import type { CheckInMoodRecord, HabitDefinition, JournalEntry, UserProfile } from '../types'

export const mockUserProfile: UserProfile = {
  id: DEFAULT_USER_ID,
  name: 'Alex Rivera',
  initials: 'AR',
  accountLabel: 'Personal account',
}

export const mockJournalEntries: readonly JournalEntry[] = [
  {
    id: 'journal-sample-1',
    userId: DEFAULT_USER_ID,
    title: 'A slow morning',
    content: 'I woke up before my alarm, made a cup of tea, and sat by the window for a while. The day felt lighter after that.',
    mood: 'Mostly good',
    createdAt: '2026-12-14T07:45:00.000Z',
  },
  {
    id: 'journal-sample-2',
    userId: DEFAULT_USER_ID,
    title: 'A small win',
    content: 'I took a short walk after lunch and called a friend. Small things, but they helped me feel more like myself.',
    mood: 'Very good',
    createdAt: '2026-12-13T18:20:00.000Z',
  },
]

// Sample mood records use only integer emotion IDs. Labels and emojis come from moodConfig.ts.
export const mockMoodEntries: readonly CheckInMoodRecord[] = [
  {
    id: 'mood-sample-1',
    userId: DEFAULT_USER_ID,
    primaryEmotionId: 1,
    secondaryFeelingId: 4,
    note: 'Grateful for a quiet evening at home.',
    date: '2026-12-14',
    createdAt: '2026-12-14T20:10:00.000Z',
  },
  {
    id: 'mood-sample-2',
    userId: DEFAULT_USER_ID,
    primaryEmotionId: 8,
    secondaryFeelingId: 36,
    date: '2026-12-13',
    createdAt: '2026-12-13T09:00:00.000Z',
  },
]

export const mockHabitDefinitions: readonly HabitDefinition[] = [
  { id: 1, title: 'Drink water' },
  { id: 2, title: 'Read for 20 minutes' },
  { id: 3, title: 'Take a short walk' },
  { id: 4, title: 'Journal your thoughts' },
]

export const mockDashboardContent = {
  dailyReflection: 'Sometimes growing means giving yourself the time and space to bloom.',
  screenTimeValue: '—',
  screenTimeDetail: 'A space to reflect, not a score',
} as const
