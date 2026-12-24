import type { PlantStageConfig } from "../../types/plant";

export function PlantStageIndicator({
	stages,
	currentStage,
	onPreview,
}: {
	stages: PlantStageConfig[];
	currentStage: number;
	onPreview?: (stage: number) => void;
}) {
	return (
		<ol className="grid grid-cols-5 gap-2" aria-label="Plant growth stages">
			{stages.map((stage) => {
				const reached = stage.stage <= currentStage;
				return (
					<li key={stage.stage}>
						<button
							type="button"
							disabled={!onPreview}
							onClick={() => onPreview?.(stage.stage)}
							className={`w-full text-center ${onPreview ? "cursor-pointer" : "cursor-default"}`}
						>
							<span
								className={`mx-auto block size-3 rounded-full border transition-colors ${reached ? "border-leaf-green bg-leaf-green" : "border-earth-brown/35 bg-white"} ${stage.stage === currentStage ? "ring-4 ring-pale-mint" : ""}`}
							/>
							<span
								className={`mt-2 block text-[9px] leading-3 sm:text-xs ${reached ? "font-semibold text-dark-text" : "text-muted-text"}`}
							>
								{stage.name}
							</span>
						</button>
					</li>
				);
			})}
		</ol>
	);
}
