import type { ReactNode } from "react";

interface SectionHeaderProps {
	title: string;
	description?: string;
	action?: ReactNode;
}

export function SectionHeader({
	title,
	description,
	action,
}: SectionHeaderProps) {
	return (
		<div className="mb-4 flex items-end justify-between gap-4">
			<div>
				<h2 className="font-serif text-xl font-semibold text-dark-text sm:text-2xl">
					{title}
				</h2>
				{description && (
					<p className="mt-1 text-sm text-muted-text">{description}</p>
				)}
			</div>
			{action}
		</div>
	);
}
