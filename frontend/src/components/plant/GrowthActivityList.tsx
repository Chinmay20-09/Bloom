import {
	Activity,
	Droplets,
	HeartPulse,
	Moon,
	NotebookPen,
	Smile,
} from "lucide-react";
import type { GrowthActivity } from "../../types/plant";

const icons = {
	mood: Smile,
	journal: NotebookPen,
	habit: HeartPulse,
	water: Droplets,
	sleep: Moon,
	activity: Activity,
};

export function GrowthActivityList({
	activities,
}: {
	activities: GrowthActivity[];
}) {
	if (!activities.length)
		return (
			<div className="rounded-2xl border border-dashed border-leaf-green/20 bg-pale-mint/35 px-5 py-8 text-center">
				<p className="font-serif text-lg font-semibold">
					Your growth story starts gently
				</p>
				<p className="mt-1 text-sm text-muted-text">
					Complete an activity to help your plant begin.
				</p>
			</div>
		);
	return (
		<div className="space-y-2">
			{activities.slice(0, 8).map((activity) => {
				const Icon = icons[activity.type];
				return (
					<article
						key={activity.id}
						className="flex items-center gap-3 rounded-2xl border border-leaf-green/[0.07] bg-white px-4 py-3"
					>
						<span className="grid size-9 place-items-center rounded-full bg-pale-mint text-leaf-green">
							<Icon size={17} />
						</span>
						<div className="min-w-0 flex-1">
							<p className="truncate text-sm font-semibold text-dark-text">
								{activity.label}
							</p>
							<p className="text-xs text-muted-text">{activity.date}</p>
						</div>
						<span className="text-sm font-bold text-leaf-green">
							{activity.points > 0 ? `+${activity.points}` : "Recorded"}
						</span>
					</article>
				);
			})}
		</div>
	);
}
