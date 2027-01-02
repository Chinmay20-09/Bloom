import type { JournalMoodValue } from "../types";

const API_URL = (
	import.meta.env.VITE_API_URL ?? "http://localhost:8000"
).replace(/\/$/, "");

export interface ApiMood {
	mood_id: number;
	mood: string;
	secondary_mood: string | null;
	note: string | null;
	created_at: string;
	mood_date: string;
}

export interface ApiJournalEntry {
	journal_id: number;
	title: string;
	content: string;
	mood: JournalMoodValue;
	img: string | null;
	created_at: string;
}

export interface ApiHabit {
	habit_id: number;
	title: string;
	details: string | null;
	created_at: string;
	frequency_days: number[];
}

export interface ApiHabitCompletion {
	habit_id: number;
	completed_date: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
	let response: Response;
	try {
		response = await fetch(`${API_URL}${path}`, {
			...init,
			headers: {
				...(init?.body ? { "Content-Type": "application/json" } : {}),
				...init?.headers,
			},
		});
	} catch (error) {
		throw new Error(
			"Unable to reach the BLOOM backend. Start the backend and try again.",
			{ cause: error },
		);
	}

	if (!response.ok) {
		let detail = `Request failed (${response.status}).`;
		try {
			const body: unknown = await response.json();
			if (
				body &&
				typeof body === "object" &&
				"detail" in body &&
				typeof body.detail === "string"
			) {
				detail = body.detail;
			}
		} catch {
			// Keep the HTTP status message when the server does not return JSON.
		}
		throw new Error(detail);
	}

	if (response.status === 204) return undefined as T;
	return response.json() as Promise<T>;
}

function jsonBody(value: unknown): string {
	return JSON.stringify(value);
}

export function getMoods(): Promise<ApiMood[]> {
	return request<ApiMood[]>("/moods");
}

export function createMood(
	input: Pick<ApiMood, "mood" | "secondary_mood" | "note" | "mood_date">,
): Promise<ApiMood> {
	return request<ApiMood>("/moods", { method: "POST", body: jsonBody(input) });
}

export function getJournalEntries(): Promise<ApiJournalEntry[]> {
	return request<ApiJournalEntry[]>("/journals");
}

export function createJournal(input: {
	title: string;
	content: string;
	mood: JournalMoodValue;
	img: string | null;
}): Promise<ApiJournalEntry> {
	return request<ApiJournalEntry>("/journals", {
		method: "POST",
		body: jsonBody(input),
	});
}

export function updateJournal(
	id: number,
	changes: Partial<{
		title: string;
		content: string;
		mood: JournalMoodValue;
		img: string | null;
	}>,
): Promise<void> {
	return request<void>(`/journal/${id}`, {
		method: "PATCH",
		body: jsonBody(changes),
	});
}

export function deleteJournal(id: number): Promise<void> {
	return request<void>(`/journal/${id}`, { method: "DELETE" });
}

export function getHabits(): Promise<ApiHabit[]> {
	return request<ApiHabit[]>("/habits");
}

export function getHabitHistory(id: number): Promise<ApiHabitCompletion[]> {
	return request<ApiHabitCompletion[]>(`/habit/${id}/history`);
}

export function createHabit(input: {
	title: string;
	details: string;
	frequency_days: number[];
}): Promise<void> {
	return request<void>("/habits", { method: "POST", body: jsonBody(input) });
}

export function deleteHabit(id: number): Promise<void> {
	return request<void>(`/habit/${id}`, { method: "DELETE" });
}

export function completeHabit(
	id: number,
	completedDate: string,
): Promise<void> {
	return request<void>(`/habit/${id}/streak`, {
		method: "POST",
		body: jsonBody({ completed_date: completedDate }),
	});
}

export interface ApiWellness {
	wellness_id: number;
	wellness_type: "water" | "sleep" | "movement" | "excercise" | "phone_use";
	value: number | string;
	log_date: string;
}

export function getWellnessRecords(): Promise<ApiWellness[]> {
	return request<ApiWellness[]>("/wellness");
}

export function createWellnessRecord(input: {
	wellness_type: ApiWellness["wellness_type"];
	value: number | string;
	log_date: string;
}): Promise<ApiWellness> {
	return request<ApiWellness>(`/wellness/${input.wellness_type}`, {
		method: "POST",
		body: jsonBody(input),
	});
}

export interface ApiGrowth {
	growth_id: number;
	activity_type: string;
	point_awareded: number;
	date: string;
	current_point: number;
}

export function getGrowthRecords(): Promise<ApiGrowth[]> {
	return request<ApiGrowth[]>("/growth");
}

export interface ApiProfile {
	profile_id: number;
	username: string;
	display_name: string | null;
	alias: string | null;
	bio: string | null;
	avatar: string | null;
	created_at: string;
	updated_at: string;
}

export function getProfiles(): Promise<ApiProfile[]> {
	return request<ApiProfile[]>("/profiles");
}

export function createProfile(input: {
	username: string;
	display_name?: string | null;
	alias?: string | null;
	bio?: string | null;
	avatar?: string | null;
}): Promise<ApiProfile> {
	return request<ApiProfile>("/profiles", {
		method: "POST",
		body: jsonBody(input),
	});
}

