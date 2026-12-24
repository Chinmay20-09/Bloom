import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	children: ReactNode;
}

const base =
	"inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

export function PrimaryButton({
	children,
	className = "",
	...props
}: ButtonProps) {
	return (
		<button
			className={`${base} bg-forest-green text-white shadow-[0_8px_20px_rgba(52,72,60,0.16)] hover:-translate-y-0.5 hover:bg-forest-green/92 ${className}`}
			{...props}
		>
			{children}
		</button>
	);
}

export function SecondaryButton({
	children,
	className = "",
	...props
}: ButtonProps) {
	return (
		<button
			className={`${base} border border-forest-green/12 bg-white text-forest-green shadow-sm hover:bg-soft-sage/15 ${className}`}
			{...props}
		>
			{children}
		</button>
	);
}
