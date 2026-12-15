import { mockDashboardContent, mockMoodEntries } from '../data/mockData'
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
import { loadHabits, setHabitCompletion } from './habitService'
import {
  addJournalEntry,
  loadJournalEntries,
  modifyJournalEntry,
  removeJournalEntry,
} from './journalService'
import {
  getMoodActivityLabel,
  getTodayMoodRecord,
  saveMoodCheckIn,
  seedMoodRecordsIfNeeded,
} from './moodService'
import { getCurrentDateKey, getPlantStage, getStageProgress, loadPlantGrowth, PLANT_STAGES, rewardGrowthActivity } from './plantGrowthService'
import { loadUserProfile, persistUserProfile } from './profileService'
import { getWellnessData, logWellnessRecord } from './wellnessService'

export { describeMoodRecord, getTodayMoodRecord } from './moodService'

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

export function getJournalEntries(): JournalEntry[] {
  return loadJournalEntries()
}

export function createJournalEntry(input: JournalEntryInput): JournalSaveResult {
  const entry = addJournalEntry(input)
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
    entries: loadJournalEntries(),
    growth: nextGrowth,
    awarded,
    ...(growthError ? { growthError } : {}),
  }
}

export function updateJournalEntry(id: string, changes: JournalEntryUpdate): JournalEntry {
  return modifyJournalEntry(id, changes)
}

export function deleteJournalEntry(id: string): boolean {
  return removeJournalEntry(id)
}

export function getMoodEntries(): MoodRecord[] {
  return seedMoodRecordsIfNeeded(mockMoodEntries)
}

export function createMoodEntry(input: MoodCheckInInput): MoodEntrySaveResult {
  getMoodEntries()
  const saved = saveMoodCheckIn(input)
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

export function getHabits(): HabitWithCompletion[] {
  return loadHabits()
}

export function updateHabitCompletion(habitId: number, completed: boolean): HabitUpdateResult {
  return setHabitCompletion(habitId, completed)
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

export function getDashboardData(now = new Date()): DashboardData {
  const growth = getGrowthData()
  const wellnessData = getWellnessRecords()
  const todayKey = getCurrentDateKey(now)
  const moodEntries = getMoodEntries()

  return {
    user: getUserProfile(),
    dateKey: todayKey,
    dateLabel: new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(now),
    greeting: greetingForHour(now.getHours()),
    growth,
    todayMood: getTodayMoodRecord(moodEntries, todayKey),
    wellness: buildWellnessStats(wellnessData),
    habits: getHabits(),
    recentJournalEntries: getJournalEntries().slice(0, 2),
    dailyReflection: mockDashboardContent.dailyReflection,
  }
}

export function getInsightsData(): InsightsData {
  const growthState = loadPlantGrowth()
  const growth = toGrowthOverview(growthState)
  return {
    totalJournalEntries: getJournalEntries().length,
    totalMoodCheckIns: getMoodEntries().length,
    totalHabitCompletions: growthState.activities.filter(activity => activity.type === 'habit').length,
    totalWellnessLogs: growthState.activities.filter(activity =>
      activity.type === 'water' || activity.type === 'sleep' || activity.type === 'activity',
    ).length,
    totalGrowthPoints: growthState.totalPoints,
    currentStageName: growth.stage.name,
  }
}

