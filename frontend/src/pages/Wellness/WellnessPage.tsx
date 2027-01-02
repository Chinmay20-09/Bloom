import { PageHeader } from "../../components/common/PageHeader";
import { Activity, Droplets, Moon } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { GrowthActivityList } from "../../components/plant/GrowthActivityList";
import { WELLNESS_LIMITS } from "../../config/appConfig";
import {
	getWellnessRecords,
	updateWellnessRecord,
} from "../../services/dataService";
import type { WellnessData, WellnessType } from "../../types";

const emptyWellness: WellnessData = {
	today: {
		waterLitres: null,
		sleepHours: null,
		movement: null,
		screenTimeMinutes: null,
	},
	records: [],
	activities: [],
};

export function WellnessPage() {
	const [wellness, setWellness] = useState<WellnessData>(emptyWellness);
	const [water, setWater] = useState("");
	const [sleep, setSleep] = useState("");
	const [activity, setActivity] = useState("");
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;
		getWellnessRecords()
			.then((data) => {
				if (active) setWellness(data);
			})
			.catch((loadError) => {
				if (active)
					setError(
						loadError instanceof Error
							? loadError.message
							: "Unable to load your wellness records.",
					);
			});
		return () => {
			active = false;
		};
	}, []);
	const loggedWater = wellness.today.waterLitres !== null;
	const loggedSleep = wellness.today.sleepHours !== null;
	const loggedActivity = wellness.today.movement !== null;

	const logActivity = async (
		event: FormEvent<HTMLFormElement>,
		type: WellnessType,
		value: string,
	) => {
		event.preventDefault();
		try {
			const result = await updateWellnessRecord({ type, value });
			setWellness(result.data);
			setError(null);
		} catch (logError) {
			setError(
				logError instanceof Error
					? logError.message
					: "Unable to save this wellness activity right now.",
			);
		}
	};

	return (
		<>
			<PageHeader
				eyebrow="Care for yourself"
				title="Wellness"
				description="Track everyday care and notice patterns with kindness."
			/>
			<div className="grid gap-4 lg:grid-cols-3">
				<form
					onSubmit={(event) => void logActivity(event, "water", water)}
					className="rounded-[1.75rem] border border-leaf-green/10 bg-pale-mint/50 p-5"
				>
					<Droplets className="text-leaf-green" aria-hidden="true" />
					<h2 className="mt-4 font-serif text-xl font-semibold text-dark-text">
						Water
					</h2>
					<p className="mt-1 text-sm text-muted-text">
						Notice the care you gave your body today.
					</p>
					<label
						className="mt-4 block text-sm font-medium text-dark-text"
						htmlFor="water-intake"
					>
						Litres today
					</label>
					<input
						id="water-intake"
						type="number"
						min={WELLNESS_LIMITS.water.min}
						max={WELLNESS_LIMITS.water.max}
						step={WELLNESS_LIMITS.water.step}
						required
						value={water}
						onChange={(event) => setWater(event.target.value)}
						disabled={loggedWater}
						className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40 disabled:opacity-60"
					/>
					<button
						type="submit"
						disabled={!water || loggedWater}
						className="mt-4 min-h-11 w-full rounded-full bg-forest-green px-4 text-sm font-semibold text-white transition-colors hover:bg-leaf-green disabled:cursor-not-allowed disabled:opacity-60"
					>
						{loggedWater ? "Logged today" : "Log water intake"}
					</button>
				</form>

				<form
					onSubmit={(event) => void logActivity(event, "sleep", sleep)}
					className="rounded-[1.75rem] border border-leaf-green/10 bg-soft-peach/45 p-5"
				>
					<Moon className="text-forest-green" aria-hidden="true" />
					<h2 className="mt-4 font-serif text-xl font-semibold text-dark-text">
						Sleep
					</h2>
					<p className="mt-1 text-sm text-muted-text">
						Record rest without judging how it went.
					</p>
					<label
						className="mt-4 block text-sm font-medium text-dark-text"
						htmlFor="sleep-duration"
					>
						Hours slept
					</label>
					<input
						id="sleep-duration"
						type="number"
						min={WELLNESS_LIMITS.sleep.min}
						max={WELLNESS_LIMITS.sleep.max}
						step={WELLNESS_LIMITS.sleep.step}
						required
						value={sleep}
						onChange={(event) => setSleep(event.target.value)}
						disabled={loggedSleep}
						className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40 disabled:opacity-60"
					/>
					<button
						type="submit"
						disabled={!sleep || loggedSleep}
						className="mt-4 min-h-11 w-full rounded-full bg-forest-green px-4 text-sm font-semibold text-white transition-colors hover:bg-leaf-green disabled:cursor-not-allowed disabled:opacity-60"
					>
						{loggedSleep ? "Logged today" : "Log sleep"}
					</button>
				</form>

				<form
					onSubmit={(event) => void logActivity(event, "activity", activity)}
					className="rounded-[1.75rem] border border-leaf-green/10 bg-white p-5 shadow-[0_10px_35px_rgba(52,79,59,0.05)]"
				>
					<Activity className="text-leaf-green" aria-hidden="true" />
					<h2 className="mt-4 font-serif text-xl font-semibold text-dark-text">
						Movement
					</h2>
					<p className="mt-1 text-sm text-muted-text">
						Any kind of movement counts as care.
					</p>
					<label
						className="mt-4 block text-sm font-medium text-dark-text"
						htmlFor="physical-activity"
					>
						What felt good?
					</label>
					<input
						id="physical-activity"
						type="text"
						maxLength={WELLNESS_LIMITS.movement.maxLength}
						required
						value={activity}
						onChange={(event) => setActivity(event.target.value)}
						disabled={loggedActivity}
						placeholder="A walk, a stretch, a dance…"
						className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text placeholder:text-muted-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40 disabled:opacity-60"
					/>
					<button
						type="submit"
						disabled={!activity.trim() || loggedActivity}
						className="mt-4 min-h-11 w-full rounded-full bg-forest-green px-4 text-sm font-semibold text-white transition-colors hover:bg-leaf-green disabled:cursor-not-allowed disabled:opacity-60"
					>
						{loggedActivity ? "Logged today" : "Log movement"}
					</button>
				</form>
			</div>
			{error && (
				<p role="alert" className="mt-4 text-sm text-forest-green">
					{error}
				</p>
			)}
			<section className="mt-8">
				<h2 className="mb-4 font-serif text-xl font-semibold text-dark-text">
					Care you've recorded
				</h2>
				<GrowthActivityList activities={wellness.activities} />
			</section>
		</>
	);
}