export function updateProfile(
	id: number,
	changes: Partial<{
		username: string;
		display_name: string | null;
		alias: string | null;
		bio: string | null;
		avatar: string | null;
	}>,
): Promise<ApiProfile> {
	return request<ApiProfile>(`/profile/${id}`, {
		method: "PATCH",
		body: jsonBody(changes),
	});
}

export interface ApiInsightsSummary {
	start_date: string | null;
	end_date: string | null;
	moods: {
		total_entries: number;
		average_score: number | null;
	};
	habits: {
		total_scheduled: number;
		total_completed: number;
		completion_rate: number;
	};
	wellness: {
		total_logs: number;
	};
}

export function getInsightsSummary(params?: {
	start_date?: string;
	end_date?: string;
}): Promise<ApiInsightsSummary> {
	const query = new URLSearchParams();
	if (params?.start_date) query.set("start_date", params.start_date);
	if (params?.end_date) query.set("end_date", params.end_date);
	const suffix = query.toString() ? `?${query.toString()}` : "";
	return request<ApiInsightsSummary>(`/insights${suffix}`);
}

export interface ApiMoodInsights {
	start_date: string | null;
	end_date: string | null;
	total_entries: number;
	average_score: number | null;
	trend: { date: string; average_score: number; count: number }[];
	distribution: Record<string, number>;
}

export interface ApiHabitInsights {
	start_date: string | null;
	end_date: string | null;
	total_scheduled: number;
	total_completed: number;
	completion_rate: number;
	habits: {
		habit_id: number;
		title: string;
		scheduled_days: number;
		completed_days: number;
		completion_rate: number;
	}[];
}

export interface ApiWellnessTypeSummary {
	wellness_type: string;
	count: number;
	total: number;
	average: number | null;
	latest: number | string | null;
}

export interface ApiWellnessInsights {
	start_date: string | null;
	end_date: string | null;
	total_logs: number;
	by_type: ApiWellnessTypeSummary[];
}

function insightsQuery(params?: { start_date?: string; end_date?: string }) {
	const query = new URLSearchParams();
	if (params?.start_date) query.set("start_date", params.start_date);
	if (params?.end_date) query.set("end_date", params.end_date);
	return query.toString() ? `?${query.toString()}` : "";
}

export function getMoodInsights(params?: {
	start_date?: string;
	end_date?: string;
}): Promise<ApiMoodInsights> {
	return request<ApiMoodInsights>(`/insights/moods${insightsQuery(params)}`);
}

export function getHabitInsights(params?: {
	start_date?: string;
	end_date?: string;
}): Promise<ApiHabitInsights> {
	return request<ApiHabitInsights>(`/insights/habits${insightsQuery(params)}`);
}

export function getWellnessInsights(params?: {
	start_date?: string;
	end_date?: string;
}): Promise<ApiWellnessInsights> {
	return request<ApiWellnessInsights>(
		`/insights/wellness${insightsQuery(params)}`,
	);
}

export interface ApiSettings {
	settings_id: number;
	profile_id: number | null;
	theme: "light" | "dark";
	language: string;
	reminders_enabled: boolean;
	reminder_time: string;
	water_reminder: boolean;
	mood_reminder: boolean;
	habit_reminder: boolean;
	journal_reminder: boolean;
	share_analytics: boolean;
	profile_visibility: "private" | "friends" | "public";
	created_at: string;
}

export function getSettings(profileId?: number): Promise<ApiSettings> {
	const suffix = profileId !== undefined ? `?profile_id=${profileId}` : "";
	return request<ApiSettings>(`/settings${suffix}`);
}

export function createSettings(
	input: Partial<Omit<ApiSettings, "settings_id" | "created_at">> & {
		profile_id: number;
	},
): Promise<ApiSettings> {
	return request<ApiSettings>("/settings", {
		method: "POST",
		body: jsonBody(input),
	});
}

export function updateSettings(
	id: number,
	changes: Partial<{
		theme: "light" | "dark";
		language: string;
		reminders_enabled: boolean;
		reminder_time: string;
		water_reminder: boolean;
		mood_reminder: boolean;
		habit_reminder: boolean;
		journal_reminder: boolean;
		share_analytics: boolean;
		profile_visibility: "private" | "friends" | "public";
	}>,
): Promise<ApiSettings> {
	return request<ApiSettings>(`/settings/${id}`, {
		method: "PATCH",
		body: jsonBody(changes),
	});
}

export interface ApiHomeSummary {
	date: string;
	mood: ApiMood | null;
	habits: {
		total: number;
		completed: number;
		habits: { habit_id: number; title: string; completed: boolean }[];
	};
	wellness: ApiWellness[];
	plant: {
		total_points: number;
		stage: { stage: number; name: string; message: string };
		progress_percentage: number;
		points_to_next_stage: number;
	};
}

export function getHomeSummary(day?: string): Promise<ApiHomeSummary> {
	const suffix = day ? `?day=${encodeURIComponent(day)}` : "";
	return request<ApiHomeSummary>(`/home${suffix}`);
}
