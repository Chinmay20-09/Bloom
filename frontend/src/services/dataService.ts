import { DEFAULT_USER_ID } from '../config/appConfig'
import { getPrimaryEmotion, getSecondaryFeelingsForPrimary, PRIMARY_EMOTIONS } from '../config/moodConfig'
import { mockDashboardContent } from '../data/mockData'
import type {
  DashboardData,
  GrowthOverview,
  HabitUpdateResult,
  HabitWithCompletion,
  InsightsData,
  JournalEntry,
  JournalEntryInput,
  JournalEntryUpdate,
  JournalSaveResult,
  MoodCheckInInput,
  MoodEntrySaveResult,
  MoodRecord,
  UserProfile,
  UserProfileUpdate,
  WellnessData,
  WellnessLogInput,
  WellnessMutationResult,
} from '../types'
import type { ApiHabit, ApiJournalEntry, ApiMood } from './api'
import {
  completeHabit,
  createHabit as createApiHabit,
  createJournal as createApiJournal,
  createMood as createApiMood,
  deleteHabit as deleteApiHabit,
  deleteJournal as deleteApiJournal,
  getHabitHistory,
  getHabits as getApiHabits,
  getJournalEntries as getApiJournalEntries,
  getMoods,
  updateJournal as updateApiJournal,
} from './api'
import {
  validateJournalInput,
} from './journalService'
import {
  getMoodActivityLabel,
  getTodayMoodRecord as findTodayMoodRecord,
  sortMoodRecords,
} from './moodService'
import { getCurrentDateKey, getPlantStage, getStageProgress, loadPlantGrowth, PLANT_STAGES, rewardGrowthActivity } from './plantGrowthService'
import { loadUserProfile, persistUserProfile } from './profileService'
import { getWellnessData, logWellnessRecord } from './wellnessService'

export { describeMoodRecord, getTodayMoodRecord } from './moodService'

function mapJournalEntry(entry: ApiJournalEntry): JournalEntry {
  return {
    id: String(entry.journal_id),
    userId: DEFAULT_USER_ID,
    title: entry.title,
    content: entry.content,
    mood: entry.mood,
    ...(entry.img ? { image: entry.img } : {}),
    createdAt: entry.created_at,
  }
}

function mapMoodRecord(record: ApiMood): MoodRecord {
  const base = {
    id: String(record.mood_id),
    userId: DEFAULT_USER_ID,
    date: record.mood_date,
    createdAt: record.created_at,
    ...(record.note ? { note: record.note } : {}),
  }
  const primary = PRIMARY_EMOTIONS.find(
    emotion => emotion.name.toLowerCase() === record.mood.trim().toLowerCase(),
  )
  const secondary = primary
    ? getSecondaryFeelingsForPrimary(primary.id).find(
      feeling => feeling.label.toLowerCase() === record.secondary_mood?.trim().toLowerCase(),
    )
    : undefined

  if (primary && secondary) {
    return { ...base, primaryEmotionId: primary.id, secondaryFeelingId: secondary.id }
  }
  return {
    ...base,
    primaryEmotionId: null,
    secondaryFeelingId: null,
    legacyLabel: [record.mood, record.secondary_mood].filter(Boolean).join(' · ') || 'Earlier mood check-in',
  }
}

function mapHabit(habit: ApiHabit, completedDates: readonly string[], today: string): HabitWithCompletion {
  return {
    id: habit.habit_id,
    title: habit.title,
    details: habit.details ?? '',
    frequencyDays: habit.frequency_days,
    completed: completedDates.includes(today),
  }
}

function toGrowthOverview(state = loadPlantGrowth()): GrowthOverview {
  return {
    state,
    stage: getPlantStage(state.totalPoints),
    progress: getStageProgress(state.totalPoints),
    stages: PLANT_STAGES,
  }
}

export function getGrowthData(): GrowthOverview {
  return toGrowthOverview()
}

export function getUserProfile(): UserProfile {
  return loadUserProfile()
}

