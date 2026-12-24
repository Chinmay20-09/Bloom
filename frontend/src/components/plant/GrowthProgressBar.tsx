import type { PlantStageConfig } from "../../types/plant";

interface GrowthProgressBarProps {
	percentage: number;
	stage: PlantStageConfig;
	remaining: number;
}

export function GrowthProgressBar({
	percentage,
	stage,
	remaining,
}: GrowthProgressBarProps) {
	return (
		<div>
			<div className="mb-2 flex items-center justify-between text-xs">
				<span className="font-semibold text-dark-text">{stage.name}</span>
				<span className="text-muted-text">
					{stage.stage === 5
						? "Fully blooming"
						: `${remaining} points to next stage`}
				</span>
			</div>
			<div
				className="h-2.5 overflow-hidden rounded-full bg-pale-mint"
				role="progressbar"
				aria-label="Progress toward next plant stage"
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={percentage}
			>
				<div
					className="h-full rounded-full bg-leaf-green transition-[width] duration-700 ease-out"
					style={{ width: `${percentage}%` }}
				/>
			</div>
		</div>
	);
}
