import type { LucideIcon } from "lucide-react";

export function EmptyState({
	icon: Icon,
	title,
	description,
}: {
	icon: LucideIcon;
	title: string;
	description: string;
}) {
	return (
		<div className="rounded-[1.5rem] border border-dashed border-forest-green/15 bg-white/60 px-6 py-10 text-center">
			<div className="mx-auto grid size-12 place-items-center rounded-full bg-soft-sage/20 text-forest-green">
				<Icon size={22} strokeWidth={1.7} />
			</div>
			<h3 className="mt-4 font-serif text-lg font-semibold">{title}</h3>
			<p className="mt-2 text-sm text-muted-text">{description}</p>
		</div>
	);
}