export function updateUserProfile(changes: UserProfileUpdate): UserProfile {
  return persistUserProfile(changes)
}

export async function getJournalEntries(): Promise<JournalEntry[]> {
  const entries = await getApiJournalEntries()
  return entries
    .map(mapJournalEntry)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
}

export async function createJournalEntry(input: JournalEntryInput): Promise<JournalSaveResult> {
  const validInput = validateJournalInput(input)
  const saved = await createApiJournal({
    title: validInput.title,
    content: validInput.content,
    mood: validInput.mood,
    img: validInput.image ?? null,
  })
  const entry = mapJournalEntry(saved)
  const growth = loadPlantGrowth()
  let nextGrowth = growth
  let awarded = 0
  let growthError: string | undefined

  try {
    const result = rewardGrowthActivity(growth, 'journal', `Journal entry: ${entry.title}`, 'journal-entry')
    nextGrowth = result.state
    awarded = result.awarded
  } catch (error) {
    growthError = error instanceof Error ? error.message : 'Unable to update growth.'
  }

  return {
    entry,
    entries: await getJournalEntries(),
    growth: nextGrowth,
    awarded,
    ...(growthError ? { growthError } : {}),
  }
}

export async function updateJournalEntry(id: string, changes: JournalEntryUpdate): Promise<JournalEntry> {
  const journalId = Number(id)
  if (!Number.isInteger(journalId) || journalId < 1) throw new Error('Journal entry not found.')
  await updateApiJournal(journalId, {
    ...(changes.title !== undefined ? { title: changes.title } : {}),
    ...(changes.content !== undefined ? { content: changes.content } : {}),
    ...(changes.mood !== undefined ? { mood: changes.mood } : {}),
    ...(changes.image !== undefined ? { img: changes.image ?? null } : {}),
  })
  const entries = await getJournalEntries()
  const updated = entries.find(entry => entry.id === id)
  if (!updated) throw new Error('Updated journal entry could not be loaded.')
  return updated
}

export async function deleteJournalEntry(id: string): Promise<boolean> {
  const journalId = Number(id)
  if (!Number.isInteger(journalId) || journalId < 1) throw new Error('Journal entry not found.')
  await deleteApiJournal(journalId)
  return true
}

export async function getMoodEntries(): Promise<MoodRecord[]> {
  const records = await getMoods()
  return sortMoodRecords(records.map(mapMoodRecord))
}

export async function createMoodEntry(input: MoodCheckInInput): Promise<MoodEntrySaveResult> {
  const selection = getPrimaryEmotion(input.primaryEmotionId)
  const secondary = selection && getSecondaryFeelingsForPrimary(selection.id)
    .find(feeling => feeling.id === input.secondaryFeelingId)
  if (!selection || !secondary) throw new Error('Please choose a valid mood and feeling.')

  const currentRecords = await getMoodEntries()
  const existing = findTodayMoodRecord(currentRecords)
  if (existing) throw new Error('Your mood check-in is already saved for today.')
  const payload = {
    mood: selection.name,
    secondary_mood: secondary.label,
    note: input.note?.trim() || null,
    mood_date: getCurrentDateKey(),
  }
  const record = await createApiMood(payload)
  const mappedRecord = mapMoodRecord(record)
  if (mappedRecord.primaryEmotionId === null) {
    throw new Error('The saved mood could not be matched to the selected emotion.')
  }
  const saved = {
    record: mappedRecord,
    records: await getMoodEntries(),
    updated: false,
  }
  const growth = loadPlantGrowth()
  let nextGrowth = growth
  let growthError: string | undefined

  try {
    const result = rewardGrowthActivity(growth, 'mood', getMoodActivityLabel(input), 'daily-check-in')
    nextGrowth = result.state
  } catch (error) {
    growthError = error instanceof Error ? error.message : 'Unable to update growth.'
  }

  return {
    ...saved,
    growth: nextGrowth,
    ...(growthError ? { growthError } : {}),
  }
}

