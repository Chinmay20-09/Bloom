# BLOOM — Page Documentation

This document explains every page in the BLOOM frontend. It is written for new developers and for project reviews.

## How navigation works

- **Router:** React Router DOM (`BrowserRouter` in `src/main.tsx`).
- **Route list:** All main pages are defined in one place: `frontend/src/routes/routeConfig.tsx` (`APP_ROUTES`).
- **Route rendering:** `frontend/src/routes/AppRoutes.tsx` turns each entry in `APP_ROUTES` into a route inside the shared layout (`AppLayout`).
- **Shared layout:** `frontend/src/layouts/AppLayout.tsx` shows the desktop `Sidebar`, the `Header`, the page content (`Outlet`), and the mobile `BottomNav`.
- **Sidebar:** `frontend/src/components/layout/Sidebar.tsx` builds its links from `APP_ROUTES`.
- **Mobile bottom bar:** `frontend/src/components/layout/BottomNav.tsx` uses the same `APP_ROUTES`, but shows only routes that have a `mobileLabel`.
- **Client-side navigation:** All internal links use `NavLink` or `Link`, so pages change without a full page reload.

### Route summary

| Route | Page | In sidebar | In mobile bar | Status |
| --- | --- | --- | --- | --- |
| `/` | Home Dashboard | Yes | Yes | Complete |
| `/journal` | Journal | Yes | Yes | Complete (needs backend for saving) |
| `/mood` | Mood Tracker | Yes | Yes | Complete |
| `/habits` | Habit Tracker | Yes | Yes | Partial (placeholder) |
| `/wellness` | Wellness Tracker | Yes | No | Complete |
| `/insights` | Insights and Reports | Yes | No | Partial (placeholder) |
| `/growth` | My Plant Growth | Yes | Yes | Complete |
| `/profile` | User Profile | Yes | Yes | Partial (placeholder) |
| `/settings` | Settings | No | No | Missing (no page or route) |
| `/bloom` | BLOOM AI | Yes | No | Placeholder |
| `/login` | Login | No | No | Partial (form has no logic) |
| `/register` | Register | No | No | Partial (form has no logic) |
| any unknown URL | 404 Not Found | — | — | Complete |

Health data for the plant and wellness features is stored in the browser with `localStorage` (`bloom-plant-growth-v1`). Journal entries use the local backend API at `http://localhost:8000`.

---

## Home Dashboard

- **Page name:** Home Dashboard
- **Route:** `/`
- **Purpose:** Gives a quick overview of today. It shows the plant's current stage, a daily mood check-in, today's wellness logs, today's habits, recent journal entries, and a link to BLOOM AI.
- **Main features:**
  - Greeting with the current date.
  - Plant growth card with stage name and progress bar.
  - Daily check-in with six mood choices (one check-in per day).
  - Wellness snapshot cards for water, sleep, movement, and screen time.
  - Four quick habits that can be marked complete.
  - Daily reflection quote card.
  - Two most recent journal entries loaded from the backend.
  - BLOOM companion banner.
- **User actions:**
  - Pick a mood and press **Check in** (adds growth points once per day).
  - Mark a habit complete (adds growth points once per habit per day).
  - Open **Log care**, **View all**, **View journal**, or **Talk to BLOOM** to go to other pages.
  - Open a journal card to go to the Journal page.
- **Implementation status:** Complete. Journal loading needs the backend; if the backend is off, a friendly error message is shown.

## Journal

- **Page name:** Journal
- **Route:** `/journals`
- **Purpose:** Lets the user write and read personal reflections.
- **Main features:**
  - Form with title, content, and a 1–5 mood select.
  - Saves the entry to the backend (`POST /journals`).
  - Adds growth points for the first journal entry of the day.
  - Lists saved reflections with title, date, and content.
  - Shows loading, success, and error messages.
- **User actions:**
  - Type a title and reflection, choose a feeling, and press **Save reflection**.
  - Read saved entries in the **Recent reflections** list.
- **Implementation status:** Complete. Saving and loading need the local backend (`backend/main.py`).

## Mood Tracker

- **Page name:** Mood Tracker
- **Route:** `/moods`
- **Purpose:** Lets the user record how they feel today without judgement.
- **Main features:**
  - Six mood buttons (Happy, Calm, Excited, Sad, Anxious, Stressed).
  - One check-in per day, stored in the browser.
  - Adds growth points for the daily check-in.
  - Remembers today's mood when the page is opened again.
