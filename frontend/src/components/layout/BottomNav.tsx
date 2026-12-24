import { NavLink } from "react-router-dom";
import { APP_ROUTES } from "../../config/routes";

const navigation = APP_ROUTES.filter((route) => route.mobileLabel);

export function BottomNav() {
	return (
		<nav
			className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-green/[0.07] bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
			aria-label="Mobile navigation"
		>
			<div className="mx-auto grid max-w-lg grid-cols-6">
				{navigation.map(({ path, mobileLabel, icon, mobileIcon, end }) => {
					const Icon = mobileIcon ?? icon;
					return (
						<NavLink
							key={path}
							to={path}
							end={end}
							className={({ isActive }) =>
								`relative flex min-w-0 flex-col items-center gap-1 px-1 py-3 text-[10px] font-medium transition-colors ${isActive ? "text-forest-green" : "text-dark-text/45"}`
							}
						>
							{({ isActive }) => (
								<>
									{isActive && (
										<span className="absolute top-1 size-1 rounded-full bg-soft-sage" />
									)}
									<Icon
										size={20}
										strokeWidth={isActive ? 2 : 1.7}
										aria-hidden="true"
									/>
									<span className="truncate">{mobileLabel}</span>
								</>
							)}
						</NavLink>
					);
				})}
			</div>
		</nav>
	);
}
