export type PlantStage = 1 | 2 | 3 | 4 | 5;

export interface PlantStageConfig {
	stage: PlantStage;
	name: string;
	minPoints: number;
	maxPoints: number | null;
	message: string;
}

export interface GrowthActivity {
	id: string;
	type: "mood" | "journal" | "habit" | "water" | "sleep" | "activity";
	label: string;
	points: number;
	date: string;
	createdAt: string;
}

export interface PlantGrowthState {
	totalPoints: number;
	activities: GrowthActivity[];
	milestonesReached: PlantStage[];
}

export type GrowthActivityType = GrowthActivity["type"];
