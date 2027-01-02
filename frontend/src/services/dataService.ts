import { DEFAULT_USER_ID, WELLNESS_LIMITS } from "../config/appConfig";
import {
	getPrimaryEmotion,
	getSecondaryFeelingsForPrimary,
	PRIMARY_EMOTIONS,
} from "../config/moodConfig";
import { mockDashboardContent, mockUserProfile } from "../data/mockData";
import type {
	DashboardData,
	GrowthActivity,
	GrowthActivityType,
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
	PlantGrowthState,
	PlantStage,
	UserProfile,
	UserProfileUpdate,
	WellnessData,
	WellnessLogInput,
	WellnessMutationResult,
	WellnessRecord,
} from "../types";
import type {
	ApiGrowth,
	ApiHabit,
	ApiHabitInsights,
	ApiJournalEntry,
	ApiMood,
	ApiMoodInsights,
	ApiProfile,
	ApiSettings,
	ApiWellness,
	ApiWellnessInsights,
} from "./api";
import {
	completeHabit,
	createHabit as createApiHabit,
	createJournal as createApiJournal,
	createMood as createApiMood,
	createProfile as createApiProfile,
	createSettings as createApiSettings,
	createWellnessRecord,
	deleteHabit as deleteApiHabit,
	deleteJournal as deleteApiJournal,
	getGrowthRecords,
	getHabitHistory,
	getHabitInsights,
	getHabits as getApiHabits,
	getHomeSummary,
	getInsightsSummary,
	getJournalEntries as getApiJournalEntries,
	getMoodInsights,
	getMoods,
	getProfiles,
	getSettings as getApiSettings,
	getWellnessInsights,
	getWellnessRecords as getApiWellnessRecords,
	updateJournal as updateApiJournal,
	updateProfile as updateApiProfile,
	updateSettings as updateApiSettings,
} from "./api";
import { validateJournalInput } from "./journalService";
import {
	getTodayMoodRecord as findTodayMoodRecord,
	sortMoodRecords,
} from "./moodService";
import {
	getCurrentDateKey,
	getPlantStage,
	getStageProgress,
	PLANT_STAGES,
} from "./plantGrowthService";
import { makeInitials } from "./profileService";

export { describeMoodRecord, getTodayMoodRecord } from "./moodService";

function mapJournalEntry(entry: ApiJournalEntry): JournalEntry {
	return {
		id: String(entry.journal_id),
		userId: DEFAULT_USER_ID,
		title: entry.title,
		content: entry.content,
		mood: entry.mood,
		...(entry.img ? { image: entry.img } : {}),
		createdAt: entry.created_at,
	};
}

function mapMoodRecord(record: ApiMood): MoodRecord {
	const base = {
		id: String(record.mood_id),
		userId: DEFAULT_USER_ID,
		date: record.mood_date,
		createdAt: record.created_at,
		...(record.note ? { note: record.note } : {}),
	};
	const primary = PRIMARY_EMOTIONS.find(
		(emotion) =>
			emotion.name.toLowerCase() === record.mood.trim().toLowerCase(),
	);
	const secondary = primary
		? getSecondaryFeelingsForPrimary(primary.id).find(
				(feeling) =>
					feeling.label.toLowerCase() ===
					record.secondary_mood?.trim().toLowerCase(),
			)
		: undefined;

	if (primary && secondary) {
		return {
			...base,
			primaryEmotionId: primary.id,
			secondaryFeelingId: secondary.id,
		};
	}
	return {
		...base,
		primaryEmotionId: null,
		secondaryFeelingId: null,
		legacyLabel:
			[record.mood, record.secondary_mood].filter(Boolean).join(" · ") ||
			"Earlier mood check-in",
	};
}

function mapHabit(
	habit: ApiHabit,
	completedDates: readonly string[],
	today: string,
): HabitWithCompletion {
	return {
		id: habit.habit_id,
		title: habit.title,
		details: habit.details ?? "",
		frequencyDays: habit.frequency_days,
		completed: completedDates.includes(today),
	};
}

