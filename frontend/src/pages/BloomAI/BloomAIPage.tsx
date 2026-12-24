import { Sparkles } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";

export function BloomAIPage() {
	return (
		<>
			<PageHeader
				eyebrow="Companion"
				title="BLOOM"
				description="A calm place to reflect, notice, and find your next gentle step."
			/>
			<div className="grid min-h-[420px] place-items-center rounded-[2rem] border border-forest-green/[0.06] bg-white px-6 text-center shadow-[0_12px_40px_rgba(52,72,60,0.06)]">
				<div>
					<div className="mx-auto grid size-14 place-items-center rounded-full bg-lavender text-forest-green">
						<Sparkles size={24} strokeWidth={1.6} />
					</div>
					<h2 className="mt-5 font-serif text-2xl font-semibold">
						A moment to reflect
					</h2>
					<p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-text">
						The BLOOM companion experience is coming soon. For now, take a
						breath and begin wherever you are.
					</p>
				</div>
			</div>
		</>
	);
}
