export function LeafDecoration({ className = "" }: { className?: string }) {
	return (
		<svg aria-hidden="true" viewBox="0 0 80 80" className={className}>
			<path
				d="M43 72C42 48 48 25 68 8c4 26-5 47-25 64Z"
				fill="currentColor"
				opacity=".16"
			/>
			<path
				d="M43 72C35 51 21 36 5 30c8 22 20 36 38 42Z"
				fill="currentColor"
				opacity=".10"
			/>
		</svg>
	);
}
