import { NavLink } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { APP_ROUTES } from "../../config/routes";
import { mockUserProfile } from "../../data/mockData";
import { getUserProfile } from "../../services/dataService";
import type { UserProfile } from "../../types";

export function Sidebar() {
	const [profile, setProfile] = useState<UserProfile>(mockUserProfile);

	useEffect(() => {
		let active = true;
		getUserProfile()
			.then((savedProfile) => {
				if (active) setProfile(savedProfile);
			})
			.catch(() => undefined);
		return () => {
			active = false;
		};
	}, []);

	return (
		<aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-forest-green/[0.07] bg-white/80 px-5 py-6 backdrop-blur-xl lg:flex">
			<NavLink
				to="/"
				className="mb-8 flex items-center gap-3 px-3"
				aria-label="BLOOM home"
			>
				<span className="relative grid size-11 place-items-center overflow-hidden rounded-full bg-forest-green">
					<span className="absolute h-6 w-3.5 rounded-[100%_20%_100%_20%] rotate-45 bg-warm-ivory" />
					<span className="absolute bottom-2 right-2 size-1.5 rounded-full bg-soft-sage" />
				</span>
				<div>
					<span className="block font-serif text-xl font-semibold tracking-wide text-dark-text">
						BLOOM
					</span>
					<span className="mt-0.5 block text-[10px] text-muted-text">
						A little space to grow
					</span>
				</div>
			</NavLink>

			<nav className="flex flex-col gap-1" aria-label="Primary navigation">
				{APP_ROUTES.map(({ path, label, icon: Icon, end }) => (
					<NavLink
						key={path}
						to={path}
						end={end}
						className={({ isActive }) =>
							`relative flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-medium transition-all ${isActive ? "bg-forest-green text-white shadow-[0_8px_24px_rgba(52,72,60,0.14)]" : "text-dark-text/60 hover:bg-soft-sage/15 hover:text-dark-text"}`
						}
					>
						{({ isActive }) => (
							<>
								<Icon
									size={19}
									strokeWidth={isActive ? 2 : 1.7}
									aria-hidden="true"
								/>
								<span>{label}</span>
								{isActive && (
									<span className="absolute right-3 size-1.5 rounded-full bg-peach" />
								)}
							</>
						)}
					</NavLink>
				))}
			</nav>

			<NavLink
				to="/bloom"
				className={({ isActive }) =>
					`mt-5 flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-sm font-semibold transition-all ${isActive ? "border-forest-green bg-lavender text-forest-green" : "border-forest-green/[0.08] bg-lavender/55 text-forest-green hover:bg-lavender"}`
				}
			>
				<span className="grid size-8 place-items-center rounded-full bg-white/75">
					<Sparkles size={16} strokeWidth={1.7} />
				</span>
				<span>
					<span className="block">BLOOM AI</span>
					<span className="block text-[10px] font-normal text-muted-text">
						A moment to reflect
					</span>
				</span>
			</NavLink>

			<div className="mt-auto border-t border-forest-green/[0.07] pt-4">
				<NavLink
					to="/profile"
					className="flex items-center gap-3 rounded-2xl px-2 py-2 transition-colors hover:bg-warm-ivory"
				>
					<span className="grid size-10 place-items-center rounded-full bg-peach font-serif text-sm font-bold text-forest-green">
						{profile.initials}
					</span>
					<span className="min-w-0 flex-1">
						<span className="block truncate text-sm font-semibold text-dark-text">
							{profile.name}
						</span>
						<span className="block truncate text-xs text-muted-text">
							{profile.accountLabel}
						</span>
					</span>
					<span className="text-muted-text">•••</span>
				</NavLink>
			</div>
		</aside>
	);
}
