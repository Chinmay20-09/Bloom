import { ArrowUpRight } from "lucide-react";

export interface JournalCardProps {
	title: string;
	date: string;
	preview: string;
	category: string;
}

export function JournalCard({
	title,
	date,
	preview,
	category,
}: JournalCardProps) {
	return (
		<article className="group rounded-[1.5rem] border border-forest-green/[0.06] bg-white p-5 shadow-[0_10px_35px_rgba(52,72,60,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(52,72,60,0.09)]">
			<div className="flex items-start justify-between gap-3">
				<span className="rounded-full bg-lavender px-3 py-1 text-[11px] font-semibold text-forest-green">
					{category}
				</span>
				<ArrowUpRight
					size={17}
					className="text-muted-text transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
				/>
			</div>
			<h3 className="mt-4 font-serif text-lg font-semibold text-dark-text">
				{title}
			</h3>
			<p className="mt-1 text-xs text-muted-text">{date}</p>
			<p className="mt-3 line-clamp-2 text-sm leading-6 text-dark-text/60">
				{preview}
			</p>
		</article>
	);
}
