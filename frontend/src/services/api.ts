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
