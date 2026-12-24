import { useEffect, useState, type FormEvent } from "react";
import { Trash2 } from "lucide-react";
import { PageHeader } from "../../components/common/PageHeader";
import {
	createHabit,
	deleteHabit,
	getHabits,
	updateHabitCompletion,
} from "../../services/dataService";
import type { HabitWithCompletion } from "../../types";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const everyDay = weekDays.map((_, day) => day);

export function HabitsPage() {
	const [habits, setHabits] = useState<HabitWithCompletion[]>([]);
	const [title, setTitle] = useState("");
	const [details, setDetails] = useState("");
	const [frequencyDays, setFrequencyDays] = useState(everyDay);
	const [isLoading, setIsLoading] = useState(true);
	const [busyHabitId, setBusyHabitId] = useState<number | null>(null);
	const [error, setError] = useState<string | null>(null);

	const loadHabits = async () => {
		try {
			setHabits(await getHabits());
			setError(null);
		} catch (loadError) {
			setError(
				loadError instanceof Error
					? loadError.message
					: "Unable to load habits.",
			);
		} finally {
			setIsLoading(false);
		}
	};

	useEffect(() => {
		let active = true;
		getHabits()
			.then((savedHabits) => {
				if (active) setHabits(savedHabits);
			})
			.catch((loadError) => {
				if (active)
					setError(
						loadError instanceof Error
							? loadError.message
							: "Unable to load habits.",
					);
			})
			.finally(() => {
				if (active) setIsLoading(false);
			});
		return () => {
			active = false;
		};
	}, []);

	const saveHabit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (frequencyDays.length === 0) {
			setError("Choose at least one day for this habit.");
			return;
		}
		setError(null);
		try {
			await createHabit({ title, details, frequencyDays });
			setTitle("");
			setDetails("");
			setFrequencyDays(everyDay);
			await loadHabits();
		} catch (saveError) {
			setError(
				saveError instanceof Error
					? saveError.message
					: "Unable to save this habit.",
			);
		}
	};

	const toggleCompletion = async (habit: HabitWithCompletion) => {
		setBusyHabitId(habit.id);
		setError(null);
		try {
			const result = await updateHabitCompletion(habit.id, !habit.completed);
			setHabits(result.habits);
		} catch (updateError) {
			setError(
				updateError instanceof Error
					? updateError.message
					: "Unable to update this habit.",
			);
		} finally {
			setBusyHabitId(null);
		}
	};

	const removeHabit = async (habitId: number) => {
		setBusyHabitId(habitId);
		setError(null);
		try {
			await deleteHabit(habitId);
			await loadHabits();
		} catch (deleteError) {
			setError(
				deleteError instanceof Error
					? deleteError.message
					: "Unable to delete this habit.",
			);
		} finally {
			setBusyHabitId(null);
		}
	};

	return (
		<>
			<PageHeader
				eyebrow="Build gently"
				title="Habits"
				description="Create small routines that support the person you are becoming."
			/>
			<form
				onSubmit={saveHabit}
				className="rounded-[2rem] border border-leaf-green/10 bg-white p-5 shadow-[0_10px_35px_rgba(52,79,59,0.06)] sm:p-7"
			>
				<h2 className="font-serif text-xl font-semibold text-dark-text">
					Add a habit
				</h2>
				<label
					htmlFor="habit-title"
					className="mt-5 block text-sm font-medium text-dark-text"
				>
					Name
				</label>
				<input
					id="habit-title"
					required
					maxLength={100}
					value={title}
					onChange={(event) => setTitle(event.target.value)}
					className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 px-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
				/>
				<label
					htmlFor="habit-details"
					className="mt-4 block text-sm font-medium text-dark-text"
				>
					Details{" "}
					<span className="font-normal text-muted-text">(optional)</span>
				</label>
				<textarea
					id="habit-details"
					rows={2}
					maxLength={300}
					value={details}
					onChange={(event) => setDetails(event.target.value)}
					className="mt-2 w-full resize-y rounded-xl border border-forest-green/15 p-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
				/>
				<fieldset className="mt-4">
					<legend className="text-sm font-medium text-dark-text">
						Repeat on
					</legend>
					<div className="mt-2 flex flex-wrap gap-2">
						{weekDays.map((day, index) => (
							<label
								key={day}
								className="flex items-center gap-1.5 rounded-full border border-forest-green/15 px-3 py-2 text-sm text-dark-text"
							>
								<input
									type="checkbox"
									checked={frequencyDays.includes(index)}
									onChange={() =>
										setFrequencyDays((current) =>
											current.includes(index)
												? current.filter((value) => value !== index)
												: [...current, index].sort((a, b) => a - b),
										)
									}
									className="accent-[#344F3B]"
								/>
								{day}
							</label>
						))}
					</div>
				</fieldset>
				<button
					type="submit"
					className="mt-5 min-h-11 rounded-full bg-forest-green px-5 text-sm font-semibold text-white transition-colors hover:bg-leaf-green"
				>
					Add habit
				</button>
			</form>

			{error && (
				<p role="alert" className="mt-4 text-sm text-forest-green">
					{error}
				</p>
			)}

			<section className="mt-8">
				<h2 className="mb-4 font-serif text-xl font-semibold text-dark-text">
					Your habits
				</h2>
				{isLoading ? (
					<p
						role="status"
						className="rounded-2xl bg-white px-5 py-8 text-center text-sm text-muted-text"
					>
						Loading your habits…
					</p>
				) : habits.length ? (
					<div className="space-y-3">
						{habits.map((habit) => (
							<article
								key={habit.id}
								className="flex items-start gap-3 rounded-2xl border border-leaf-green/10 bg-white p-4 shadow-[0_8px_22px_rgba(52,72,60,0.035)] sm:p-5"
							>
								<input
									type="checkbox"
									aria-label={`Mark ${habit.title} ${habit.completed ? "incomplete" : "complete"}`}
									checked={habit.completed}
									disabled={busyHabitId === habit.id || habit.completed}
									onChange={() => void toggleCompletion(habit)}
									className="mt-1 size-5 accent-[#344F3B]"
								/>
								<div className="min-w-0 flex-1">
									<h3
										className={`font-semibold ${habit.completed ? "text-muted-text line-through" : "text-dark-text"}`}
									>
										{habit.title}
									</h3>
									{habit.details && (
										<p className="mt-1 text-sm text-muted-text">
											{habit.details}
										</p>
									)}
									<p className="mt-2 text-xs text-muted-text">
										{habit.frequencyDays
											?.map((day) => weekDays[day])
											.filter(Boolean)
											.join(", ") || "No schedule"}
									</p>
								</div>
								<button
									type="button"
									aria-label={`Delete ${habit.title}`}
									disabled={busyHabitId === habit.id}
									onClick={() => void removeHabit(habit.id)}
									className="rounded-full p-2 text-muted-text hover:bg-soft-sage/20 hover:text-forest-green disabled:opacity-50"
								>
									<Trash2 size={17} />
								</button>
							</article>
						))}
					</div>
				) : (
					<p className="rounded-2xl border border-dashed border-leaf-green/20 bg-white px-5 py-8 text-center text-sm text-muted-text">
						Add a small routine to get started.
					</p>
				)}
			</section>
		</>
	);
}
