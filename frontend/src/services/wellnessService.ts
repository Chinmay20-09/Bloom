import { DEFAULT_USER_ID, WELLNESS_LIMITS } from "../config/appConfig";
import type {
	GrowthActivity,
	WellnessData,
	WellnessLogInput,
	WellnessMutationResult,
	WellnessRecord,
	WellnessToday,
	WellnessType,
} from "../types";
import {
	getCurrentDateKey,
	loadPlantGrowth,
	rewardGrowthActivity,
} from "./plantGrowthService";

const WATER_PREFIX = "Water intake: ";
const WATER_SUFFIX = " L";
const SLEEP_PREFIX = "Sleep logged: ";
const SLEEP_SUFFIX = " hours";
const MOVEMENT_PREFIX = "Movement: ";

function parseActivity(
	activity: GrowthActivity,
): { type: WellnessType; value: number | string } | null {
	if (activity.type === "water") {
		if (
			!activity.label.startsWith(WATER_PREFIX) ||
			!activity.label.endsWith(WATER_SUFFIX)
		)
			return null;
		const value = Number(
			activity.label.slice(WATER_PREFIX.length, -WATER_SUFFIX.length),
		);
		return Number.isFinite(value) ? { type: "water", value } : null;
	}
	if (activity.type === "sleep") {
		if (
			!activity.label.startsWith(SLEEP_PREFIX) ||
			!activity.label.endsWith(SLEEP_SUFFIX)
		)
			return null;
		const value = Number(
			activity.label.slice(SLEEP_PREFIX.length, -SLEEP_SUFFIX.length),
		);
		return Number.isFinite(value) ? { type: "sleep", value } : null;
	}
	if (activity.type === "activity") {
		if (!activity.label.startsWith(MOVEMENT_PREFIX)) return null;
		const value = activity.label.slice(MOVEMENT_PREFIX.length).trim();
		return value ? { type: "activity", value } : null;
	}
	return null;
}

function isCareActivity(activity: GrowthActivity) {
	return (
		activity.type === "water" ||
		activity.type === "sleep" ||
		activity.type === "activity"
	);
}

export function buildWellnessData(growth = loadPlantGrowth()): WellnessData {
	const activities = growth.activities.filter(isCareActivity);
	const records: WellnessRecord[] = [];

	for (const activity of activities) {
		const parsed = parseActivity(activity);
		if (!parsed) continue;
		records.push({
			id: activity.id,
			userId: DEFAULT_USER_ID,
			type: parsed.type,
			date: activity.date,
			value: parsed.value,
			createdAt: activity.createdAt,
		});
	}

	const todayKey = getCurrentDateKey();
	const today: WellnessToday = {
		waterLitres: null,
		sleepHours: null,
		movement: null,
		screenTimeMinutes: null,
	};

	for (const record of records) {
		if (record.date !== todayKey) continue;
		if (
			record.type === "water" &&
			today.waterLitres === null &&
			typeof record.value === "number"
		) {
			today.waterLitres = record.value;
		} else if (
			record.type === "sleep" &&
			today.sleepHours === null &&
			typeof record.value === "number"
		) {
			today.sleepHours = record.value;
		} else if (
			record.type === "activity" &&
			today.movement === null &&
			typeof record.value === "string"
		) {
			today.movement = record.value;
		}
	}

	return { today, records, activities };
}

export function getWellnessData(): WellnessData {
	return buildWellnessData();
}

function normalizeLogInput(input: WellnessLogInput): {
	type: WellnessType;
	value: number | string;
	label: string;
} {
	if (input.type === "water") {
		const value =
			typeof input.value === "number" ? input.value : Number(input.value);
		if (
			!Number.isFinite(value) ||
			value < WELLNESS_LIMITS.water.min ||
			value > WELLNESS_LIMITS.water.max
		) {
			throw new Error(
				`Enter water between ${WELLNESS_LIMITS.water.min} and ${WELLNESS_LIMITS.water.max} litres.`,
			);
		}
		const rounded = Math.round(value * 100) / 100;
		return {
			type: "water",
			value: rounded,
			label: `${WATER_PREFIX}${rounded}${WATER_SUFFIX}`,
		};
	}
	if (input.type === "sleep") {
		const value =
			typeof input.value === "number" ? input.value : Number(input.value);
		if (
			!Number.isFinite(value) ||
			value < WELLNESS_LIMITS.sleep.min ||
			value > WELLNESS_LIMITS.sleep.max
		) {
			throw new Error(
				`Enter sleep between ${WELLNESS_LIMITS.sleep.min} and ${WELLNESS_LIMITS.sleep.max} hours.`,
			);
		}
		const rounded = Math.round(value * 100) / 100;
		return {
			type: "sleep",
			value: rounded,
			label: `${SLEEP_PREFIX}${rounded}${SLEEP_SUFFIX}`,
		};
	}

	const text = String(input.value).trim();
	if (!text) throw new Error("Tell us what movement felt good.");
	if (text.length > WELLNESS_LIMITS.movement.maxLength) {
		throw new Error(
			`Movement notes can be up to ${WELLNESS_LIMITS.movement.maxLength} characters long.`,
		);
	}
	return { type: "activity", value: text, label: `${MOVEMENT_PREFIX}${text}` };
}

export function logWellnessRecord(
	input: WellnessLogInput,
): WellnessMutationResult {
	const growth = loadPlantGrowth();
	const normalized = normalizeLogInput(input);
	const result = rewardGrowthActivity(
		growth,
		normalized.type,
		normalized.label,
		normalized.type,
	);
	return {
		data: buildWellnessData(result.state),
		growth: result.state,
		awarded: result.awarded,
	};
}
