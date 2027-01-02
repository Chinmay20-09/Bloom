import { Bell, ChevronDown, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { mockUserProfile } from "../../data/mockData";
import { getUserProfile } from "../../services/dataService";
import type { UserProfile } from "../../types";

export function Header() {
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
		<header className="mb-7 flex items-center justify-between lg:mb-5 lg:justify-end">
			<NavLink
				to="/"
				className="flex items-center gap-2.5 lg:hidden"
				aria-label="BLOOM home"
			>
				<span className="relative grid size-9 place-items-center overflow-hidden rounded-full bg-forest-green text-white">
					<span className="absolute h-5 w-3 rounded-[100%_20%_100%_20%] rotate-45 bg-warm-ivory" />
				</span>
				<span className="font-serif text-lg font-semibold tracking-wide text-dark-text">
					BLOOM
				</span>
			</NavLink>
			<div className="flex items-center gap-2">
				<NavLink
					to="/bloom"
					className="grid size-10 place-items-center rounded-full border border-forest-green/8 bg-lavender/70 text-forest-green shadow-sm transition-colors hover:bg-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green/30 lg:hidden"
					aria-label="Open BLOOM companion"
				>
					<Sparkles size={17} strokeWidth={1.7} />
				</NavLink>
				<button
					type="button"
					className="grid size-10 place-items-center rounded-full border border-forest-green/8 bg-white text-dark-text/65 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green/30"
					aria-label="Notifications"
				>
					<Bell size={18} strokeWidth={1.7} />
				</button>
				<NavLink
					to="/profile"
					className="flex items-center gap-1 rounded-full border border-forest-green/8 bg-white p-1 pr-2 shadow-sm"
					aria-label="Open profile"
				>
					<span className="grid size-8 place-items-center rounded-full bg-peach text-xs font-bold text-forest-green">
						{profile.initials}
					</span>
					<ChevronDown size={14} className="text-muted-text" />
				</NavLink>
			</div>
		</header>
	);
}
