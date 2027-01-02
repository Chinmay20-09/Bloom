import { PageHeader } from "../../components/common/PageHeader";
import { useEffect, useState, type FormEvent } from "react";
import {
	DEFAULT_JOURNAL_MOOD,
	JOURNAL_FEELING_OPTIONS,
	JOURNAL_LIMITS,
} from "../../config/appConfig";
import {
	createJournalEntry,
	getGrowthData,
	getJournalEntries,
} from "../../services/dataService";
import type { JournalEntry, JournalMoodValue } from "../../types";

export function JournalPage() {
	const [entries, setEntries] = useState<JournalEntry[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [growthPoints, setGrowthPoints] = useState(0);
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const [mood, setMood] = useState<JournalMoodValue>(DEFAULT_JOURNAL_MOOD);
	const [image, setImage] = useState<string | null>(null);
	const [isSaving, setIsSaving] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [notice, setNotice] = useState<string | null>(null);

	useEffect(() => {
		let active = true;
		getGrowthData()
			.then((data) => {
				if (active) setGrowthPoints(data.state.totalPoints);
			})
			.catch(() => undefined);
		return () => {
			active = false;
		};
	}, []);

	useEffect(() => {
		let active = true;
		getJournalEntries()
			.then((savedEntries) => {
				if (active) setEntries(savedEntries);
			})
			.catch((loadError) => {
				if (active)
					setError(
						loadError instanceof Error
							? loadError.message
							: "Unable to load journal entries.",
					);
			})
			.finally(() => {
				if (active) setIsLoading(false);
			});
		return () => {
			active = false;
		};
	}, []);

	const saveEntry = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setIsSaving(true);
		setError(null);
		setNotice(null);
		try {
			const result = await createJournalEntry({
				title,
				content,
				mood,
				image: image ?? undefined,
			});
			setEntries(result.entries);
			setGrowthPoints(result.growth.totalPoints);
			setTitle("");
			setContent("");
			setImage(null);
			setNotice(
				result.growthError
					? `Your reflection has been saved, but growth could not be updated: ${result.growthError}`
					: result.awarded > 0
						? "Your reflection has been saved and helped your little plant grow."
						: "Your reflection has been saved.",
			);
		} catch (saveError) {
			setError(
				saveError instanceof Error
					? saveError.message
					: "Unable to save your journal entry.",
			);
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<>
			<PageHeader
				eyebrow="Reflect"
				title="Journal"
				description="Make room for your thoughts, experiences, and moments of gratitude."
			/>
			<form
				onSubmit={saveEntry}
				className="rounded-[2rem] border border-leaf-green/10 bg-white p-5 shadow-[0_10px_35px_rgba(52,79,59,0.06)] sm:p-7"
			>
				<h2 className="font-serif text-xl font-semibold text-dark-text">
					A little space for your thoughts
				</h2>
				<label
					htmlFor="journal-title"
					className="mt-5 block text-sm font-medium text-dark-text"
				>
					Entry title
				</label>
				<input
					id="journal-title"
					required
					maxLength={JOURNAL_LIMITS.titleMaxLength}
					value={title}
					onChange={(event) => setTitle(event.target.value)}
					className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 px-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
				/>
				<label
					htmlFor="journal-content"
					className="mt-4 block text-sm font-medium text-dark-text"
				>
					What would you like to remember?
				</label>
				<textarea
					id="journal-content"
					required
					maxLength={JOURNAL_LIMITS.contentMaxLength}
					rows={6}
					value={content}
					onChange={(event) => setContent(event.target.value)}
					className="mt-2 w-full resize-y rounded-xl border border-forest-green/15 p-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
				/>
				<label
					htmlFor="journal-mood"
					className="mt-4 block text-sm font-medium text-dark-text"
				>
					How did this moment feel?
				</label>
				<select
					id="journal-mood"
					value={mood}
					onChange={(event) => setMood(event.target.value as JournalMoodValue)}
					className="mt-2 min-h-11 rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text"
				>
					{JOURNAL_FEELING_OPTIONS.map((option) => (
						<option key={option.value} value={option.label}>
							{option.label}
						</option>
					))}
				</select>
				<div className="mt-4">
					<label
						htmlFor="journal-image"
						className="block text-sm font-medium text-dark-text"
					>
						Add an image{" "}
						<span className="font-normal text-muted-text">(optional)</span>
					</label>
					<input
						id="journal-image"
						type="file"
						accept="image/png,image/jpeg,image/webp,image/gif"
						onChange={(event) => {
							const file = event.target.files?.[0];
							if (!file) return;
							if (file.size > 5 * 1024 * 1024) {
								setError("Please choose an image smaller than 5 MB.");
								event.target.value = "";
								return;
							}
							setError(null);
							const reader = new FileReader();
							reader.onload = () =>
								setImage(
									typeof reader.result === "string" ? reader.result : null,
								);
							reader.onerror = () => setError("Unable to read that image.");
							reader.readAsDataURL(file);
						}}
						className="mt-2 block w-full text-sm text-muted-text file:mr-3 file:min-h-10 file:rounded-full file:border-0 file:bg-pale-mint file:px-4 file:text-sm file:font-semibold file:text-forest-green"
					/>
					{image && (
						<div className="mt-3 overflow-hidden rounded-2xl border border-leaf-green/10">
							<img
								src={image}
								alt="Preview of journal entry"
								className="max-h-72 w-full object-cover"
							/>
							<button
								type="button"
								onClick={() => setImage(null)}
								className="m-3 min-h-9 rounded-full border border-forest-green/15 px-4 text-xs font-semibold text-forest-green"
							>
								Remove image
							</button>
						</div>
					)}
				</div>
				<div className="mt-5 flex flex-wrap items-center gap-4">
					<button
						type="submit"
						disabled={isSaving}
						className="min-h-11 rounded-full bg-forest-green px-5 text-sm font-semibold text-white transition-colors hover:bg-leaf-green disabled:cursor-wait disabled:opacity-60"
					>
						{isSaving ? "Saving…" : "Save reflection"}
					</button>
					<p aria-live="polite" className="text-sm text-leaf-green">
						{notice}
					</p>
				</div>
				{error && (
					<p role="alert" className="mt-3 text-sm text-forest-green">
						{error}
					</p>
				)}
			</form>

			<section className="mt-8">
				<h2 className="mb-4 font-serif text-xl font-semibold text-dark-text">
					Recent reflections
				</h2>
				{isLoading ? (
					<p
						role="status"
						className="rounded-2xl bg-white px-5 py-8 text-center text-sm text-muted-text"
					>
						Loading your reflections…
					</p>
				) : entries.length ? (
					<div className="grid gap-3 md:grid-cols-2">
						{entries.map((entry) => (
							<article
								key={entry.id}
								className="overflow-hidden rounded-[1.5rem] border border-leaf-green/10 bg-pale-mint/35 p-5"
							>
								<h3 className="font-serif text-lg font-semibold text-dark-text">
									{entry.title}
								</h3>
								<time
									className="mt-1 block text-xs text-muted-text"
									dateTime={entry.createdAt}
								>
									{new Intl.DateTimeFormat(undefined, {
										dateStyle: "medium",
									}).format(new Date(entry.createdAt))}
								</time>
								<p className="mt-1 text-xs font-semibold text-leaf-green">
									{entry.mood}
								</p>
								{entry.image && (
									<img
										src={entry.image}
										alt=""
										className="mt-3 max-h-64 w-full rounded-2xl object-cover"
									/>
								)}
								<p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-dark-text/80">
									{entry.content}
								</p>
							</article>
						))}
					</div>
				) : (
					<p className="rounded-2xl border border-dashed border-leaf-green/20 bg-white px-5 py-8 text-center text-sm text-muted-text">
						Your reflections will find a home here.
					</p>
				)}
			</section>
			<p className="mt-6 text-sm text-muted-text">
				Every entry is enough. Your plant can grow from one journal entry each
				day, at your own pace.
			</p>
			<span className="sr-only" aria-live="polite">
				{growthPoints} growth points
			</span>
		</>
	);
}
