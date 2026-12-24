import { STORAGE_KEYS } from "../config/appConfig";
import type {
	GrowthActivity,
	GrowthActivityType,
	PlantGrowthState,
	PlantStage,
	PlantStageConfig,
} from "../types/plant";

const STORAGE_KEY = STORAGE_KEYS.growth;

export const GROWTH_POINT_VALUES = {
	mood: 5,
	journal: 10,
	habit: 5,
	water: 3,
	sleep: 3,
	activity: 5,
} as const;

export const PLANT_STAGES: PlantStageConfig[] = [
	{
		stage: 1,
		name: "Seed",
		minPoints: 0,
		maxPoints: 19,
		message: "Every beautiful thing begins somewhere.",
	},
	{
		stage: 2,
		name: "First Sprout",
		minPoints: 20,
		maxPoints: 49,
		message: "A little beginning is still a beginning.",
	},
	{
		stage: 3,
		name: "Little Plant",
		minPoints: 50,
		maxPoints: 99,
		message: "Look how far you've come.",
	},
	{
		stage: 4,
		name: "Growing Plant",
		minPoints: 100,
		maxPoints: 179,
		message: "Your small steps are becoming something beautiful.",
	},
	{
		stage: 5,
		name: "Bloom",
		minPoints: 180,
		maxPoints: null,
		message: "You are growing at your own pace.",
	},
];

export const DAILY_POINT_LIMIT = 30;

export function getCurrentDateKey(date = new Date()) {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

export function getEmptyGrowthState(): PlantGrowthState {
	return { totalPoints: 0, activities: [], milestonesReached: [1] };
}

export function loadPlantGrowth(): PlantGrowthState {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (!saved) return getEmptyGrowthState();
		const parsed: unknown = JSON.parse(saved);
		if (!parsed || typeof parsed !== "object") return getEmptyGrowthState();
		const stored = parsed as Partial<PlantGrowthState>;
		const activities = Array.isArray(stored.activities)
			? stored.activities.filter(isGrowthActivity)
			: [];
		const totalPoints =
			typeof stored.totalPoints === "number" &&
			Number.isFinite(stored.totalPoints)
				? Math.max(0, Math.floor(stored.totalPoints))
				: 0;
		const milestonesReached = Array.isArray(stored.milestonesReached)
			? stored.milestonesReached.filter(isPlantStage)
			: [];
		for (const stage of PLANT_STAGES) {
			if (
				stage.minPoints <= totalPoints &&
				!milestonesReached.includes(stage.stage)
			) {
				milestonesReached.push(stage.stage);
			}
		}

		return {
			totalPoints,
			activities,
			milestonesReached: milestonesReached.length ? milestonesReached : [1],
		};
	} catch (error) {
		console.warn(
			"Unable to load BLOOM plant growth from local storage.",
			error,
		);
		return getEmptyGrowthState();
	}
}

function isPlantStage(value: unknown): value is PlantStage {
	return (
		value === 1 || value === 2 || value === 3 || value === 4 || value === 5
	);
}

function isGrowthActivity(value: unknown): value is GrowthActivity {
	if (!value || typeof value !== "object") return false;
	const activity = value as Partial<GrowthActivity>;
	return (
		typeof activity.id === "string" &&
		typeof activity.label === "string" &&
		typeof activity.date === "string" &&
		typeof activity.createdAt === "string" &&
		typeof activity.points === "number" &&
		Number.isFinite(activity.points) &&
		activity.points >= 0 &&
		(activity.type === "mood" ||
			activity.type === "journal" ||
			activity.type === "habit" ||
			activity.type === "water" ||
			activity.type === "sleep" ||
			activity.type === "activity")
	);
}

export function savePlantGrowth(state: PlantGrowthState) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	} catch (error) {
		throw new Error("Unable to save BLOOM plant growth in this browser.", {
			cause: error,
		});
	}
}

export function getPlantStage(points: number): PlantStageConfig {
	return (
		[...PLANT_STAGES].reverse().find((stage) => points >= stage.minPoints) ??
		PLANT_STAGES[0]
	);
}

export function getStageProgress(points: number) {
	const stage = getPlantStage(points);
	const isFinal = stage.stage === 5;
	const start = stage.minPoints;
	const end = stage.maxPoints;
	if (isFinal)
		return {
			percentage: 100,
			current: points - start,
			total: null,
			remaining: 0,
		};
	const span = (end ?? start) - start + 1;
	const current = Math.min(span, points - start);
	return {
		percentage: Math.round((current / span) * 100),
		current,
		total: span,
		remaining: Math.max(0, (end ?? start) + 1 - points),
	};
}

function pointsEarnedToday(state: PlantGrowthState, today: string) {
	return state.activities
		.filter((activity) => activity.date === today)
		.reduce((sum, activity) => sum + activity.points, 0);
}

export function rewardGrowthActivity(
	state: PlantGrowthState,
	type: GrowthActivityType,
	label: string,
	eligibilityKey: string,
): { state: PlantGrowthState; awarded: number } {
	const today = getCurrentDateKey();
	const uniqueId = `${type}:${type === "habit" ? eligibilityKey : "daily"}:${today}`;
	if (!eligibilityKey.trim())
		throw new Error("A growth activity needs an eligibility key.");
	const alreadyRecorded = state.activities.some(
		(activity) =>
			activity.type === type &&
			activity.date === today &&
			(type !== "habit" || activity.id === uniqueId),
	);
	if (alreadyRecorded) return { state, awarded: 0 };

	const points = GROWTH_POINT_VALUES[type];
	const remainingToday = Math.max(
		0,
		DAILY_POINT_LIMIT - pointsEarnedToday(state, today),
	);
	const awarded = Math.min(points, remainingToday);
	const activity: GrowthActivity = {
		id: uniqueId,
		type,
		label,
		points: awarded,
		date: today,
		createdAt: new Date().toISOString(),
	};
	const nextState = {
		...state,
		totalPoints: state.totalPoints + awarded,
		activities: [activity, ...state.activities],
	};
	const newStage = getPlantStage(nextState.totalPoints).stage;
	nextState.milestonesReached = Array.from(
		new Set([...state.milestonesReached, newStage]),
	) as PlantStage[];
	savePlantGrowth(nextState);
	return { state: nextState, awarded };
}