- **User actions:**
  - Select a mood.
  - Press **Save check-in**.
- **Implementation status:** Complete. This page does not call the backend mood API.

## Habit Tracker

- **Page name:** Habits
- **Route:** `/habits`
- **Purpose:** Will let the user manage daily routines.
- **Main features:** Page header and an empty placeholder card ("Your habit list will live here.").
- **User actions:** None yet. The full habit list is not implemented on this page. (The Home Dashboard has a small demo habit list.)
- **Implementation status:** Partial (placeholder).

## Wellness Tracker

- **Page name:** Wellness Tracker
- **Route:** `/wellness`
- **Purpose:** Lets the user log daily care and see what they recorded.
- **Main features:**
  - Three forms: water intake (litres), sleep (hours), and movement (text note).
  - One log for each type per day.
  - Each log adds growth points.
  - Activity list of recorded water, sleep, and movement entries.
- **User actions:**
  - Enter a value and press **Log water intake**, **Log sleep**, or **Log movement**.
  - Read the **Care you've recorded** list.
- **Implementation status:** Complete. Data is stored in the browser. This page is not in the mobile bottom bar.

## Insights and Reports

- **Page name:** Insights
- **Route:** `/insights`
- **Purpose:** Will show patterns across the user's wellbeing data.
- **Main features:** Page header and an empty placeholder card ("Your insights will live here.").
- **User actions:** None yet.
- **Implementation status:** Partial (placeholder). This page is not in the mobile bottom bar.

## My Growth

- **Page name:** My Plant Growth
- **Route:** `/growth`
- **Purpose:** Shows the full plant-growth journey: current stage, progress, stage preview, recent activities, and milestones.
- **Main features:**
  - Large plant illustration (`BloomPlant`) for the current stage.
  - Total growth points and a progress bar to the next stage.
  - Growth timeline with five stages (Seed, First Sprout, Little Plant, Growing Plant, Bloom). Each stage can be previewed.
  - Recent care activity list.
  - Milestone cards that show which stages are reached.
- **User actions:**
  - Click a stage in the timeline to preview it.
  - Press **Show my plant** to return to the real stage.
- **Implementation status:** Complete.

## User Profile

- **Page name:** Profile
- **Route:** `/profile`
- **Purpose:** Will let the user edit personal details and account preferences.
- **Main features:** Page header and an empty placeholder card ("Profile settings will live here.").
- **User actions:** None yet.
- **Implementation status:** Partial (placeholder).

## Settings

- **Page name:** Settings
- **Route:** `/settings` (requested, not implemented)
- **Purpose:** Will let the user change app preferences.
- **Main features:** None. No Settings page file exists and no route is defined.
- **User actions:** None.
- **Implementation status:** Missing. Opening `/settings` shows the 404 Not Found page.

## 404 Not Found

- **Page name:** Not Found
- **Route:** `*` (any URL that does not match another route)
- **Purpose:** Tells the user that the page does not exist and gives a way back.
- **Main features:** Botanical icon, "404" label, short message, and a **Back to home** link.
- **User actions:** Press **Back to home** to go to `/`.
- **Implementation status:** Complete. It is shown inside the shared layout, so the sidebar and mobile bar stay visible.

## Extra pages (outside the requested list)

### BLOOM AI

- **Page name:** BLOOM companion
- **Route:** `/bloom`
- **Purpose:** A future calm reflection companion.
- **Main features:** "Coming soon" placeholder card with a Sparkles icon.
- **User actions:** None.
- **Implementation status:** Placeholder.

### Login

- **Page name:** Login
- **Route:** `/login`
- **Purpose:** Future sign-in screen.
- **Main features:** Email and password fields, a submit button, and a link to Register. The form does not send data anywhere.
- **User actions:** Fill the fields (no effect), or open the Register link.
- **Implementation status:** Partial (static form).

### Register

- **Page name:** Register
- **Route:** `/register`
- **Purpose:** Future account creation screen.
- **Main features:** Name, email, and password fields, a submit button, and a link to Login. The form does not send data anywhere.
- **User actions:** Fill the fields (no effect), or open the Login link.
- **Implementation status:** Partial (static form).
