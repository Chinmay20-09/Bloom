import { Bell, BellRing, Clock, Shield, User, Eye } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { PageHeader } from "../../components/common/PageHeader";
import type { ApiProfile, ApiSettings } from "../../services/api";
import {
	getProfileDetails,
	savePrivacySettings,
	saveProfileDetails,
	saveReminderSettings,
} from "../../services/dataService";

interface ReminderRowProps {
	label: string;
	description: string;
	checked: boolean;
	disabled: boolean;
	onChange: (value: boolean) => void;
}

function Toggle({
	label,
	description,
	checked,
	disabled,
	onChange,
}: ReminderRowProps) {
	return (
		<label className="flex items-start justify-between gap-4 rounded-2xl border border-leaf-green/10 bg-white/60 px-4 py-3">
			<span>
				<span className="block text-sm font-semibold text-dark-text">
					{label}
				</span>
				<span className="mt-0.5 block text-xs leading-5 text-muted-text">
					{description}
				</span>
			</span>
			<input
				type="checkbox"
				checked={checked}
				disabled={disabled}
				onChange={(event) => onChange(event.target.checked)}
				className="mt-1 size-5 shrink-0 accent-forest-green disabled:opacity-50"
			/>
		</label>
	);
}

export function ProfilePage() {
	const [profile, setProfile] = useState<ApiProfile | null>(null);
	const [settings, setSettings] = useState<ApiSettings | null>(null);
	const [username, setUsername] = useState("");
	const [displayName, setDisplayName] = useState("");
	const [alias, setAlias] = useState("");
	const [bio, setBio] = useState("");
	const [visibility, setVisibility] =
		useState<ApiSettings["profile_visibility"]>("private");
	const [shareAnalytics, setShareAnalytics] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [saving, setSaving] = useState<
		"profile" | "reminders" | "privacy" | null
	>(null);
	const [notice, setNotice] = useState<string | null>(null);

	useEffect(() => {
		let active = true;
		getProfileDetails()
			.then((details) => {
				if (!active) return;
				setProfile(details.profile);
				setSettings(details.settings);
				setUsername(details.profile.username);
				setDisplayName(details.profile.display_name ?? "");
				setAlias(details.profile.alias ?? "");
				setBio(details.profile.bio ?? "");
				setVisibility(details.settings.profile_visibility);
				setShareAnalytics(details.settings.share_analytics);
			})
			.catch((loadError) => {
				if (active)
					setError(
						loadError instanceof Error
							? loadError.message
							: "Unable to load your profile.",
					);
			});
		return () => {
			active = false;
		};
	}, []);

	const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!profile) return;
		setSaving("profile");
		setError(null);
		setNotice(null);
		try {
			const updated = await saveProfileDetails(profile.profile_id, {
				username,
				display_name: displayName,
				alias,
				bio,
			});
			setProfile(updated);
			setUsername(updated.username);
			setDisplayName(updated.display_name ?? "");
			setAlias(updated.alias ?? "");
			setBio(updated.bio ?? "");
			setNotice("Your profile is saved.");
		} catch (saveError) {
			setError(
				saveError instanceof Error
					? saveError.message
					: "Unable to save your profile.",
			);
		} finally {
			setSaving(null);
		}
	};

	const updateSettings = async (
		kind: "reminders" | "privacy",
		changes: Partial<ApiSettings>,
	) => {
		if (!settings) return;
		setSettings({ ...settings, ...changes });
		setSaving(kind);
		setError(null);
		setNotice(null);
		try {
			const updated =
				kind === "reminders"
					? await saveReminderSettings(settings.settings_id, {
							reminders_enabled: changes.reminders_enabled ?? true,
							reminder_time: changes.reminder_time ?? settings.reminder_time,
							water_reminder:
								changes.water_reminder ?? settings.water_reminder,
							mood_reminder: changes.mood_reminder ?? settings.mood_reminder,
							habit_reminder:
								changes.habit_reminder ?? settings.habit_reminder,
							journal_reminder:
								changes.journal_reminder ?? settings.journal_reminder,
						})
					: await savePrivacySettings(settings.settings_id, {
							share_analytics:
								changes.share_analytics ?? settings.share_analytics,
							profile_visibility:
								changes.profile_visibility ?? settings.profile_visibility,
						});
			setSettings(updated);
			setVisibility(updated.profile_visibility);
			setShareAnalytics(updated.share_analytics);
			setNotice(
				kind === "reminders"
					? "Your reminders are saved."
					: "Your privacy settings are saved.",
			);
		} catch (saveError) {
			setError(
				saveError instanceof Error
					? saveError.message
					: "Unable to save your settings.",
			);
		} finally {
			setSaving(null);
		}
	};

	if (!profile || !settings) {
		return (
			<>
				<PageHeader
					eyebrow="Your space"
					title="Profile"
					description="Personalize your preferences and care for your account."
				/>
				<p
					role={error ? "alert" : "status"}
					className="rounded-2xl bg-white px-5 py-8 text-center text-sm text-muted-text"
				>
					{error ?? "Loading your profile…"}
				</p>
			</>
		);
	}

	const remindersDisabled = saving === "reminders" || !settings.reminders_enabled;

	return (
		<>
			<PageHeader
				eyebrow="Your space"
				title="Profile"
				description="Personalize your preferences and care for your account."
			/>

			{notice && (
				<p
					role="status"
					className="mb-4 rounded-2xl bg-pale-mint/60 px-4 py-3 text-sm text-forest-green"
				>
					{notice}
				</p>
			)}
			{error && (
				<p
					role="alert"
					className="mb-4 rounded-2xl bg-soft-peach/60 px-4 py-3 text-sm text-forest-green"
				>
					{error}
				</p>
			)}

			<div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
				<form
					onSubmit={(event) => void saveProfile(event)}
					className="rounded-[2rem] border border-leaf-green/10 bg-white p-5 shadow-[0_10px_35px_rgba(52,72,60,0.055)] sm:p-7"
				>
					<div className="flex items-center gap-3">
						<span className="grid size-10 place-items-center rounded-full bg-soft-sage/18 text-forest-green">
							<User size={18} strokeWidth={1.8} aria-hidden="true" />
						</span>
						<div>
							<h2 className="font-serif text-xl font-semibold text-dark-text">
								About you
							</h2>
							<p className="text-xs text-muted-text">
								The details shown around your garden.
							</p>
						</div>
					</div>

					<div className="mt-5 grid gap-4 sm:grid-cols-2">
						<label className="block text-sm font-medium text-dark-text">
							Username
							<input
								type="text"
								required
								maxLength={50}
								value={username}
								onChange={(event) => setUsername(event.target.value)}
								className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
							/>
						</label>
						<label className="block text-sm font-medium text-dark-text">
							Display name
							<input
								type="text"
								maxLength={100}
								value={displayName}
								onChange={(event) => setDisplayName(event.target.value)}
								placeholder="How should we greet you?"
								className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text placeholder:text-muted-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
							/>
						</label>
					</div>
					<label className="mt-4 block text-sm font-medium text-dark-text">
						Account label
						<input
							type="text"
							maxLength={50}
							value={alias}
							onChange={(event) => setAlias(event.target.value)}
							placeholder="A short label for your account"
							className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text placeholder:text-muted-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
						/>
					</label>
					<label className="mt-4 block text-sm font-medium text-dark-text">
						Bio
						<textarea
							rows={4}
							maxLength={500}
							value={bio}
							onChange={(event) => setBio(event.target.value)}
							placeholder="A few words about your wellbeing journey…"
							className="mt-2 w-full resize-y rounded-xl border border-forest-green/15 bg-white px-3 py-2 text-dark-text placeholder:text-muted-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf-green/40"
						/>
					</label>
					<button
						type="submit"
						disabled={saving === "profile"}
						className="mt-5 min-h-11 rounded-full bg-forest-green px-6 text-sm font-semibold text-white transition-colors hover:bg-leaf-green disabled:cursor-not-allowed disabled:opacity-60"
					>
						{saving === "profile" ? "Saving…" : "Save profile"}
					</button>
				</form>

				<div className="grid gap-6">
					<section className="rounded-[2rem] border border-leaf-green/10 bg-pale-mint/40 p-5 sm:p-6">
						<div className="flex items-center gap-3">
							<span className="grid size-10 place-items-center rounded-full bg-white text-forest-green">
								<BellRing size={18} strokeWidth={1.8} aria-hidden="true" />
							</span>
							<div>
								<h2 className="font-serif text-xl font-semibold text-dark-text">
									Reminders
								</h2>
								<p className="text-xs text-muted-text">
									Gentle nudges at a time that suits you.
								</p>
							</div>
						</div>

						<div className="mt-4 grid gap-3">
							<Toggle
								label="Enable reminders"
								description="Turn all gentle reminders on or off."
								checked={settings.reminders_enabled}
								disabled={saving === "reminders"}
								onChange={(value) =>
									void updateSettings("reminders", {
										reminders_enabled: value,
									})
								}
							/>
							<label className="flex items-center justify-between gap-4 rounded-2xl border border-leaf-green/10 bg-white/60 px-4 py-3 text-sm font-semibold text-dark-text">
								<span className="flex items-center gap-2">
									<Clock size={16} aria-hidden="true" />
									Reminder time
								</span>
								<input
									type="time"
									value={settings.reminder_time}
									disabled={remindersDisabled}
									onChange={(event) =>
										void updateSettings("reminders", {
											reminder_time: event.target.value,
										})
									}
									className="min-h-10 rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text disabled:opacity-50"
								/>
							</label>
							<Toggle
								label="Water reminder"
								description="A nudge to drink some water."
								checked={settings.water_reminder}
								disabled={remindersDisabled}
								onChange={(value) =>
									void updateSettings("reminders", { water_reminder: value })
								}
							/>
							<Toggle
								label="Mood reminder"
								description="A nudge to check in with your feelings."
								checked={settings.mood_reminder}
								disabled={remindersDisabled}
								onChange={(value) =>
									void updateSettings("reminders", { mood_reminder: value })
								}
							/>
							<Toggle
								label="Habit reminder"
								description="A nudge to complete today's habits."
								checked={settings.habit_reminder}
								disabled={remindersDisabled}
								onChange={(value) =>
									void updateSettings("reminders", { habit_reminder: value })
								}
							/>
							<Toggle
								label="Journal reminder"
								description="A nudge to write in your journal."
								checked={settings.journal_reminder}
								disabled={remindersDisabled}
								onChange={(value) =>
									void updateSettings("reminders", {
										journal_reminder: value,
									})
								}
							/>
						</div>
						{saving === "reminders" && (
							<p className="mt-3 flex items-center gap-2 text-xs text-muted-text">
								<Bell size={14} aria-hidden="true" /> Saving reminders…
							</p>
						)}
					</section>

					<section className="rounded-[2rem] border border-leaf-green/10 bg-soft-peach/35 p-5 sm:p-6">
						<div className="flex items-center gap-3">
							<span className="grid size-10 place-items-center rounded-full bg-white text-forest-green">
								<Shield size={18} strokeWidth={1.8} aria-hidden="true" />
							</span>
							<div>
								<h2 className="font-serif text-xl font-semibold text-dark-text">
									Privacy
								</h2>
								<p className="text-xs text-muted-text">
									You decide what stays private.
								</p>
							</div>
						</div>

						<label className="mt-4 block text-sm font-semibold text-dark-text">
							<span className="flex items-center gap-2">
								<Eye size={16} aria-hidden="true" />
								Profile visibility
							</span>
							<select
								value={visibility}
								disabled={saving === "privacy"}
								onChange={(event) => {
									const value = event.target
										.value as ApiSettings["profile_visibility"];
									setVisibility(value);
									void updateSettings("privacy", {
										profile_visibility: value,
									});
								}}
								className="mt-2 min-h-11 w-full rounded-xl border border-forest-green/15 bg-white px-3 text-dark-text disabled:opacity-50"
							>
								<option value="private">Private</option>
								<option value="friends">Friends</option>
								<option value="public">Public</option>
							</select>
						</label>

						<div className="mt-4">
							<Toggle
								label="Share analytics"
								description="Help us understand patterns across gardens."
								checked={shareAnalytics}
								disabled={saving === "privacy"}
								onChange={(value) => {
									setShareAnalytics(value);
									void updateSettings("privacy", { share_analytics: value });
								}}
							/>
						</div>
					</section>
				</div>
			</div>
		</>
	);
}
