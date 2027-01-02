import { spawn } from "node:child_process";
import { existsSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const backendDir = path.resolve(scriptDir, "../../backend");

function getPythonPath() {
	const candidates = [
		path.join(backendDir, ".venv/Scripts/python.exe"),
		path.join(backendDir, ".venv/bin/python"),
	];
	return candidates.find((candidate) => existsSync(candidate)) ?? "python";
}

function getFreePort() {
	return new Promise((resolve, reject) => {
		const server = createServer();
		server.once("error", reject);
		server.listen(0, "127.0.0.1", () => {
			const address = server.address();
			server.close(() => resolve(address.port));
		});
	});
}

function getTodayKey() {
	const now = new Date();
	const year = now.getFullYear();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

function expect(condition, message) {
	if (!condition) throw new Error(message);
}

async function waitForServer(baseUrl, child, logs) {
	const deadline = Date.now() + 30_000;
	while (Date.now() < deadline) {
		if (child.exitCode !== null) {
			throw new Error(
				`Backend exited early with code ${child.exitCode}.\n${logs.join("")}`,
			);
		}
		try {
			const response = await fetch(`${baseUrl}/health`);
			if (response.ok) return;
		} catch {
			// Server is still starting.
		}
		await new Promise((resolve) => setTimeout(resolve, 300));
	}
	throw new Error(`Backend did not start in time.\n${logs.join("")}`);
}

function createClient(baseUrl) {
	return async function api(pathname, options = {}) {
		const response = await fetch(`${baseUrl}${pathname}`, {
			...options,
			headers: {
				...(options.body ? { "Content-Type": "application/json" } : {}),
				...(options.headers ?? {}),
			},
		});
		const text = await response.text();
		let body = null;
		if (text) {
			try {
				body = JSON.parse(text);
			} catch {
				body = text;
			}
		}
		return { status: response.status, body };
	};
}

async function runFlow(api, today) {
	const state = {};

	state.steps = [];

	const step = async (name, callback) => {
		await callback();
		console.log(`  ok - ${name}`);
		state.steps.push(name);
	};

	await step("health check", async () => {
		const response = await api("/health");
		expect(response.status === 200, `health status ${response.status}`);
		expect(response.body?.status === "ok", "health body is not ok");
	});

	await step("profile create, read and update", async () => {
		const created = await api("/profiles", {
			method: "POST",
			body: JSON.stringify({
				username: "flow_user",
				display_name: "Flow User",
				alias: "Personal account",
			}),
		});
		expect(created.status === 200, `create profile status ${created.status}`);
		const profileId = created.body.profile_id;
		expect(profileId === 1, "profile id is not 1");

		const list = await api("/profiles");
		expect(list.status === 200 && list.body.length === 1, "profile list failed");

		const single = await api(`/profile/${profileId}`);
		expect(single.status === 200, `get profile status ${single.status}`);
		expect(single.body.username === "flow_user", "profile username mismatch");

		const patched = await api(`/profile/${profileId}`, {
			method: "PATCH",
			body: JSON.stringify({ display_name: "Flow Tester" }),
		});
		expect(patched.status === 200, `patch profile status ${patched.status}`);
		expect(
			patched.body.display_name === "Flow Tester",
			"profile display_name was not updated",
		);
		expect(
			patched.body.username === "flow_user",
			"profile username changed on patch",
		);
	});

	await step("settings create, read, reminders and privacy", async () => {
		const created = await api("/settings", {
			method: "POST",
			body: JSON.stringify({ profile_id: 1 }),
		});
		expect(created.status === 200, `create settings status ${created.status}`);
		const settingsId = created.body.settings_id;
		expect(created.body.theme === "light", "default theme is not light");
		expect(created.body.reminder_time === "09:00", "default time is not 09:00");

		const fetched = await api("/settings?profile_id=1");
		expect(fetched.status === 200, `get settings status ${fetched.status}`);

		const reminders = await api(`/settings/${settingsId}/reminders`, {
			method: "PATCH",
			body: JSON.stringify({
				reminder_time: "07:30",
				water_reminder: false,
			}),
		});
		expect(
			reminders.status === 200,
			`patch reminders status ${reminders.status}`,
		);
		expect(reminders.body.reminder_time === "07:30", "reminder time not saved");
		expect(reminders.body.water_reminder === false, "water reminder not saved");

		const privacy = await api(`/settings/${settingsId}/privacy`, {
			method: "PATCH",
			body: JSON.stringify({
				share_analytics: true,
				profile_visibility: "friends",
			}),
		});
		expect(privacy.status === 200, `patch privacy status ${privacy.status}`);
		expect(privacy.body.share_analytics === true, "privacy setting not saved");
		expect(
			privacy.body.profile_visibility === "friends",
			"visibility not saved",
		);

		const invalid = await api(`/settings/${settingsId}`, {
			method: "PATCH",
			body: JSON.stringify({ reminder_time: "25:00" }),
		});
		expect(
			invalid.status === 422,
			`invalid reminder time status ${invalid.status}`,
		);
	});

	await step("journal create, search, update and delete", async () => {
		const created = await api("/journals", {
			method: "POST",
			body: JSON.stringify({
				title: "Flow journal",
				content: "Today the flow works.",
				mood: "Mostly good",
				img: null,
			}),
		});
		expect(created.status === 200, `create journal status ${created.status}`);
		const journalId = created.body.journal_id;

		const search = await api("/journals?p=Flow");
		expect(search.status === 200 && search.body.length === 1, "journal search failed");

		const patched = await api(`/journal/${journalId}`, {
			method: "PATCH",
			body: JSON.stringify({ content: "Updated content." }),
		});
		expect(patched.status === 200, `patch journal status ${patched.status}`);

		const list = await api("/journals");
		expect(
			list.body[0].content === "Updated content.",
			"journal content was not updated",
		);
		expect(list.body[0].title === "Flow journal", "journal title changed");

		const removed = await api(`/journal/${journalId}`, { method: "DELETE" });
		expect(removed.status === 200, `delete journal status ${removed.status}`);

		const empty = await api("/journals");
		expect(empty.body.length === 0, "journal list is not empty after delete");
	});

	await step("mood record, history and daily view", async () => {
		const first = await api("/moods", {
			method: "POST",
			body: JSON.stringify({
				mood: "Joy",
				secondary_mood: "Happy",
				note: "Flow note",
				mood_date: today,
			}),
		});
		expect(first.status === 200, `create mood status ${first.status}`);

		const second = await api("/moods", {
			method: "POST",
			body: JSON.stringify({
				mood: "Sadness",
				secondary_mood: "Lonely",
				mood_date: today,
			}),
		});
		expect(second.status === 200, `create second mood status ${second.status}`);

		const all = await api("/moods");
		expect(all.body.length === 2, "mood history should have 2 entries");

		const daily = await api("/moods?view=daily");
		expect(daily.body.length === 1, "daily mood view should have 1 entry");
		expect(daily.body[0].mood === "Sadness", "daily mood is not the latest");

		const byDate = await api(`/moods?date_filter=${today}`);
		expect(byDate.body.length === 2, "date filter did not return 2 entries");
	});

	await step("habit create, complete, duplicate guard, history and streak", async () => {
		const created = await api("/habits", {
			method: "POST",
			body: JSON.stringify({
				title: "Flow habit",
				details: "Test habit",
				frequency_days: [0, 1, 2, 3, 4, 5, 6],
			}),
		});
		expect(created.status === 200, `create habit status ${created.status}`);

		const list = await api("/habits");
		expect(list.body.length === 1, "habit list should have 1 habit");
		const habitId = list.body[0].habit_id;
		state.habitId = habitId;

		const single = await api(`/habit/${habitId}`);
		expect(single.status === 200, `get habit status ${single.status}`);

		const completion = await api(`/habit/${habitId}/streak`, {
			method: "POST",
			body: JSON.stringify({ completed_date: today }),
		});
		expect(completion.status === 200, `complete habit status ${completion.status}`);

		const duplicate = await api(`/habit/${habitId}/streak`, {
			method: "POST",
			body: JSON.stringify({ completed_date: today }),
		});
		expect(duplicate.status === 409, `duplicate habit status ${duplicate.status}`);

		const history = await api(`/habit/${habitId}/history`);
		expect(history.body.length === 1, "habit history should have 1 entry");

		const streak = await api(`/habit/${habitId}/streak`);
		expect(streak.status === 200, `habit streak status ${streak.status}`);
		expect(streak.body.current_streak === 1, "current streak is not 1");
		expect(streak.body.longest_streak === 1, "longest streak is not 1");
	});

	await step("wellness record water, sleep, movement and list", async () => {
		const water = await api("/wellness/water", {
			method: "POST",
			body: JSON.stringify({
				wellness_type: "water",
				value: 8,
				log_date: today,
			}),
		});
		expect(water.status === 200, `water status ${water.status}`);
		expect(water.body.value === 8, "water value mismatch");

		const sleep = await api("/wellness/sleep", {
			method: "POST",
			body: JSON.stringify({
				wellness_type: "sleep",
				value: 7,
				log_date: today,
			}),
		});
		expect(sleep.status === 200, `sleep status ${sleep.status}`);

		const movement = await api("/wellness/movement", {
			method: "POST",
			body: JSON.stringify({
				wellness_type: "movement",
				value: "Morning walk",
				log_date: today,
			}),
		});
		expect(movement.status === 200, `movement status ${movement.status}`);
		expect(movement.body.value === "Morning walk", "movement text mismatch");

		const list = await api(`/wellness?p=${today}`);
		expect(list.body.length === 3, "wellness list should have 3 records");

		const waterValues = await api("/wellness/water");
		expect(
			JSON.stringify(waterValues.body) === JSON.stringify([8]),
			"water values mismatch",
		);
	});

	await step("growth totals and plant stage", async () => {
		const growth = await api("/growth");
		expect(growth.status === 200, `growth status ${growth.status}`);
		expect(growth.body.length === 6, "growth should have 6 activity records");
		expect(
			growth.body[growth.body.length - 1].current_point === 31,
			"total growth points should be 31",
		);
		const types = new Set(growth.body.map((row) => row.activity_type));
		for (const type of ["journal", "mood", "habit", "water", "sleep", "movement"]) {
			expect(types.has(type), `growth is missing ${type}`);
		}

		const stages = await api("/user/stages?p=31");
		expect(stages.status === 200, `stages status ${stages.status}`);
		expect(stages.body[0].stage === 2, "points 31 should be stage 2");
		expect(stages.body[0].name === "First Sprout", "stage 2 name mismatch");
	});

	await step("insights summary for today", async () => {
		const moods = await api(
			`/insights/moods?start_date=${today}&end_date=${today}`,
		);
		expect(moods.status === 200, `mood insights status ${moods.status}`);
		expect(moods.body.total_entries === 2, "mood insights total is not 2");
		expect(moods.body.average_score === 3.5, "mood average is not 3.5");

		const habits = await api(
			`/insights/habits?start_date=${today}&end_date=${today}`,
		);
		expect(habits.status === 200, `habit insights status ${habits.status}`);
		expect(habits.body.total_scheduled === 1, "habit scheduled count is not 1");
		expect(habits.body.total_completed === 1, "habit completed count is not 1");
		expect(habits.body.completion_rate === 100.0, "habit rate is not 100");

		const wellness = await api(
			`/insights/wellness?start_date=${today}&end_date=${today}`,
		);
		expect(wellness.status === 200, `wellness insights status ${wellness.status}`);
		expect(wellness.body.total_logs === 3, "wellness total logs is not 3");
		const summaries = Object.fromEntries(
			wellness.body.by_type.map((item) => [item.wellness_type, item]),
		);
		expect(summaries.water.average === 8, "water average is not 8");
		expect(
			summaries.movement.latest === "Morning walk",
			"movement latest value mismatch",
		);

		const summary = await api(
			`/insights?start_date=${today}&end_date=${today}`,
		);
		expect(summary.status === 200, `insights summary status ${summary.status}`);
		expect(summary.body.habits.total_completed === 1, "summary habit mismatch");

		const invalid = await api(
			`/insights/moods?start_date=${today}&end_date=2000-01-01`,
		);
		expect(invalid.status === 400, `invalid date range status ${invalid.status}`);
	});

	await step("home daily summary", async () => {
		const response = await api(`/home?day=${today}`);
		expect(response.status === 200, `home status ${response.status}`);
		const data = response.body;
		expect(data.date === today, "home date mismatch");
		expect(data.mood?.mood === "Sadness", "home mood is not the latest mood");
		expect(data.habits.total === 1, "home habit total is not 1");
		expect(data.habits.completed === 1, "home completed habit is not 1");
		expect(data.wellness.length === 3, "home wellness should have 3 records");
		expect(data.plant.total_points === 31, "home plant points are not 31");
		expect(data.plant.stage.stage === 2, "home plant stage is not 2");
		expect(
			data.plant.progress_percentage === 36.67,
			`home progress is ${data.plant.progress_percentage}`,
		);
		expect(data.plant.points_to_next_stage === 19, "home next stage points mismatch");
	});

	await step("habit edit, replace and delete", async () => {
		const habitId = state.habitId;
		const patched = await api(`/habit/${habitId}`, {
			method: "PATCH",
			body: JSON.stringify({ title: "Renamed habit" }),
		});
		expect(patched.status === 200, `patch habit status ${patched.status}`);

		const replaced = await api(`/habit/${habitId}`, {
			method: "PUT",
			body: JSON.stringify({
				title: "Replaced habit",
				details: "New details",
				frequency_days: [0, 1],
			}),
		});
		expect(replaced.status === 200, `put habit status ${replaced.status}`);

		const single = await api(`/habit/${habitId}`);
		expect(single.body.title === "Replaced habit", "habit title not replaced");
		expect(single.body.frequency_days.length === 2, "habit days not replaced");

		const removed = await api(`/habit/${habitId}`, { method: "DELETE" });
		expect(removed.status === 200, `delete habit status ${removed.status}`);

		const missing = await api(`/habit/${habitId}`);
		expect(missing.status === 404, `deleted habit status ${missing.status}`);
	});

	return state.steps;
}

async function main() {
	const port = await getFreePort();
	const baseUrl = `http://127.0.0.1:${port}`;
	const today = getTodayKey();
	const dbPath = path.join(tmpdir(), `bloom-flow-${process.pid}.db`);
	const dbUrl = `sqlite:///${dbPath.replace(/\\/g, "/")}`;
	const logs = [];

	console.log(`Starting backend on ${baseUrl} with a temporary database...`);
	const child = spawn(
		getPythonPath(),
		[
			"-m",
			"uvicorn",
			"main:app",
			"--host",
			"127.0.0.1",
			"--port",
			String(port),
		],
		{
			cwd: backendDir,
			env: { ...process.env, DATABASE_URL: dbUrl },
			stdio: ["ignore", "pipe", "pipe"],
		},
	);
	child.stdout.on("data", (chunk) => logs.push(String(chunk)));
	child.stderr.on("data", (chunk) => logs.push(String(chunk)));

	let exitCode = 0;
	try {
		await waitForServer(baseUrl, child, logs);
		console.log("Backend is ready. Running total flow:");
		const steps = await runFlow(createClient(baseUrl), today);
		console.log(`\nTotal flow passed: ${steps.length} steps.`);
	} catch (error) {
		exitCode = 1;
		console.error(`\nTotal flow failed: ${error.message}`);
		if (logs.length) {
			const output = logs.join("").split("\n").slice(-30).join("\n");
			console.error(`\nBackend logs:\n${output}`);
		}
	} finally {
		if (child.exitCode === null) {
			child.kill();
			await new Promise((resolve) => {
				const timer = setTimeout(resolve, 3000);
				child.once("exit", () => {
					clearTimeout(timer);
					resolve();
				});
			});
		}
		for (const suffix of ["", "-wal", "-shm", "-journal"]) {
			try {
				rmSync(`${dbPath}${suffix}`, { force: true });
			} catch {
				// Ignore cleanup errors.
			}
		}
	}

	process.exit(exitCode);
}

await main();
