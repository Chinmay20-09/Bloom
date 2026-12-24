import { mockHabitDefinitions } from "../data/mockData";
import type {
	HabitUpdateResult,
	HabitWithCompletion,
	PlantGrowthState,
} from "../types";
import {
	getCurrentDateKey,
	loadPlantGrowth,
	rewardGrowthActivity,
	savePlantGrowth,
} from "./plantGrowthService";

function habitActivityId(habitId: number, date: string) {
	return `habit:habit-${habitId}:${date}`;
}

export function buildHabits(
	growth: PlantGrowthState,
	date = getCurrentDateKey(),
): HabitWithCompletion[] {
	return mockHabitDefinitions.map((habit) => ({
		...habit,
		completed: growth.activities.some(
			(activity) =>
				activity.type === "habit" &&
				activity.date === date &&
				activity.id === habitActivityId(habit.id, date),
		),
	}));
}

export function loadHabits(): HabitWithCompletion[] {
	return buildHabits(loadPlantGrowth());
}

export function setHabitCompletion(
	habitId: number,
	completed: boolean,
): HabitUpdateResult {
	const growth = loadPlantGrowth();
	const habit = mockHabitDefinitions.find((item) => item.id === habitId);
	if (!habit) throw new Error("Habit not found.");

	const today = getCurrentDateKey();
	if (completed) {
		const result = rewardGrowthActivity(
			growth,
			"habit",
			habit.title,
			`habit-${habitId}`,
		);
		return { growth: result.state, habits: buildHabits(result.state, today) };
	}

	const activityId = habitActivityId(habitId, today);
	const activity = growth.activities.find((item) => item.id === activityId);
	if (!activity) return { growth, habits: buildHabits(growth, today) };

	const nextGrowth: PlantGrowthState = {
		...growth,
		totalPoints: Math.max(0, growth.totalPoints - activity.points),
		activities: growth.activities.filter((item) => item.id !== activityId),
	};
	savePlantGrowth(nextGrowth);
	return { growth: nextGrowth, habits: buildHabits(nextGrowth, today) };
}
