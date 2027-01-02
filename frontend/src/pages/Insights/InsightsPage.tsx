import {
	Activity,
	CalendarDays,
	CheckCircle,
	Droplets,
	Heart,
	Moon,
	Smile,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { PageHeader } from "../../components/common/PageHeader";
import {
	getInsightsDetails,
	type InsightsDetails,
} from "../../services/dataService";

const WELLNESS_LABELS: Record<string, string> = {
	water: "Water",
	sleep: "Sleep",
	movement: "Movement",
	excercise: "Exercise",
	phone_use: "Screen time",
};

function formatDate(value: string): string {
	const parsed = new Date(`${value}T00:00:00`);
	if (Number.isNaN(parsed.getTime())) return value;
	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
	}).format(parsed);
}

function MoodMix({ distribution }: { distribution: [string, number][] }) {
	if (!distribution.length) return null;
	const max = Math.max(...distribution.map(([, count]) => count));
	return (
		<div className="mt-6">
			<h3 className="text-sm font-semibold text-dark-text">Mood mix</h3>
			<ul className="mt-3 grid gap-2">
				{distribution.map(([mood, count]) => (
					<li key={mood} className="flex items-center gap-3 text-sm">
						<span className="w-28 shrink-0 truncate capitalize text-muted-text">
							{mood}
						</span>
						<div className="h-2 flex-1 overflow-hidden rounded-full bg-warm-ivory">
							<div
								className="h-full rounded-full bg-lavender"
								style={{ width: `${(count / max) * 100}%` }}
							/>
						</div>
						<span className="w-8 shrink-0 text-right font-semibold text-dark-text">
							{count}
						</span>
					</li>
				))}
			</ul>
		</div>
	);
}

interface SummaryCardProps {
	icon: typeof Smile;
	label: string;
	value: string;
	detail: string;
	tone: string;
}

function SummaryCard({ icon: Icon, label, value, detail, tone }: SummaryCardProps) {
	return (
		<article className="rounded-[1.5rem] border border-forest-green/[0.06] bg-white p-5 shadow-[0_10px_35px_rgba(52,72,60,0.055)]">
			<div className={`grid size-10 place-items-center rounded-full ${tone}`}>
				<Icon size={18} strokeWidth={1.8} aria-hidden="true" />
			</div>
			<p className="mt-4 text-sm font-medium text-muted-text">{label}</p>
			<p className="mt-1 font-serif text-2xl font-semibold text-dark-text">
				{value}
			</p>
			<p className="mt-2 text-xs text-muted-text">{detail}</p>
		</article>
	);
}

