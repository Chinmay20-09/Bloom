import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
	Activity,
	ArrowRight,
	Droplets,
	Moon,
	Monitor,
	Sparkles,
} from "lucide-react";
import { PrimaryButton } from "../../components/common/Buttons";
import { HabitCard } from "../../components/common/HabitCard";
import { JournalCard } from "../../components/common/JournalCard";
import { SectionHeader } from "../../components/common/SectionHeader";
import { StatCard } from "../../components/common/StatCard";
import { MoodSelector } from "../../components/mood/MoodSelector";
import { PlantGrowthCard } from "../../components/plant/PlantGrowthCard";
import { resolveMoodSelection } from "../../config/moodConfig";
import { useMoodSelection } from "../../hooks/useMoodSelection";
import {
	createMoodEntry,
	getDashboardData,
	updateHabitCompletion,
} from "../../services/dataService";
import type { DashboardData } from "../../types";

export function HomePage() {
	const navigate = useNavigate();
	const [dashboard, setDashboard] = useState<DashboardData | null>(null);
	const [growthError, setGrowthError] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [isSaving, setIsSaving] = useState(false);
	const moodSelection = useMoodSelection();
	const { setSelection } = moodSelection;
	const selectedMood = resolveMoodSelection(
		moodSelection.primaryEmotionId,
		moodSelection.secondaryFeelingId,
	);

	const loadDashboard = async () => {
		try {
			const data = await getDashboardData();
			setDashboard(data);
			if (
				data.todayMood &&
				data.todayMood.primaryEmotionId !== null &&
				data.todayMood.secondaryFeelingId !== null
			) {
				setSelection(
					data.todayMood.primaryEmotionId,
					data.todayMood.secondaryFeelingId,
				);
			}
		} catch (error) {
			setGrowthError(
				error instanceof Error
					? error.message
					: "Unable to load your dashboard.",
			);
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		let active = true;
		getDashboardData()
			.then((data) => {
				if (!active) return;
				setDashboard(data);
				if (
					data.todayMood &&
					data.todayMood.primaryEmotionId !== null &&
					data.todayMood.secondaryFeelingId !== null
				) {
					setSelection(
						data.todayMood.primaryEmotionId,
						data.todayMood.secondaryFeelingId,
					);
				}
			})
			.catch((error) => {
				if (active)
					setGrowthError(
						error instanceof Error
							? error.message
							: "Unable to load your dashboard.",
					);
			})
			.finally(() => {
				if (active) setIsLoading(false);
			});
		return () => {
			active = false;
		};
	}, [setSelection]);

	const toggleHabit = async (id: number) => {
		if (!dashboard) return;
		const habit = dashboard.habits.find((item) => item.id === id);
		if (!habit || habit.completed || isSaving) return;
		setIsSaving(true);
		try {
			await updateHabitCompletion(id, true);
			await loadDashboard();
			setGrowthError(null);
		} catch (error) {
			setGrowthError(
				error instanceof Error
					? error.message
					: "Unable to save this habit right now.",
			);
		} finally {
			setIsSaving(false);
		}
	};

	const checkIn = async () => {
		const { primaryEmotionId, secondaryFeelingId } = moodSelection;
		if (
			!dashboard ||
			!primaryEmotionId ||
			!secondaryFeelingId ||
			!moodSelection.selection ||
			dashboard.todayMood ||
			isSaving
		)
			return;

		setIsSaving(true);
		try {
			const result = await createMoodEntry({
				primaryEmotionId,
				secondaryFeelingId,
			});
			await loadDashboard();
			setGrowthError(
				result.growthError
					? `Check-in saved, but growth could not be updated: ${result.growthError}`
					: null,
			);
		} catch (error) {
			setGrowthError(
				error instanceof Error
					? error.message
					: "Unable to save your mood check-in right now.",
			);
		} finally {
			setIsSaving(false);
		}
	};

	if (!dashboard) {
		return (
			<div
				className="rounded-2xl bg-white p-6 text-sm text-muted-text"
				role={growthError ? "alert" : "status"}
			>
				{isLoading
					? "Loading your dashboard…"
					: (growthError ?? "Your dashboard could not be loaded.")}
				{!isLoading && (
					<button
						type="button"
						onClick={() => void loadDashboard()}
						className="ml-3 font-semibold text-forest-green underline"
					>
						Try again
					</button>
				)}
			</div>
		);
	}

	const checkedIn = Boolean(dashboard.todayMood);

	return (
		<motion.div
			initial={{ opacity: 0, y: 8 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.45 }}
		>
			<header className="mb-8 flex items-start justify-between gap-4">
				<div>
					<p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-forest-green/55">
						{dashboard.dateLabel}
					</p>
					<h1 className="font-serif text-[2rem] font-semibold tracking-tight text-dark-text sm:text-[2.6rem]">
						{dashboard.greeting}, {dashboard.user.name.split(" ")[0]}
					</h1>
					<p className="mt-2 text-sm text-muted-text sm:text-base">
						A little space to grow into yourself.
					</p>
				</div>
				<span className="hidden size-12 place-items-center rounded-full bg-peach font-serif text-sm font-bold text-forest-green sm:grid">
					{dashboard.user.initials}
				</span>
			</header>

			<div className="mb-8">
				<PlantGrowthCard
					stage={dashboard.growth.stage}
					points={dashboard.growth.state.totalPoints}
					progress={dashboard.growth.progress.percentage}
					remaining={dashboard.growth.progress.remaining}
				/>
			</div>
			{growthError && (
				<p role="alert" className="-mt-4 mb-6 text-sm text-forest-green">
					{growthError}
				</p>
			)}

			<section className="mb-8 rounded-[2rem] border border-forest-green/[0.06] bg-white p-5 shadow-[0_14px_45px_rgba(52,72,60,0.055)] sm:p-7">
				<div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
					<div>
						<p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-green">
							Daily check-in
						</p>
						<h2 className="mt-2 font-serif text-xl font-semibold text-dark-text sm:text-2xl">
							How are you feeling today?
						</h2>
					</div>
					{selectedMood && (
						<span className="w-fit rounded-full bg-mint px-3 py-1.5 text-xs font-semibold text-forest-green">
							{selectedMood.primary.emoji} {selectedMood.primary.name} ·{" "}
							{selectedMood.secondary.label}
							{checkedIn ? " · checked in" : " · selected"}
						</span>
					)}
				</div>
				<div className="mt-5">
					<MoodSelector
						primaryEmotionId={moodSelection.primaryEmotionId}
						secondaryFeelingId={moodSelection.secondaryFeelingId}
						onSelectPrimary={moodSelection.selectPrimary}
						onSelectSecondary={moodSelection.selectSecondary}
						disabled={checkedIn || isSaving}
						idPrefix="home-mood"
					/>
				</div>
				<div className="mt-5 flex justify-end">
					<PrimaryButton
						type="button"
						disabled={!moodSelection.isComplete || checkedIn || isSaving}
						onClick={() => void checkIn()}
					>
						{isSaving ? "Saving…" : checkedIn ? "Checked in" : "Check in"}{" "}
						<ArrowRight size={16} />
					</PrimaryButton>
				</div>
			</section>

			<section className="mb-8">
				<SectionHeader
					title="Your wellness today"
					description="A gentle snapshot of care you’ve recorded."
					action={
						<button
							type="button"
							onClick={() => navigate("/wellness")}
							className="text-xs font-semibold text-forest-green hover:underline"
						>
							Log care
						</button>
					}
				/>
				<div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
					<StatCard
						icon={Droplets}
						label="Water intake"
						value={dashboard.wellness.water.value}
						detail={dashboard.wellness.water.detail}
						progress={dashboard.wellness.water.progress}
						tone="mint"
						sample={dashboard.wellness.water.sample}
					/>
					<StatCard
						icon={Moon}
						label="Sleep"
						value={dashboard.wellness.sleep.value}
						detail={dashboard.wellness.sleep.detail}
						progress={dashboard.wellness.sleep.progress}
						tone="lavender"
						sample={dashboard.wellness.sleep.sample}
					/>
					<StatCard
						icon={Activity}
						label="Activity"
						value={dashboard.wellness.movement.value}
						detail={dashboard.wellness.movement.detail}
						progress={dashboard.wellness.movement.progress}
						tone="peach"
						sample={dashboard.wellness.movement.sample}
					/>
					<StatCard
						icon={Monitor}
						label="Screen time"
						value={dashboard.wellness.screenTime.value}
						detail={dashboard.wellness.screenTime.detail}
						progress={dashboard.wellness.screenTime.progress}
						tone="sage"
						sample={dashboard.wellness.screenTime.sample}
					/>
				</div>
			</section>

			<div className="grid gap-8 xl:grid-cols-[1.25fr_0.75fr]">
				<section>
					<SectionHeader
						title="Today's habits"
						description={`${dashboard.habits.filter((habit) => habit.completed).length} of ${dashboard.habits.length} completed`}
						action={
							<button
								type="button"
								onClick={() => navigate("/habits")}
								className="text-xs font-semibold text-forest-green hover:underline"
							>
								View all
							</button>
						}
					/>
					<div className="grid gap-2 sm:grid-cols-2">
						{dashboard.habits.length ? (
							dashboard.habits.map((habit) => (
								<HabitCard
									key={habit.id}
									title={habit.title}
									completed={habit.completed}
									onToggle={() => void toggleHabit(habit.id)}
								/>
							))
						) : (
							<p className="rounded-2xl border border-dashed border-leaf-green/20 bg-white px-5 py-7 text-center text-sm text-muted-text">
								Add a habit to get started.
							</p>
						)}
					</div>
				</section>

				<aside>
					<SectionHeader title="Daily reflection" />
					<div className="relative overflow-hidden rounded-[1.75rem] bg-lavender px-6 py-7">
						<span className="absolute right-4 top-3 font-serif text-7xl leading-none text-white/55">
							“
						</span>
						<Sparkles size={17} className="text-forest-green/70" />
						<blockquote className="mt-5 max-w-sm font-serif text-lg leading-8 text-dark-text">
							“{dashboard.dailyReflection}”
						</blockquote>
					</div>
				</aside>
			</div>

			<section className="mt-8">
				<SectionHeader
					title="Your recent thoughts"
					action={
						<button
							type="button"
							onClick={() => navigate("/journal")}
							className="flex items-center gap-1 text-xs font-semibold text-forest-green hover:underline"
						>
							View journal <ArrowRight size={14} />
						</button>
					}
				/>
				{dashboard.recentJournalEntries.length > 0 ? (
					<div className="grid gap-3 md:grid-cols-2">
						{dashboard.recentJournalEntries.map((entry) => (
							<button
								key={entry.id}
								type="button"
								onClick={() => navigate("/journal")}
								className="text-left"
							>
								<JournalCard
									title={entry.title}
									date={new Intl.DateTimeFormat(undefined, {
										dateStyle: "medium",
									}).format(new Date(entry.createdAt))}
									preview={entry.content}
									category="Reflection"
								/>
							</button>
						))}
					</div>
				) : (
					<p className="rounded-2xl border border-dashed border-leaf-green/20 bg-white px-5 py-7 text-center text-sm text-muted-text">
						Your journal is ready whenever you are.
					</p>
				)}
			</section>

			<section className="mt-8 overflow-hidden rounded-[2rem] bg-forest-green px-6 py-7 text-white sm:flex sm:items-center sm:justify-between sm:px-8">
				<div className="max-w-xl">
					<div className="mb-3 flex items-center gap-2 text-peach">
						<Sparkles size={16} />
						<span className="text-[10px] font-bold uppercase tracking-[0.18em]">
							BLOOM companion
						</span>
					</div>
					<h2 className="font-serif text-xl font-semibold sm:text-2xl">
						Need a moment to reflect?
					</h2>
					<p className="mt-2 text-sm leading-6 text-white/65">
						Your thoughts deserve a little space. Start a conversation with
						BLOOM.
					</p>
				</div>
				<button
					type="button"
					onClick={() => navigate("/bloom")}
					className="mt-5 min-h-11 w-full rounded-full bg-peach px-5 text-sm font-bold text-forest-green transition-transform hover:-translate-y-0.5 sm:mt-0 sm:w-auto"
				>
					Talk to BLOOM
				</button>
			</section>
		</motion.div>
	);
}
