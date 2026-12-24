import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
	Activity,
	BarChart3,
	BookHeart,
	HeartPulse,
	House,
	Smile,
	Sprout,
	UserRound,
} from "lucide-react";
import { HomePage } from "../pages/Home/HomePage";
import { JournalPage } from "../pages/Journal/JournalPage";
import { MoodPage } from "../pages/Mood/MoodPage";
import { HabitsPage } from "../pages/Habits/HabitsPage";
import { WellnessPage } from "../pages/Wellness/WellnessPage";
import { InsightsPage } from "../pages/Insights/InsightsPage";
import { MyGrowthPage } from "../pages/MyGrowth/MyGrowthPage";
import { ProfilePage } from "../pages/Profile/ProfilePage";

export interface AppRoute {
	path: string;
	label: string;
	element: ReactNode;
	icon: LucideIcon;
	end?: boolean;
	/** Label and icon used in the mobile bottom bar. Routes without a mobileLabel are sidebar-only. */
	mobileLabel?: string;
	mobileIcon?: LucideIcon;
}

export const APP_ROUTES: AppRoute[] = [
	{
		path: "/",
		label: "Home",
		element: <HomePage />,
		icon: House,
		end: true,
		mobileLabel: "Home",
	},
	{
		path: "/journal",
		label: "Journal",
		element: <JournalPage />,
		icon: BookHeart,
		mobileLabel: "Journal",
	},
	{
		path: "/mood",
		label: "Mood Tracker",
		element: <MoodPage />,
		icon: Smile,
		mobileLabel: "Mood",
	},
	{
		path: "/habits",
		label: "Habits",
		element: <HabitsPage />,
		icon: HeartPulse,
		mobileLabel: "Habits",
		mobileIcon: Activity,
	},
	{
		path: "/wellness",
		label: "Wellness",
		element: <WellnessPage />,
		icon: Activity,
	},
	{
		path: "/insights",
		label: "Insights",
		element: <InsightsPage />,
		icon: BarChart3,
	},
	{
		path: "/growth",
		label: "My Growth",
		element: <MyGrowthPage />,
		icon: Sprout,
		mobileLabel: "Growth",
	},
	{
		path: "/profile",
		label: "Profile",
		element: <ProfilePage />,
		icon: UserRound,
		mobileLabel: "Profile",
	},
];
