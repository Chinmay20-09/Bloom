import type { GrowthActivity, PlantGrowthState, PlantStageConfig } from './plant'
import type { MoodRecord, SavedMoodResult } from './mood'

export type JournalMoodValue =
  | 'Very difficult'
  | 'A little difficult'
  | 'Somewhere in between'
  | 'Mostly good'
  | 'Very good'

export type {
  CheckInMoodRecord,
  MoodCheckInInput,
  MoodRecord,
  SavedMoodResult,
  UnmappedMoodRecord,
} from './mood'
export type {
  GrowthActivity,
  GrowthActivityType,
  PlantGrowthState,
  PlantStage,
  PlantStageConfig,
} from './plant'



export interface UserProfile {
  id: string
  name: string
  initials: string
  accountLabel: string
}

export type UserProfileUpdate = Partial<Pick<UserProfile, 'name' | 'initials' | 'accountLabel'>>

export interface JournalEntry {
  id: string
  userId: string
  title: string
  content: string
  mood: JournalMoodValue
  image?: string
  createdAt: string
  updatedAt?: string
}

export interface JournalEntryInput {
  title: string
  content: string
  mood: JournalMoodValue
  image?: string
}

export type JournalEntryUpdate = Partial<JournalEntryInput>

export interface JournalSaveResult {
  entry: JournalEntry
  entries: JournalEntry[]
  growth: PlantGrowthState
  awarded: number
  growthError?: string
}

export interface HabitDefinition {
  id: number
  title: string
  details?: string
  frequencyDays?: number[]
}

export interface HabitWithCompletion extends HabitDefinition {
  completed: boolean
}

export interface HabitUpdateResult {
  habits: HabitWithCompletion[]
  growth: PlantGrowthState
}

export type WellnessType = 'water' | 'sleep' | 'activity'

export interface WellnessRecord {
  id: string
  userId: string
  type: WellnessType
  date: string
  value: number | string
  createdAt: string
}

export interface WellnessToday {
  waterLitres: number | null
  sleepHours: number | null
  movement: string | null
  screenTimeMinutes: number | null
}

export interface WellnessData {
  today: WellnessToday
  records: WellnessRecord[]
  activities: GrowthActivity[]
}

export interface WellnessLogInput {
  type: WellnessType
  value: number | string
}

export interface WellnessMutationResult {
  data: WellnessData
  growth: PlantGrowthState
  awarded: number
}

export interface GrowthProgress {
  percentage: number
  current: number
  total: number | null
  remaining: number
}

export interface GrowthOverview {
  state: PlantGrowthState
  stage: PlantStageConfig
  progress: GrowthProgress
  stages: PlantStageConfig[]
}

export interface DashboardStat {
  value: string
  detail: string
  progress: number
  sample: boolean
}

export interface DashboardWellness {
  water: DashboardStat
  sleep: DashboardStat
  movement: DashboardStat
  screenTime: DashboardStat
}

export interface DashboardData {
  user: UserProfile
  dateKey: string
  dateLabel: string
  greeting: string
  growth: GrowthOverview
  todayMood: MoodRecord | undefined
  wellness: DashboardWellness
  habits: HabitWithCompletion[]
  recentJournalEntries: JournalEntry[]
  dailyReflection: string
}

export interface MoodEntrySaveResult extends SavedMoodResult {
  growth: PlantGrowthState
  growthError?: string
}

export interface InsightsData {
  totalJournalEntries: number
  totalMoodCheckIns: number
  totalHabitCompletions: number
  totalWellnessLogs: number
  totalGrowthPoints: number
  currentStageName: string
}
