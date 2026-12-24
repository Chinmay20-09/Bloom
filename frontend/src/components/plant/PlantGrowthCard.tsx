import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { BloomPlant } from "./BloomPlant";
import { GrowthProgressBar } from "./GrowthProgressBar";
import type { PlantStageConfig } from "../../types/plant";

export function PlantGrowthCard({
	stage,
	points,
	progress,
	remaining,
}: {
	stage: PlantStageConfig;
	points: number;
	progress: number;
	remaining: number;
}) {
	const navigate = useNavigate();
	return (
		<section className="relative overflow-hidden rounded-[2rem] border border-leaf-green/10 bg-[linear-gradient(135deg,#E2EEE2_0%,#F7F5EB_72%,#F2D8C8_100%)] px-5 py-6 shadow-[0_16px_45px_rgba(52,79,59,0.08)] sm:px-7">
			<div className="absolute -right-10 -top-12 size-36 rounded-full border border-white/70" />
			<div className="absolute -bottom-16 left-1/3 size-40 rounded-full border border-white/50" />
			<div className="relative grid items-center gap-2 sm:grid-cols-[1fr_260px] lg:grid-cols-[1fr_300px]">
				<div className="order-2 sm:order-1">
					<p className="text-[11px] font-bold uppercase tracking-[0.18em] text-leaf-green">
						Your growth journey
					</p>
					<h2 className="mt-2 font-serif text-2xl font-semibold text-dark-text sm:text-3xl">
						Your little BLOOM
					</h2>
					<p className="mt-2 text-sm font-semibold text-leaf-green">
						{stage.message}
					</p>
					<p className="mt-1 max-w-md text-sm leading-6 text-muted-text">
						Every small act of care helps you grow.
					</p>
					<div className="mt-5 max-w-md">
						<GrowthProgressBar
							percentage={progress}
							stage={stage}
							remaining={remaining}
						/>
					</div>
					<div className="mt-5 flex flex-wrap items-end justify-between gap-4">
						<div>
							<p className="text-xs text-muted-text">Total growth points</p>
							<p className="font-serif text-3xl font-semibold text-dark-text">
								{points}
							</p>
						</div>
						<button
							type="button"
							onClick={() => navigate("/growth")}
							className="flex min-h-11 items-center gap-2 rounded-full bg-forest-green px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(52,79,59,.16)] transition-transform hover:-translate-y-0.5"
						>
							View growth journey <ArrowRight size={16} />
						</button>
					</div>
				</div>
				<div className="order-1 flex justify-center sm:order-2">
					<BloomPlant stage={stage.stage} size="large" />
				</div>
			</div>
		</section>
	);
}
