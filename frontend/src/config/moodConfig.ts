export type PrimaryEmotionId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type SecondaryFeelingId =
	| 1
	| 2
	| 3
	| 4
	| 5
	| 6
	| 7
	| 8
	| 9
	| 10
	| 11
	| 12
	| 13
	| 14
	| 15
	| 16
	| 17
	| 18
	| 19
	| 20
	| 21
	| 22
	| 23
	| 24
	| 25
	| 26
	| 27
	| 28
	| 29
	| 30
	| 31
	| 32
	| 33
	| 34
	| 35
	| 36
	| 37
	| 38
	| 39
	| 40;

export interface PrimaryEmotionConfig {
	id: PrimaryEmotionId;
	name: string;
	emoji: string;
	secondaryFeelingIds: readonly SecondaryFeelingId[];
}

export interface SecondaryFeelingConfig {
	id: SecondaryFeelingId;
	label: string;
	parentEmotionId: PrimaryEmotionId;
}

export interface ResolvedMoodSelection {
	primary: PrimaryEmotionConfig;
	secondary: SecondaryFeelingConfig;
}

export interface LegacyMoodMapping {
	primaryEmotionId: PrimaryEmotionId;
	secondaryFeelingId: SecondaryFeelingId;
}

export const PRIMARY_EMOTIONS: readonly PrimaryEmotionConfig[] = [
	{ id: 1, name: "Joy", emoji: "🌞", secondaryFeelingIds: [1, 2, 3, 4, 5] },
	{ id: 2, name: "Trust", emoji: "🤝", secondaryFeelingIds: [6, 7, 8, 9, 10] },
	{
		id: 3,
		name: "Fear",
		emoji: "😨",
		secondaryFeelingIds: [11, 12, 13, 14, 15],
	},
	{
		id: 4,
		name: "Surprise",
		emoji: "😮",
		secondaryFeelingIds: [16, 17, 18, 19, 20],
	},
	{
		id: 5,
		name: "Sadness",
		emoji: "😢",
		secondaryFeelingIds: [21, 22, 23, 24, 25],
	},
	{
		id: 6,
		name: "Disgust",
		emoji: "🤢",
		secondaryFeelingIds: [26, 27, 28, 29, 30],
	},
	{
		id: 7,
		name: "Anger",
		emoji: "😠",
		secondaryFeelingIds: [31, 32, 33, 34, 35],
	},
	{
		id: 8,
		name: "Anticipation",
		emoji: "🌱",
		secondaryFeelingIds: [36, 37, 38, 39, 40],
	},
];

export const SECONDARY_FEELINGS: readonly SecondaryFeelingConfig[] = [
	{ id: 1, label: "Happy", parentEmotionId: 1 },
	{ id: 2, label: "Excited", parentEmotionId: 1 },
	{ id: 3, label: "Content", parentEmotionId: 1 },
	{ id: 4, label: "Grateful", parentEmotionId: 1 },
	{ id: 5, label: "Proud", parentEmotionId: 1 },
	{ id: 6, label: "Loved", parentEmotionId: 2 },
	{ id: 7, label: "Accepted", parentEmotionId: 2 },
	{ id: 8, label: "Safe", parentEmotionId: 2 },
	{ id: 9, label: "Connected", parentEmotionId: 2 },
	{ id: 10, label: "Confident", parentEmotionId: 2 },
	{ id: 11, label: "Anxious", parentEmotionId: 3 },
	{ id: 12, label: "Worried", parentEmotionId: 3 },
	{ id: 13, label: "Nervous", parentEmotionId: 3 },
	{ id: 14, label: "Insecure", parentEmotionId: 3 },
	{ id: 15, label: "Overwhelmed", parentEmotionId: 3 },
	{ id: 16, label: "Amazed", parentEmotionId: 4 },
	{ id: 17, label: "Astonished", parentEmotionId: 4 },
	{ id: 18, label: "Confused", parentEmotionId: 4 },
	{ id: 19, label: "Speechless", parentEmotionId: 4 },
	{ id: 20, label: "Curious", parentEmotionId: 4 },
	{ id: 21, label: "Lonely", parentEmotionId: 5 },
	{ id: 22, label: "Disappointed", parentEmotionId: 5 },
	{ id: 23, label: "Heartbroken", parentEmotionId: 5 },
	{ id: 24, label: "Hopeless", parentEmotionId: 5 },
	{ id: 25, label: "Nostalgic", parentEmotionId: 5 },
	{ id: 26, label: "Repulsed", parentEmotionId: 6 },
	{ id: 27, label: "Uncomfortable", parentEmotionId: 6 },
	{ id: 28, label: "Contemptuous", parentEmotionId: 6 },
	{ id: 29, label: "Ashamed", parentEmotionId: 6 },
	{ id: 30, label: "Guilty", parentEmotionId: 6 },
	{ id: 31, label: "Frustrated", parentEmotionId: 7 },
	{ id: 32, label: "Irritated", parentEmotionId: 7 },
	{ id: 33, label: "Resentful", parentEmotionId: 7 },
	{ id: 34, label: "Furious", parentEmotionId: 7 },
	{ id: 35, label: "Jealous", parentEmotionId: 7 },
	{ id: 36, label: "Hopeful", parentEmotionId: 8 },
	{ id: 37, label: "Eager", parentEmotionId: 8 },
	{ id: 38, label: "Motivated", parentEmotionId: 8 },
	{ id: 39, label: "Optimistic", parentEmotionId: 8 },
	{ id: 40, label: "Impatient", parentEmotionId: 8 },
];

