import type { LucideIcon } from "lucide-react";

interface StatCardProps {
	icon: LucideIcon;
	label: string;
	value: string;
	detail: string;
	progress: number;
	tone?: "sage" | "lavender" | "peach" | "mint";
	sample?: boolean;
}

const tones = {
	sage: "bg-soft-sage/18 text-forest-green",
	lavender: "bg-lavender text-forest-green",
	peach: "bg-peach/80 text-forest-green",
	mint: "bg-mint text-forest-green",
};

export function StatCard({
	icon: Icon,
	label,
	value,
	detail,
	progress,
	tone = "sage",
	sample = true,
}: StatCardProps) {
	return (
		<article className="rounded-[1.5rem] border border-forest-green/[0.06] bg-white p-5 shadow-[0_10px_35px_rgba(52,72,60,0.055)]">
			<div className="flex items-start justify-between gap-3">
				<div
					className={`grid size-10 place-items-center rounded-full ${tones[tone]}`}
				>
					<Icon size={18} strokeWidth={1.8} aria-hidden="true" />
				</div>
				<span className="rounded-full bg-warm-ivory px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-text">
					{sample ? "Sample" : "Today"}
				</span>
			</div>
			<p className="mt-5 text-sm font-medium text-muted-text">{label}</p>
			<p className="mt-1 font-serif text-2xl font-semibold text-dark-text">
				{value}
			</p>
			<div
				className="mt-4 h-1.5 overflow-hidden rounded-full bg-warm-ivory"
				role="progressbar"
				aria-label={`${label}: ${progress}%`}
				aria-valuenow={progress}
				aria-valuemin={0}
				aria-valuemax={100}
			>
				<div
					className="h-full rounded-full bg-soft-sage"
					style={{ width: `${progress}%` }}
				/>
			</div>
			<p className="mt-2 text-xs text-muted-text">{detail}</p>
		</article>
	);
}
