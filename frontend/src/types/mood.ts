import type {
	PrimaryEmotionId,
	SecondaryFeelingId,
} from "../config/moodConfig";

interface MoodRecordBase {
	id: string;
	userId: string;
	date: string;
	createdAt: string;
	updatedAt?: string;
	note?: string;
}

export interface CheckInMoodRecord extends MoodRecordBase {
	primaryEmotionId: PrimaryEmotionId;
	secondaryFeelingId: SecondaryFeelingId;
}

export interface UnmappedMoodRecord extends MoodRecordBase {
	primaryEmotionId: null;
	secondaryFeelingId: null;
	legacyLabel: string;
}

export type MoodRecord = CheckInMoodRecord | UnmappedMoodRecord;

export interface MoodCheckInInput {
	primaryEmotionId: PrimaryEmotionId;
	secondaryFeelingId: SecondaryFeelingId;
	note?: string;
}

export interface SavedMoodResult {
	record: CheckInMoodRecord;
	records: MoodRecord[];
	updated: boolean;
}