const GROWTH_ACTIVITY_LABELS: Record<string, string> = {
	mood: "Mood check-in",
	journal: "Journal entry",
	habit: "Habit completed",
	water: "Water intake",
	sleep: "Sleep logged",
	movement: "Movement",
	excercise: "Exercise",
	phone_use: "Screen time",
	activity: "Wellness activity",
};

function mapGrowthType(activityType: string): GrowthActivityType {
	if (activityType === "movement" || activityType === "excercise") {
		return "activity";
	}
	if (
		activityType === "mood" ||
		activityType === "journal" ||
		activityType === "habit" ||
		activityType === "water" ||
		activityType === "sleep"
	) {
		return activityType;
	}
	return "activity";
}

function mapGrowthState(records: readonly ApiGrowth[]): PlantGrowthState {
	const totalPoints = records.length
		? records[records.length - 1].current_point
		: 0;
	const activities: GrowthActivity[] = [...records].reverse().map((row) => ({
		id: `growth:${row.growth_id}`,
		type: mapGrowthType(row.activity_type),
		label: GROWTH_ACTIVITY_LABELS[row.activity_type] ?? row.activity_type,
		points: row.point_awareded,
		date: row.date,
		createdAt: `${row.date}T00:00:00.000Z`,
	}));
	const milestonesReached = PLANT_STAGES.filter(
		(stage) => stage.minPoints <= totalPoints,
	).map((stage) => stage.stage) as PlantStage[];

	return {
		totalPoints,
		activities,
		milestonesReached: milestonesReached.length ? milestonesReached : [1],
	};
}

async function getGrowthState(): Promise<PlantGrowthState> {
	return mapGrowthState(await getGrowthRecords());
}

function toGrowthOverview(state: PlantGrowthState): GrowthOverview {
	return {
		state,
		stage: getPlantStage(state.totalPoints),
		progress: getStageProgress(state.totalPoints),
		stages: PLANT_STAGES,
	};
}

export async function getGrowthData(): Promise<GrowthOverview> {
	return toGrowthOverview(await getGrowthState());
}

function mapProfile(profile: ApiProfile): UserProfile {
	const name = profile.display_name?.trim() || profile.username;
	return {
		id: String(profile.profile_id),
		name,
		initials: makeInitials(name),
		accountLabel: profile.alias?.trim() || mockUserProfile.accountLabel,
	};
}

async function getStoredProfile(): Promise<ApiProfile> {
	const profiles = await getProfiles();
	if (profiles.length) return profiles[0];
	return createApiProfile({
		username: "bloom_user",
		display_name: mockUserProfile.name,
		alias: mockUserProfile.accountLabel,
	});
}

export async function getUserProfile(): Promise<UserProfile> {
	return mapProfile(await getStoredProfile());
}

export async function updateUserProfile(
	changes: UserProfileUpdate,
): Promise<UserProfile> {
	const current = await getStoredProfile();
	const name = changes.name !== undefined ? changes.name.trim() : null;
	if (name !== null && !name) {
		throw new Error("Your name cannot be empty.");
	}
	const updated = await updateApiProfile(current.profile_id, {
		...(name !== null ? { display_name: name } : {}),
		...(changes.accountLabel !== undefined
			? { alias: changes.accountLabel.trim() || null }
			: {}),
	});
	return mapProfile(updated);
}

