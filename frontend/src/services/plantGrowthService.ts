import type { GrowthActivity, PlantGrowthState, PlantStage, PlantStageConfig } from '../types/plant'

const STORAGE_KEY = 'bloom-plant-growth-v1'

export const GROWTH_POINT_VALUES = {
  mood: 5,
  journal: 10,
  habit: 5,
  water: 3,
  sleep: 3,
  activity: 5,
} as const

export const PLANT_STAGES: PlantStageConfig[] = [
  { stage: 1, name: 'Seed', minPoints: 0, maxPoints: 19, message: 'Every beautiful thing begins somewhere.' },
  { stage: 2, name: 'First Sprout', minPoints: 20, maxPoints: 49, message: 'A little beginning is still a beginning.' },
  { stage: 3, name: 'Little Plant', minPoints: 50, maxPoints: 99, message: "Look how far you've come." },
  { stage: 4, name: 'Growing Plant', minPoints: 100, maxPoints: 179, message: 'Your small steps are becoming something beautiful.' },
  { stage: 5, name: 'Bloom', minPoints: 180, maxPoints: null, message: 'You are growing at your own pace.' },
]

export const DAILY_POINT_LIMIT = 30

function todayKey() {
  return new Intl.DateTimeFormat('en-CA').format(new Date())
}

export function getEmptyGrowthState(): PlantGrowthState {
  return { totalPoints: 0, activities: [], milestonesReached: [1] }
}

export function loadPlantGrowth(): PlantGrowthState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return getEmptyGrowthState()
    const parsed = JSON.parse(saved) as PlantGrowthState
    return {
      totalPoints: typeof parsed.totalPoints === 'number' ? parsed.totalPoints : 0,
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
      milestonesReached: Array.isArray(parsed.milestonesReached) ? parsed.milestonesReached : [1],
    }
  } catch {
    return getEmptyGrowthState()
  }
}

export function savePlantGrowth(state: PlantGrowthState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function getPlantStage(points: number): PlantStageConfig {
  return [...PLANT_STAGES].reverse().find(stage => points >= stage.minPoints) ?? PLANT_STAGES[0]
}

export function getStageProgress(points: number) {
  const stage = getPlantStage(points)
  const isFinal = stage.stage === 5
  const start = stage.minPoints
  const end = stage.maxPoints
  if (isFinal) return { percentage: 100, current: points - start, total: null, remaining: 0 }
  const span = (end ?? start) - start + 1
  const current = Math.min(span, points - start)
  return { percentage: Math.round((current / span) * 100), current, total: span, remaining: Math.max(0, (end ?? start) + 1 - points) }
}

function pointsEarnedToday(state: PlantGrowthState) {
  const today = todayKey()
  return state.activities.filter(activity => activity.date === today).reduce((sum, activity) => sum + activity.points, 0)
}

export function rewardGrowthActivity(
  state: PlantGrowthState,
  type: GrowthActivity['type'],
  label: string,
  eligibilityKey: string,
): { state: PlantGrowthState; awarded: number } {
  const today = todayKey()
  const uniqueId = `${type}:${eligibilityKey}:${today}`
  if (state.activities.some(activity => activity.id === uniqueId)) return { state, awarded: 0 }

  const points = GROWTH_POINT_VALUES[type]
  const remainingToday = Math.max(0, DAILY_POINT_LIMIT - pointsEarnedToday(state))
  if (remainingToday <= 0) return { state, awarded: 0 }

  const awarded = Math.min(points, remainingToday)
  const activity: GrowthActivity = {
    id: uniqueId,
    type,
    label,
    points: awarded,
    date: today,
    createdAt: new Date().toISOString(),
  }
  const nextState = {
    ...state,
    totalPoints: state.totalPoints + awarded,
    activities: [activity, ...state.activities],
  }
  const newStage = getPlantStage(nextState.totalPoints).stage
  nextState.milestonesReached = Array.from(new Set([...state.milestonesReached, newStage])) as PlantStage[]
  savePlantGrowth(nextState)
  return { state: nextState, awarded }
}
