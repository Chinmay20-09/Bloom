interface ProgressCardProps {
	title: string;
	value: number;
	label: string;
}
export function ProgressCard({ title, value, label }: ProgressCardProps) {
	return (
		<article className="rounded-[1.5rem] bg-lavender/70 p-5">
			<div className="flex items-center justify-between">
				<h3 className="font-serif text-lg font-semibold">{title}</h3>
				<span className="text-sm font-bold text-forest-green">{value}%</span>
			</div>
			<div className="mt-4 h-2 overflow-hidden rounded-full bg-white/70">
				<div
					className="h-full rounded-full bg-forest-green"
					style={{ width: `${value}%` }}
				/>
			</div>
			<p className="mt-2 text-xs text-muted-text">{label}</p>
		</article>
	);
}
