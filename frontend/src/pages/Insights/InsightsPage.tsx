import { PageHeader } from "../../components/common/PageHeader";
export function InsightsPage() {
	return (
		<>
			<PageHeader
				eyebrow="Understand"
				title="Insights"
				description="Discover the gentle patterns across your wellbeing journey."
			/>
			<div className="rounded-[2rem] bg-white p-8 shadow-[0_10px_35px_rgba(52,72,60,0.06)]">
				<p className="text-dark-text/50">Your insights will live here.</p>
			</div>
		</>
	);
}