export async function getJournalEntries(): Promise<JournalEntry[]> {
	const entries = await getApiJournalEntries();
	return entries
		.map(mapJournalEntry)
		.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export async function createJournalEntry(
	input: JournalEntryInput,
): Promise<JournalSaveResult> {
	const validInput = validateJournalInput(input);
	const before = await getGrowthState();
	const saved = await createApiJournal({
		title: validInput.title,
		content: validInput.content,
		mood: validInput.mood,
		img: validInput.image ?? null,
	});
	const entry = mapJournalEntry(saved);
	const [entries, after] = await Promise.all([
		getJournalEntries(),
		getGrowthState(),
	]);

	return {
		entry,
		entries,
		growth: after,
		awarded: Math.max(0, after.totalPoints - before.totalPoints),
	};
}

export async function updateJournalEntry(
	id: string,
	changes: JournalEntryUpdate,
): Promise<JournalEntry> {
	const journalId = Number(id);
	if (!Number.isInteger(journalId) || journalId < 1)
		throw new Error("Journal entry not found.");
	await updateApiJournal(journalId, {
		...(changes.title !== undefined ? { title: changes.title } : {}),
		...(changes.content !== undefined ? { content: changes.content } : {}),
		...(changes.mood !== undefined ? { mood: changes.mood } : {}),
		...(changes.image !== undefined ? { img: changes.image ?? null } : {}),
	});
	const entries = await getJournalEntries();
	const updated = entries.find((entry) => entry.id === id);
	if (!updated) throw new Error("Updated journal entry could not be loaded.");
	return updated;
}

export async function deleteJournalEntry(id: string): Promise<boolean> {
	const journalId = Number(id);
	if (!Number.isInteger(journalId) || journalId < 1)
		throw new Error("Journal entry not found.");
	await deleteApiJournal(journalId);
	return true;
}

export async function getMoodEntries(): Promise<MoodRecord[]> {
	const records = await getMoods();
	return sortMoodRecords(records.map(mapMoodRecord));
}

export async function createMoodEntry(
	input: MoodCheckInInput,
): Promise<MoodEntrySaveResult> {
	const selection = getPrimaryEmotion(input.primaryEmotionId);
	const secondary =
		selection &&
		getSecondaryFeelingsForPrimary(selection.id).find(
			(feeling) => feeling.id === input.secondaryFeelingId,
		);
	if (!selection || !secondary)
		throw new Error("Please choose a valid mood and feeling.");

	const currentRecords = await getMoodEntries();
	const existing = findTodayMoodRecord(currentRecords);
	if (existing)
		throw new Error("Your mood check-in is already saved for today.");
	const payload = {
		mood: selection.name,
		secondary_mood: secondary.label,
		note: input.note?.trim() || null,
		mood_date: getCurrentDateKey(),
	};
	const record = await createApiMood(payload);
	const mappedRecord = mapMoodRecord(record);
	if (mappedRecord.primaryEmotionId === null) {
		throw new Error(
			"The saved mood could not be matched to the selected emotion.",
		);
	}
	const [records, after] = await Promise.all([
		getMoodEntries(),
		getGrowthState(),
	]);

	return {
		record: mappedRecord,
		records,
		updated: false,
		growth: after,
	};
}

export async function getHabits(): Promise<HabitWithCompletion[]> {
	const today = getCurrentDateKey();
	const habits = await getApiHabits();
	const completionLists = await Promise.all(
		habits.map((habit) => getHabitHistory(habit.habit_id)),
	);
	return habits.map((habit, index) =>
		mapHabit(
			habit,
			completionLists[index].map((completion) => completion.completed_date),
			today,
		),
	);
}

export async function createHabit(input: {
	title: string;
	details: string;
	frequencyDays: number[];
}): Promise<void> {
	await createApiHabit({
		title: input.title.trim(),
		details: input.details.trim(),
		frequency_days: input.frequencyDays,
	});
}

export async function deleteHabit(habitId: number): Promise<void> {
	await deleteApiHabit(habitId);
}

export async function updateHabitCompletion(
	habitId: number,
	completed: boolean,
): Promise<HabitUpdateResult> {
	const today = getCurrentDateKey();
	if (!completed) throw new Error("Habit completions cannot be removed.");
	await completeHabit(habitId, today);
	const [growth, habits] = await Promise.all([
		getGrowthState(),
		getHabits(),
	]);

	return { growth, habits };
}

function mapWellnessType(
	wellnessType: ApiWellness["wellness_type"],
): WellnessRecord["type"] {
	if (wellnessType === "water") return "water";
	if (wellnessType === "sleep") return "sleep";
	return "activity";
}

function wellnessActivityLabel(record: WellnessRecord): string {
	if (record.type === "water") return `Water intake: ${record.value} L`;
	if (record.type === "sleep") return `Sleep logged: ${record.value} hours`;
	return `Movement: ${record.value}`;
}

function buildWellnessData(apiRecords: readonly ApiWellness[]): WellnessData {
	const sorted = [...apiRecords].sort((a, b) => {
		if (a.log_date !== b.log_date) return b.log_date.localeCompare(a.log_date);
		return b.wellness_id - a.wellness_id;
	});
	const records: WellnessRecord[] = sorted.map((record) => ({
		id: `wellness:${record.wellness_id}`,
		userId: DEFAULT_USER_ID,
		type: mapWellnessType(record.wellness_type),
		date: record.log_date,
		value: record.value,
		createdAt: `${record.log_date}T00:00:00.000Z`,
	}));

	const todayKey = getCurrentDateKey();
	const today: WellnessData["today"] = {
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
		} else if (record.type === "activity" && today.movement === null) {
			today.movement = String(record.value);
		}
	}

	const activities: GrowthActivity[] = records.map((mapped) => {
		return {
			id: mapped.id,
			type: mapped.type === "activity" ? "activity" : mapped.type,
			label: wellnessActivityLabel(mapped),
			points: 0,
			date: mapped.date,
			createdAt: mapped.createdAt,
		};
	});

	return { today, records, activities };
}

