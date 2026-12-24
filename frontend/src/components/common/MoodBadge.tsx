interface MoodBadgeProps {
	mood: string;
	selected?: boolean;
}

export function MoodBadge({ mood, selected = false }: MoodBadgeProps) {
	return (
		<span
			className={`rounded-full px-3 py-1.5 text-xs font-semibold ${selected ? "bg-forest-green text-white" : "bg-warm-ivory text-muted-text"}`}
		>
			{mood}
		</span>
	);
}
