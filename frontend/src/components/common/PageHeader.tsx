interface PageHeaderProps {
	title: string;
	eyebrow?: string;
	description?: string;
}

export function PageHeader({ title, eyebrow, description }: PageHeaderProps) {
	return (
		<header className="mb-7 sm:mb-8">
			{eyebrow && (
				<p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-forest-green/55">
					{eyebrow}
				</p>
			)}
			<h1 className="font-serif text-[2rem] font-semibold leading-tight tracking-tight text-dark-text sm:text-[2.5rem]">
				{title}
			</h1>
			{description && (
				<p className="mt-3 max-w-2xl text-sm leading-6 text-dark-text/60 sm:text-base">
					{description}
				</p>
			)}
		</header>
	);
}
