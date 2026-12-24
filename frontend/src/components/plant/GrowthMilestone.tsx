import { Check } from "lucide-react";
import type { PlantStageConfig } from "../../types/plant";

export function GrowthMilestone({
	stage,
	reached,
}: {
	stage: PlantStageConfig;
	reached: boolean;
}) {
	return (
		<article
			className={`rounded-2xl border p-4 ${reached ? "border-leaf-green/15 bg-pale-mint/55" : "border-earth-brown/10 bg-white/70"}`}
		>
			<div
				className={`grid size-8 place-items-center rounded-full ${reached ? "bg-leaf-green text-white" : "bg-warm-cream text-earth-brown"}`}
			>
				{reached ? (
					<Check size={15} />
				) : (
					<span className="text-xs">{stage.stage}</span>
				)}
			</div>
			<h3 className="mt-3 font-serif text-base font-semibold">{stage.name}</h3>
			<p className="mt-1 text-xs leading-5 text-muted-text">{stage.message}</p>
		</article>
	);
}
