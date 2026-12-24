import {
	DEFAULT_USER_ID,
	JOURNAL_LIMITS,
	STORAGE_KEYS,
} from "../config/appConfig";
import { mockJournalEntries } from "../data/mockData";
import type {
	JournalEntry,
	JournalEntryInput,
	JournalEntryUpdate,
	JournalMoodValue,
} from "../types";
import { readStoredValue, writeStoredValue } from "./storage";

function isValidTimestamp(value: unknown): value is string {
	return (
		typeof value === "string" &&
		value.trim() !== "" &&
		!Number.isNaN(Date.parse(value))
	);
}

const JOURNAL_MOOD_VALUES: readonly JournalMoodValue[] = [
	"Very difficult",
	"A little difficult",
	"Somewhere in between",
	"Mostly good",
	"Very good",
];

function isJournalMood(value: unknown): value is JournalMoodValue {
	return (
		typeof value === "string" &&
		JOURNAL_MOOD_VALUES.includes(value as JournalMoodValue)
	);
}

function sanitizeEntry(value: unknown): JournalEntry | null {
	if (!value || typeof value !== "object") return null;
	const raw = value as Record<string, unknown>;
	const id = typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : null;
	const title = typeof raw.title === "string" ? raw.title.trim() : "";
	const content = typeof raw.content === "string" ? raw.content.trim() : "";
	if (!id || !title || !content || !isJournalMood(raw.mood)) return null;

	return {
		id,
		userId:
			typeof raw.userId === "string" && raw.userId.trim()
				? raw.userId.trim()
				: DEFAULT_USER_ID,
		title,
		content,
		mood: raw.mood,
		...(typeof raw.image === "string" && raw.image.trim()
			? { image: raw.image.trim() }
			: {}),
		createdAt: isValidTimestamp(raw.createdAt)
			? raw.createdAt
			: new Date(0).toISOString(),
		...(isValidTimestamp(raw.updatedAt) ? { updatedAt: raw.updatedAt } : {}),
	};
}

function sortEntries(entries: readonly JournalEntry[]): JournalEntry[] {
	return [...entries].sort(
		(a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt),
	);
}

export function validateJournalInput(
	input: JournalEntryInput,
): JournalEntryInput {
	const title = input.title.trim();
	const content = input.content.trim();
	const mood = input.mood;
	if (!title) throw new Error("Please add a title for your reflection.");
	if (title.length > JOURNAL_LIMITS.titleMaxLength) {
		throw new Error(
			`Titles can be up to ${JOURNAL_LIMITS.titleMaxLength} characters long.`,
		);
	}
	if (!content) throw new Error("Please write a few words before saving.");
	if (content.length > JOURNAL_LIMITS.contentMaxLength) {
		throw new Error(
			`Entries can be up to ${JOURNAL_LIMITS.contentMaxLength} characters long.`,
		);
	}
	if (!mood) throw new Error("Please choose how this moment felt.");
	const image = input.image?.trim();
	return { title, content, mood: input.mood, ...(image ? { image } : {}) };
}

export function loadJournalEntries(): JournalEntry[] {
	const stored = readStoredValue(STORAGE_KEYS.journal, (value) => {
		if (!Array.isArray(value)) return null;
		return value
			.map(sanitizeEntry)
			.filter((entry): entry is JournalEntry => entry !== null);
	});

	if (stored.value) return sortEntries(stored.value);

	if (!stored.exists) {
		const seeded = mockJournalEntries.map((entry) => ({ ...entry }));
		try {
			writeStoredValue(STORAGE_KEYS.journal, seeded);
		} catch (error) {
			console.warn(
				"Unable to store sample journal entries in local storage.",
				error,
			);
		}
		return sortEntries(seeded);
	}

	return [];
}

export function addJournalEntry(input: JournalEntryInput): JournalEntry {
	const validInput = validateJournalInput(input);
	const entries = loadJournalEntries();
	const entry: JournalEntry = {
		id: `journal-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
		userId: DEFAULT_USER_ID,
		title: validInput.title,
		content: validInput.content,
		mood: validInput.mood,
		...(validInput.image ? { image: validInput.image } : {}),
		createdAt: new Date().toISOString(),
	};
	writeStoredValue(STORAGE_KEYS.journal, sortEntries([...entries, entry]));
	return entry;
}

export function modifyJournalEntry(
	id: string,
	changes: JournalEntryUpdate,
): JournalEntry {
	const entries = loadJournalEntries();
	const index = entries.findIndex((entry) => entry.id === id);
	if (index < 0) throw new Error("Journal entry not found.");

	const current = entries[index];
	const validInput = validateJournalInput({
		title: changes.title ?? current.title,
		content: changes.content ?? current.content,
		mood: changes.mood ?? current.mood,
		image: changes.image ?? current.image,
	});
	const updated: JournalEntry = {
		...current,
		title: validInput.title,
		content: validInput.content,
		mood: validInput.mood,
		...(validInput.image ? { image: validInput.image } : {}),
		updatedAt: new Date().toISOString(),
	};
	if (!validInput.image) delete updated.image;
	const next = entries.map((entry, entryIndex) =>
		entryIndex === index ? updated : entry,
	);
	writeStoredValue(STORAGE_KEYS.journal, next);
	return updated;
}

export function removeJournalEntry(id: string): boolean {
	const entries = loadJournalEntries();
	const next = entries.filter((entry) => entry.id !== id);
	if (next.length === entries.length) return false;
	writeStoredValue(STORAGE_KEYS.journal, next);
	return true;
}