export async function getHabits(): Promise<HabitWithCompletion[]> {
  const today = getCurrentDateKey()
  const habits = await getApiHabits()
  const completionLists = await Promise.all(habits.map(habit => getHabitHistory(habit.habit_id)))
  return habits.map((habit, index) =>
    mapHabit(habit, completionLists[index].map(completion => completion.completed_date), today),
  )
}

export async function createHabit(input: { title: string; details: string; frequencyDays: number[] }): Promise<void> {
  await createApiHabit({
    title: input.title.trim(),
    details: input.details.trim(),
    frequency_days: input.frequencyDays,
  })
}

export async function deleteHabit(habitId: number): Promise<void> {
  await deleteApiHabit(habitId)
}

export async function updateHabitCompletion(habitId: number, completed: boolean): Promise<HabitUpdateResult> {
  const today = getCurrentDateKey()
  if (!completed) throw new Error('Habit completions cannot be removed.')
  await completeHabit(habitId, today)

  const growth = loadPlantGrowth()
  const habit = (await getHabits()).find(item => item.id === habitId)
  if (!habit) throw new Error('Habit not found.')
  const nextGrowth = rewardGrowthActivity(growth, 'habit', habit.title, `habit-${habitId}`).state

  return { growth: nextGrowth, habits: await getHabits() }
}

export function getWellnessRecords(): WellnessData {
  return getWellnessData()
}

export function updateWellnessRecord(input: WellnessLogInput): WellnessMutationResult {
  return logWellnessRecord(input)
}

function greetingForHour(hour: number): string {
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

function buildWellnessStats(data: WellnessData): DashboardData['wellness'] {
  const { waterLitres, sleepHours, movement } = data.today
  return {
    water: {
      value: waterLitres !== null ? `${waterLitres} L` : '—',
      detail: waterLitres !== null ? 'Logged today' : 'Not logged yet',
      progress: waterLitres !== null ? 100 : 0,
      sample: waterLitres === null,
    },
    sleep: {
      value: sleepHours !== null ? `${sleepHours} hours` : '—',
      detail: sleepHours !== null ? 'Logged today' : 'Not logged yet',
      progress: sleepHours !== null ? 100 : 0,
      sample: sleepHours === null,
    },
    movement: {
      value: movement !== null ? 'Recorded' : '—',
      detail: movement ?? 'Not logged yet',
      progress: movement !== null ? 100 : 0,
      sample: movement === null,
    },
    screenTime: {
      value: mockDashboardContent.screenTimeValue,
      detail: mockDashboardContent.screenTimeDetail,
      progress: 0,
      sample: true,
    },
  }
}

export async function getDashboardData(now = new Date()): Promise<DashboardData> {
  const growth = getGrowthData()
  const wellnessData = getWellnessRecords()
  const todayKey = getCurrentDateKey(now)
  const [moodEntries, habits, journalEntries] = await Promise.all([
    getMoodEntries(),
    getHabits(),
    getJournalEntries(),
  ])

  return {
    user: getUserProfile(),
    dateKey: todayKey,
    dateLabel: new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(now),
    greeting: greetingForHour(now.getHours()),
    growth,
    todayMood: findTodayMoodRecord(moodEntries, todayKey),
    wellness: buildWellnessStats(wellnessData),
    habits,
    recentJournalEntries: journalEntries.slice(0, 2),
    dailyReflection: mockDashboardContent.dailyReflection,
  }
}

export async function getInsightsData(): Promise<InsightsData> {
  const growthState = loadPlantGrowth()
  const growth = toGrowthOverview(growthState)
  const [journalEntries, moodEntries] = await Promise.all([getJournalEntries(), getMoodEntries()])
  return {
    totalJournalEntries: journalEntries.length,
    totalMoodCheckIns: moodEntries.length,
    totalHabitCompletions: growthState.activities.filter(activity => activity.type === 'habit').length,
    totalWellnessLogs: growthState.activities.filter(activity =>
      activity.type === 'water' || activity.type === 'sleep' || activity.type === 'activity',
    ).length,
    totalGrowthPoints: growthState.totalPoints,
    currentStageName: growth.stage.name,
  }
}