const primaryEmotionById = new Map<PrimaryEmotionId, PrimaryEmotionConfig>(
	PRIMARY_EMOTIONS.map((emotion) => [emotion.id, emotion]),
);

const secondaryFeelingById = new Map<
	SecondaryFeelingId,
	SecondaryFeelingConfig
>(SECONDARY_FEELINGS.map((feeling) => [feeling.id, feeling]));

export function isPrimaryEmotionId(value: unknown): value is PrimaryEmotionId {
	return (
		typeof value === "number" &&
		primaryEmotionById.has(value as PrimaryEmotionId)
	);
}

export function isSecondaryFeelingId(
	value: unknown,
): value is SecondaryFeelingId {
	return (
		typeof value === "number" &&
		secondaryFeelingById.has(value as SecondaryFeelingId)
	);
}

export function getPrimaryEmotion(
	id: unknown,
): PrimaryEmotionConfig | undefined {
	return isPrimaryEmotionId(id) ? primaryEmotionById.get(id) : undefined;
}

export function getSecondaryFeeling(
	id: unknown,
): SecondaryFeelingConfig | undefined {
	return isSecondaryFeelingId(id) ? secondaryFeelingById.get(id) : undefined;
}

export function getSecondaryFeelingsForPrimary(
	primaryEmotionId: unknown,
): readonly SecondaryFeelingConfig[] {
	const primary = getPrimaryEmotion(primaryEmotionId);
	if (!primary) return [];
	return primary.secondaryFeelingIds
		.map((id) => secondaryFeelingById.get(id))
		.filter(
			(feeling): feeling is SecondaryFeelingConfig => feeling !== undefined,
		);
}

export function resolveMoodSelection(
	primaryEmotionId: unknown,
	secondaryFeelingId: unknown,
): ResolvedMoodSelection | undefined {
	const primary = getPrimaryEmotion(primaryEmotionId);
	const secondary = getSecondaryFeeling(secondaryFeelingId);
	if (!primary || !secondary || secondary.parentEmotionId !== primary.id)
		return undefined;
	return { primary, secondary };
}

// Old six-mood labels from earlier versions map to the closest new feeling.
export const LEGACY_MOOD_MAPPINGS: Readonly<Record<string, LegacyMoodMapping>> =
	{
		happy: { primaryEmotionId: 1, secondaryFeelingId: 1 },
		excited: { primaryEmotionId: 1, secondaryFeelingId: 2 },
		calm: { primaryEmotionId: 1, secondaryFeelingId: 3 },
		sad: { primaryEmotionId: 5, secondaryFeelingId: 22 },
		anxious: { primaryEmotionId: 3, secondaryFeelingId: 11 },
		stressed: { primaryEmotionId: 3, secondaryFeelingId: 15 },
	};

export function mapLegacyMoodLabel(
	label: string,
): LegacyMoodMapping | undefined {
	return LEGACY_MOOD_MAPPINGS[label.trim().toLowerCase()];
}