export async function getWellnessRecords(): Promise<WellnessData> {
	return buildWellnessData(await getApiWellnessRecords());
}

function normalizeWellnessInput(input: WellnessLogInput): {
	type: ApiWellness["wellness_type"];
	value: number | string;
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
		return { type: "water", value: Math.round(value * 100) / 100 };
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
		return { type: "sleep", value: Math.round(value * 100) / 100 };
	}

	const text = String(input.value).trim();
	if (!text) throw new Error("Tell us what movement felt good.");
	if (text.length > WELLNESS_LIMITS.movement.maxLength) {
		throw new Error(
			`Movement notes can be up to ${WELLNESS_LIMITS.movement.maxLength} characters long.`,
		);
	}
	return { type: "movement", value: text };
}

export async function updateWellnessRecord(
	input: WellnessLogInput,
): Promise<WellnessMutationResult> {
	const normalized = normalizeWellnessInput(input);
	const before = await getGrowthState();
	await createWellnessRecord({
		wellness_type: normalized.type,
		value: normalized.value,
		log_date: getCurrentDateKey(),
	});
	const [data, after] = await Promise.all([
		getWellnessRecords(),
		getGrowthState(),
	]);

	return {
		data,
		growth: after,
		awarded: Math.max(0, after.totalPoints - before.totalPoints),
	};
}

function greetingForHour(hour: number): string {
	if (hour < 12) return "Good morning";
	if (hour < 18) return "Good afternoon";
	return "Good evening";
}

function latestTodayValue(
	records: readonly ApiWellness[],
	match: (record: ApiWellness) => boolean,
): ApiWellness | undefined {
	return [...records].reverse().find(match);
}

function buildWellnessStats(
	records: readonly ApiWellness[],
): DashboardData["wellness"] {
	const water = latestTodayValue(
		records,
		(record) => record.wellness_type === "water",
	);
	const sleep = latestTodayValue(
		records,
		(record) => record.wellness_type === "sleep",
	);
	const movement = latestTodayValue(
		records,
		(record) =>
			record.wellness_type === "movement" ||
			record.wellness_type === "excercise",
	);
	const screenTime = latestTodayValue(
		records,
		(record) => record.wellness_type === "phone_use",
	);

	const waterValue =
		water && typeof water.value === "number" ? water.value : null;
	const sleepValue =
		sleep && typeof sleep.value === "number" ? sleep.value : null;
	const movementValue = movement ? String(movement.value) : null;

	return {
		water: {
			value: waterValue !== null ? `${waterValue} L` : "—",
			detail: waterValue !== null ? "Logged today" : "Not logged yet",
			progress: waterValue !== null ? 100 : 0,
			sample: waterValue === null,
		},
		sleep: {
			value: sleepValue !== null ? `${sleepValue} hours` : "—",
			detail: sleepValue !== null ? "Logged today" : "Not logged yet",
			progress: sleepValue !== null ? 100 : 0,
			sample: sleepValue === null,
		},
		movement: {
			value: movementValue !== null ? "Recorded" : "—",
			detail: movementValue ?? "Not logged yet",
			progress: movementValue !== null ? 100 : 0,
			sample: movementValue === null,
		},
		screenTime: {
			value: screenTime
				? `${screenTime.value}`
				: mockDashboardContent.screenTimeValue,
			detail: screenTime
				? "Logged today"
				: mockDashboardContent.screenTimeDetail,
			progress: screenTime ? 100 : 0,
			sample: !screenTime,
		},
	};
}