export function InsightsPage() {
	const [startDate, setStartDate] = useState("");
	const [endDate, setEndDate] = useState("");
	const [appliedRange, setAppliedRange] = useState({
		startDate: "",
		endDate: "",
	});
	const [details, setDetails] = useState<InsightsDetails | null>(null);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;
		getInsightsDetails(appliedRange)
			.then((data) => {
				if (active) setDetails(data);
			})
			.catch((loadError) => {
				if (active)
					setError(
						loadError instanceof Error
							? loadError.message
							: "Unable to load your insights.",
					);
			});
		return () => {
			active = false;
		};
	}, [appliedRange]);

	const applyRange = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setError(null);
		setAppliedRange({ startDate, endDate });
	};

	const resetRange = () => {
		setStartDate("");
		setEndDate("");
		setError(null);
		setAppliedRange({ startDate: "", endDate: "" });
	};

	const hasRange = Boolean(appliedRange.startDate || appliedRange.endDate);

	if (!details) {
		return (
			<>
				<PageHeader
					eyebrow="Understand"
					title="Insights"
					description="Discover the gentle patterns across your wellbeing journey."
				/>
				<p
					role={error ? "alert" : "status"}
					className="rounded-2xl bg-white px-5 py-8 text-center text-sm text-muted-text"
				>
					{error ?? "Loading your insights…"}
				</p>
			</>
		);
	}

	const { moods, habits, wellness } = details;
	const distribution = Object.entries(moods.distribution).sort(
		(a, b) => b[1] - a[1],
	);

	return (
		<>
			<PageHeader
				eyebrow="Understand"
				title="Insights"
				description="Discover the gentle patterns across your wellbeing journey."
			/>

			<form
				onSubmit={applyRange}
				className="mb-6 flex flex-wrap items-end gap-3 rounded-[1.75rem] border border-leaf-green/10 bg-white p-5 shadow-[0_10px_35px_rgba(52,72,60,0.055)]"
			>
				<span className="mr-1 grid size-10 place-items-center rounded-full bg-lavender text-forest-green">
					<CalendarDays size={18} strokeWidth={1.8} aria-hidden="true" />
				</span>
				<label className="text-sm font-medium text-dark-text">
					From
					<input
						type="date"
						value={startDate}
						max={endDate || undefined}
						onChange={(event) => setStartDate(event.target.value)}
						className="mt-1 block min-h-11 rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
					/>
				</label>
				<label className="text-sm font-medium text-dark-text">
					To
					<input
						type="date"
						value={endDate}
						min={startDate || undefined}
						onChange={(event) => setEndDate(event.target.value)}
						className="mt-1 block min-h-11 rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
					/>
				</label>
				<button
					type="submit"
					className="min-h-11 rounded-full bg-forest-green px-5 text-sm font-semibold text-white transition-colors hover:bg-leaf-green"
				>
					Show insights
				</button>
				{hasRange && (
					<button
						type="button"
						onClick={resetRange}
						className="min-h-11 px-3 text-sm font-semibold text-leaf-green hover:underline"
					>
						Show all time
					</button>
				)}
			</form>

			{error && (
				<p
					role="alert"
					className="mb-6 rounded-2xl bg-soft-peach/60 px-4 py-3 text-sm text-forest-green"
				>
					{error}
				</p>
			)}

			<section className="grid gap-4 sm:grid-cols-3">
				<SummaryCard
					icon={Smile}
					label="Mood check-ins"
					value={String(moods.total_entries)}
					detail={
						moods.average_score !== null
							? `Average score ${moods.average_score} / 5`
							: "No scored moods in this range"
					}
					tone="bg-soft-sage/18 text-forest-green"
				/>
				<SummaryCard
					icon={CheckCircle}
					label="Habit completion"
					value={`${habits.completion_rate}%`}
					detail={`${habits.total_completed} of ${habits.total_scheduled} scheduled days`}
					tone="bg-pale-mint text-forest-green"
				/>
				<SummaryCard
					icon={Heart}
					label="Wellness logs"
					value={String(wellness.total_logs)}
					detail="Water, sleep, movement and screen time"
					tone="bg-soft-peach/70 text-forest-green"
				/>
			</section>

			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<section className="rounded-[2rem] border border-leaf-green/10 bg-white p-5 shadow-[0_10px_35px_rgba(52,72,60,0.055)] sm:p-7">
					<h2 className="font-serif text-xl font-semibold text-dark-text">
						Mood over time
					</h2>
					{moods.trend.length === 0 ? (
						<p className="mt-3 text-sm text-muted-text">
							No mood check-ins in this range yet.
						</p>
					) : (
						<ul className="mt-4 grid gap-2">
							{moods.trend.map((point) => (
								<li
									key={point.date}
									className="flex items-center gap-3 rounded-2xl bg-warm-ivory/50 px-4 py-3"
								>
									<span className="w-16 shrink-0 text-xs text-muted-text">
										{formatDate(point.date)}
									</span>
									<div className="h-2 flex-1 overflow-hidden rounded-full bg-white">
										<div
											className="h-full rounded-full bg-soft-sage"
											style={{
												width: `${(point.average_score / 5) * 100}%`,
											}}
										/>
									</div>
									<span className="w-16 shrink-0 text-right text-sm font-semibold text-dark-text">
										{point.average_score} / 5
									</span>
								</li>
							))}
						</ul>
					)}

					<MoodMix distribution={distribution} />
				</section>

				<section className="rounded-[2rem] border border-leaf-green/10 bg-white p-5 shadow-[0_10px_35px_rgba(52,72,60,0.055)] sm:p-7">
					<h2 className="font-serif text-xl font-semibold text-dark-text">
						Habit care
					</h2>
					{habits.habits.length === 0 ? (
						<p className="mt-3 text-sm text-muted-text">
							Add a habit to see your consistency here.
						</p>
					) : (
						<ul className="mt-4 grid gap-3">
							{habits.habits.map((habit) => (
								<li key={habit.habit_id}>
									<div className="flex items-center justify-between gap-3 text-sm">
										<span className="font-semibold text-dark-text">
											{habit.title}
										</span>
										<span className="text-muted-text">
											{habit.completed_days} / {habit.scheduled_days} ·{" "}
											<span className="font-semibold text-forest-green">
												{habit.completion_rate}%
											</span>
										</span>
									</div>
									<div
										className="mt-2 h-2 overflow-hidden rounded-full bg-warm-ivory"
										role="progressbar"
										aria-label={`${habit.title}: ${habit.completion_rate}%`}
										aria-valuenow={habit.completion_rate}
										aria-valuemin={0}
										aria-valuemax={100}
									>
										<div
											className="h-full rounded-full bg-soft-sage"
											style={{ width: `${habit.completion_rate}%` }}
										/>
									</div>
								</li>
							))}
						</ul>
					)}
				</section>
			</div>

			<section className="mt-6 rounded-[2rem] border border-leaf-green/10 bg-white p-5 shadow-[0_10px_35px_rgba(52,72,60,0.055)] sm:p-7">
				<h2 className="font-serif text-xl font-semibold text-dark-text">
					Wellness by type
				</h2>
				{wellness.total_logs === 0 ? (
					<p className="mt-3 text-sm text-muted-text">
						Log water, sleep or movement to see your patterns.
					</p>
				) : (
					<div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{wellness.by_type.map((item) => {
							const Icon =
								item.wellness_type === "water"
									? Droplets
									: item.wellness_type === "sleep"
										? Moon
										: Activity;
							return (
								<article
									key={item.wellness_type}
									className="rounded-2xl border border-leaf-green/10 bg-pale-mint/25 p-4"
								>
									<div className="flex items-center gap-2 text-forest-green">
										<Icon size={16} strokeWidth={1.8} aria-hidden="true" />
										<h3 className="text-sm font-semibold text-dark-text">
											{WELLNESS_LABELS[item.wellness_type] ??
												item.wellness_type}
										</h3>
									</div>
									<p className="mt-3 font-serif text-2xl font-semibold text-dark-text">
										{item.count}
									</p>
									<p className="text-xs text-muted-text">
										{item.count === 1 ? "log" : "logs"}
										{item.average !== null
											? ` · average ${item.average}`
											: ""}
									</p>
									{item.latest !== null && item.latest !== undefined && (
										<p className="mt-2 text-xs text-muted-text">
											Latest: {String(item.latest)}
										</p>
									)}
								</article>
							);
						})}
					</div>
				)}
			</section>
		</>
	);
}

