import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BloomPlant } from "../../components/plant/BloomPlant";
import { BotanicalBackground } from "../../components/plant/BotanicalBackground";
import { GrowthActivityList } from "../../components/plant/GrowthActivityList";
import { GrowthMilestone } from "../../components/plant/GrowthMilestone";
import { GrowthProgressBar } from "../../components/plant/GrowthProgressBar";
import { PlantStageIndicator } from "../../components/plant/PlantStageIndicator";
import { getGrowthData } from "../../services/dataService";
import type { GrowthOverview } from "../../types";

export function MyGrowthPage() {
	const [growthData, setGrowthData] = useState<GrowthOverview | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [previewStage, setPreviewStage] = useState<number | null>(null);

	useEffect(() => {
		let active = true;
		getGrowthData()
			.then((data) => {
				if (active) setGrowthData(data);
			})
			.catch((loadError) => {
				if (active)
					setError(
						loadError instanceof Error
							? loadError.message
							: "Unable to load your growth.",
					);
			});
		return () => {
			active = false;
		};
	}, []);

	if (!growthData) {
		return (
			<p
				role={error ? "alert" : "status"}
				className="rounded-2xl bg-white px-5 py-8 text-center text-sm text-muted-text"
			>
				{error ?? "Loading your growth…"}
			</p>
		);
	}

	const growth = growthData.state;
	const actualStage = growthData.stage;
	const progress = growthData.progress;
	const displayedStage = previewStage
		? growthData.stages[previewStage - 1]
		: actualStage;

	return (
		<motion.main
			initial={{ opacity: 0, y: 8 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.45 }}
		>
			<header className="mb-7">
				<p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-leaf-green">
					Your personal journey
				</p>
				<h1 className="font-serif text-3xl font-semibold text-dark-text sm:text-4xl">
					My Growth
				</h1>
				<p className="mt-2 max-w-xl text-sm leading-6 text-muted-text">
					Your journey doesn't need to look like anyone else's.
				</p>
			</header>

			<section className="relative overflow-hidden rounded-[2rem] border border-leaf-green/[0.08] bg-[linear-gradient(135deg,#E2EEE2,#F7F5EB_70%,#F2D8C8)] px-5 py-7 sm:px-8">
				<BotanicalBackground />
				<div className="relative grid items-center gap-4 lg:grid-cols-[1fr_360px]">
					<div className="order-2 lg:order-1">
						<p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">
							{previewStage ? "Stage preview" : "Current stage"}
						</p>
						<h2 className="mt-2 font-serif text-3xl font-semibold text-dark-text">
							{displayedStage.name}
						</h2>
						<p className="mt-3 max-w-lg font-serif text-lg leading-8 text-dark-text/80">
							“{displayedStage.message}”
						</p>
						<div className="mt-6 max-w-lg">
							<p className="mb-2 text-sm text-muted-text">
								<span className="font-bold text-dark-text">
									{growth.totalPoints}
								</span>{" "}
								accumulated growth points
							</p>
							<GrowthProgressBar
								percentage={progress.percentage}
								stage={actualStage}
								remaining={progress.remaining}
							/>
						</div>
					</div>
					<div className="order-1 flex justify-center lg:order-2">
						<BloomPlant stage={displayedStage.stage} size="large" />
					</div>
				</div>
			</section>

			<section className="mt-8 rounded-[2rem] border border-leaf-green/[0.07] bg-white p-5 sm:p-7">
				<div className="mb-6 flex items-end justify-between gap-4">
					<div>
						<p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">
							Growth timeline
						</p>
						<h2 className="mt-2 font-serif text-xl font-semibold">
							A plant, growing in its own time
						</h2>
					</div>
					{previewStage && (
						<button
							type="button"
							onClick={() => setPreviewStage(null)}
							className="text-xs font-semibold text-leaf-green hover:underline"
						>
							Show my plant
						</button>
					)}
				</div>
				<PlantStageIndicator
					stages={growthData.stages}
					currentStage={actualStage.stage}
					onPreview={(stage) => setPreviewStage(stage)}
				/>
			</section>

			<div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.75fr]">
				<section>
					<div className="mb-4">
						<p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">
							Recent care
						</p>
						<h2 className="mt-2 font-serif text-xl font-semibold">
							Activities that helped you grow
						</h2>
					</div>
					<GrowthActivityList activities={growth.activities} />
				</section>
				<section>
					<div className="mb-4">
						<p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">
							Milestones
						</p>
						<h2 className="mt-2 font-serif text-xl font-semibold">
							Stages reached
						</h2>
					</div>
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
						{growthData.stages.map((stage) => (
							<GrowthMilestone
								key={stage.stage}
								stage={stage}
								reached={growth.milestonesReached.includes(stage.stage)}
							/>
						))}
					</div>
				</section>
			</div>
		</motion.main>
	);
}