export async function getDashboardData(
	now = new Date(),
): Promise<DashboardData> {
	const todayKey = getCurrentDateKey(now);
	const [home, profile, growthState, journalEntries] = await Promise.all([
		getHomeSummary(todayKey),
		getUserProfile(),
		getGrowthState(),
		getJournalEntries(),
	]);

	return {
		user: profile,
		dateKey: todayKey,
		dateLabel: new Intl.DateTimeFormat("en-US", {
			weekday: "long",
			month: "long",
			day: "numeric",
		}).format(now),
		greeting: greetingForHour(now.getHours()),
		growth: toGrowthOverview(growthState),
		todayMood: home.mood ? mapMoodRecord(home.mood) : undefined,
		wellness: buildWellnessStats(home.wellness),
		habits: home.habits.habits.map((habit) => ({
			id: habit.habit_id,
			title: habit.title,
			details: "",
			frequencyDays: [],
			completed: habit.completed,
		})),
		recentJournalEntries: journalEntries.slice(0, 2),
		dailyReflection: mockDashboardContent.dailyReflection,
	};
}

export async function getInsightsData(): Promise<InsightsData> {
	const [summary, journalEntries, growthState] = await Promise.all([
		getInsightsSummary(),
		getJournalEntries(),
		getGrowthState(),
	]);
	return {
		totalJournalEntries: journalEntries.length,
		totalMoodCheckIns: summary.moods.total_entries,
		totalHabitCompletions: summary.habits.total_completed,
		totalWellnessLogs: summary.wellness.total_logs,
		totalGrowthPoints: growthState.totalPoints,
		currentStageName: getPlantStage(growthState.totalPoints).name,
	};
}

export interface InsightRange {
	startDate?: string;
	endDate?: string;
}

export interface InsightsDetails {
	moods: ApiMoodInsights;
	habits: ApiHabitInsights;
	wellness: ApiWellnessInsights;
}

export async function getInsightsDetails(
	range: InsightRange = {},
): Promise<InsightsDetails> {
	const params = {
		start_date: range.startDate || undefined,
		end_date: range.endDate || undefined,
	};
	const [moods, habits, wellness] = await Promise.all([
		getMoodInsights(params),
		getHabitInsights(params),
		getWellnessInsights(params),
	]);
	return { moods, habits, wellness };
}

export interface ProfileDetails {
	profile: ApiProfile;
	settings: ApiSettings;
}

export async function getProfileDetails(): Promise<ProfileDetails> {
	const profile = await getStoredProfile();
	try {
		return { profile, settings: await getApiSettings(profile.profile_id) };
	} catch {
		const settings = await createApiSettings({
			profile_id: profile.profile_id,
		});
		return { profile, settings };
	}
}

export async function saveProfileDetails(
	profileId: number,
	changes: Pick<ApiProfile, "username" | "display_name" | "alias" | "bio">,
): Promise<ApiProfile> {
	const username = changes.username.trim();
	if (!username) throw new Error("Username cannot be empty.");
	return updateApiProfile(profileId, {
		username,
		display_name: changes.display_name?.trim() || null,
		alias: changes.alias?.trim() || null,
		bio: changes.bio?.trim() || null,
	});
}

export async function saveReminderSettings(
	settingsId: number,
	changes: Pick<
		ApiSettings,
		|
			"reminders_enabled"
			| "reminder_time"
			| "water_reminder"
			| "mood_reminder"
			| "habit_reminder"
			| "journal_reminder"
	>,
): Promise<ApiSettings> {
	return updateApiSettings(settingsId, changes);
}

export async function savePrivacySettings(
	settingsId: number,
	changes: Pick<ApiSettings, "share_analytics" | "profile_visibility">,
): Promise<ApiSettings> {
	return updateApiSettings(settingsId, changes);
}
