export default function Habits() {
  return (
    <>

        {/* Header & Create Habit */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">Habit Tracker</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">Small, gentle routines that support your days.</p>
          </div>
          <button type="button" onClick={(e) => { toggleNewHabitForm() }} data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-2 rounded-md bg-light-primary px-5 py-2.5 text-light-on-primary font-label transition-colors duration-state-change hover:bg-light-on-primary-container">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
            <span data-design-text-token="label-lg">Create Habit</span>
          </button>
        </section>

        {/* Inline Create Habit Form (Hidden by default, toggles cleanly) */}
        <section id="new-habit-panel" className="hidden rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm">
          <h2 className="mb-3 font-title text-title-md text-light-on-surface">New daily habit</h2>
          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-3 items-end">
            <label className="flex flex-col gap-1.5 sm:col-span-1">
              <span className="font-label text-label-md text-light-on-surface">Habit name</span>
              <input id="new-habit-name" type="text" placeholder="e.g., Evening stretch" className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Category</span>
              <select id="new-habit-cat" className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
                <option value="Mindfulness">Mindfulness</option>
                <option value="Health">Health</option>
                <option value="Productivity">Productivity</option>
                <option value="Personal">Personal</option>
              </select>
            </label>
            <div className="flex items-center gap-2">
              <button type="button" onClick={(e) => { addHabit() }} className="rounded-md bg-light-primary px-4 py-2 font-label text-label-lg text-light-on-primary hover:bg-light-on-primary-container">Add Habit</button>
              <button type="button" onClick={(e) => { toggleNewHabitForm() }} className="rounded-md border border-light-outline-variant px-4 py-2 font-label text-label-lg text-light-on-surface-variant hover:bg-light-surface-container-low">Cancel</button>
            </div>
          </div>
        </section>

        {/* Progress Summary + Streak Counter */}
        <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 items-stretch">
          <article className="lg:col-span-7 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface">Today's completion</h2>
                <p id="habit-progress-subtitle" className="font-body text-body-sm text-light-on-surface-variant">3 of 5 habits completed</p>
              </div>
              <span id="habit-progress-pct" className="font-headline text-headline-md text-light-primary tabular-nums">60%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-light-surface-container">
              <div id="habit-progress-bar" className="h-3 rounded-full bg-light-primary transition-all duration-state-change" style={{ width: "60%" }}></div>
            </div>
          </article>

          <article className="lg:col-span-5 rounded-lg border border-light-outline-variant bg-light-secondary-container/45 p-gutter-lg shadow-sm flex items-center justify-between gap-4">
            <div>
              <span className="font-label text-label-md text-light-on-secondary-container">Current streak</span>
              <p className="mt-1 font-headline text-headline-lg text-light-on-surface tabular-nums">12 days</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">At least 3 habits daily</p>
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-light-surface-container-lowest text-light-primary">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">local_fire_department</span>
            </span>
          </article>
        </section>

        {/* Category Filter + Daily Habit Checklist */}
        <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 items-start">
          <article className="lg:col-span-7 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-4">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Daily checklist</h2>
              <div className="flex flex-wrap gap-1.5">
                <button type="button" onClick={(e) => { filterHabits('All', e.currentTarget) }} className="cat-filter rounded-full bg-light-secondary-container px-3 py-1 font-label text-label-md text-light-on-secondary-container">All</button>
                <button type="button" onClick={(e) => { filterHabits('Mindfulness', e.currentTarget) }} className="cat-filter rounded-full border border-light-outline-variant px-3 py-1 font-label text-label-md text-light-on-surface-variant hover:border-light-primary">Mindfulness</button>
                <button type="button" onClick={(e) => { filterHabits('Health', e.currentTarget) }} className="cat-filter rounded-full border border-light-outline-variant px-3 py-1 font-label text-label-md text-light-on-surface-variant hover:border-light-primary">Health</button>
                <button type="button" onClick={(e) => { filterHabits('Personal', e.currentTarget) }} className="cat-filter rounded-full border border-light-outline-variant px-3 py-1 font-label text-label-md text-light-on-surface-variant hover:border-light-primary">Personal</button>
                <button type="button" onClick={(e) => { filterHabits('Productivity', e.currentTarget) }} className="cat-filter rounded-full border border-light-outline-variant px-3 py-1 font-label text-label-md text-light-on-surface-variant hover:border-light-primary">Productivity</button>
              </div>
            </header>

            <div id="habit-list" className="flex flex-col gap-2.5">
              <label data-category="Mindfulness" className="habit-row flex cursor-pointer items-center justify-between rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3.5 transition-colors duration-state-change hover:bg-light-surface-container-low">
                <span className="flex items-center gap-3">
                  <input type="checkbox" checked onchange="recalcHabits()" className="habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                  <span className="flex flex-col">
                    <span className="habit-title font-body text-body-md text-light-on-surface-variant line-through">Meditation (10 minutes)</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">Mindfulness</span>
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">12d streak</span>
              </label>

              <label data-category="Health" className="habit-row flex cursor-pointer items-center justify-between rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3.5 transition-colors duration-state-change hover:bg-light-surface-container-low">
                <span className="flex items-center gap-3">
                  <input type="checkbox" checked onchange="recalcHabits()" className="habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                  <span className="flex flex-col">
                    <span className="habit-title font-body text-body-md text-light-on-surface-variant line-through">Drinking Water (2,000 ml)</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">Health</span>
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">8d streak</span>
              </label>

              <label data-category="Health" className="habit-row flex cursor-pointer items-center justify-between rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3.5 transition-colors duration-state-change hover:bg-light-surface-container-low">
                <span className="flex items-center gap-3">
                  <input type="checkbox" checked onchange="recalcHabits()" className="habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                  <span className="flex flex-col">
                    <span className="habit-title font-body text-body-md text-light-on-surface-variant line-through">Exercise (30 min walk)</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">Health</span>
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">5d streak</span>
              </label>

              <label data-category="Personal" className="habit-row flex cursor-pointer items-center justify-between rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3.5 transition-colors duration-state-change hover:bg-light-surface-container-low">
                <span className="flex items-center gap-3">
                  <input type="checkbox" onchange="recalcHabits()" className="habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                  <span className="flex flex-col">
                    <span className="habit-title font-body text-body-md text-light-on-surface">Reading (15 pages)</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">Personal</span>
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">4d streak</span>
              </label>

              <label data-category="Productivity" className="habit-row flex cursor-pointer items-center justify-between rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3.5 transition-colors duration-state-change hover:bg-light-surface-container-low">
                <span className="flex items-center gap-3">
                  <input type="checkbox" onchange="recalcHabits()" className="habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                  <span className="flex flex-col">
                    <span className="habit-title font-body text-body-md text-light-on-surface">Screen-free evening</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant">Productivity</span>
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">3d streak</span>
              </label>
            </div>
          </article>

          {/* Weekly Consistency Chart */}
          <article className="lg:col-span-5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between">
            <header className="mb-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Weekly consistency</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">Habits completed per day</p>
            </header>
            <svg viewBox="0 0 360 170" className="w-full h-44" role="img" aria-label="Weekly habit consistency bar chart">
              <line x1="20" y1="140" x2="340" y2="140" stroke="#D9D8D3" stroke-width="1"></line>
              <rect x="30" y="50" width="26" height="90" rx="6" fill="#82977B"></rect>
              <rect x="75" y="30" width="26" height="110" rx="6" fill="#82977B"></rect>
              <rect x="120" y="70" width="26" height="70" rx="6" fill="#82977B"></rect>
              <rect x="165" y="30" width="26" height="110" rx="6" fill="#82977B"></rect>
              <rect x="210" y="50" width="26" height="90" rx="6" fill="#82977B"></rect>
              <rect x="255" y="30" width="26" height="110" rx="6" fill="#82977B"></rect>
              <rect x="300" y="70" width="26" height="70" rx="6" fill="#50644B"></rect>
              <text x="43" y="158" text-anchor="middle" fill="#444841" font-size="11">T</text>
              <text x="88" y="158" text-anchor="middle" fill="#444841" font-size="11">W</text>
              <text x="133" y="158" text-anchor="middle" fill="#444841" font-size="11">T</text>
              <text x="178" y="158" text-anchor="middle" fill="#444841" font-size="11">F</text>
              <text x="223" y="158" text-anchor="middle" fill="#444841" font-size="11">S</text>
              <text x="268" y="158" text-anchor="middle" fill="#444841" font-size="11">S</text>
              <text x="313" y="158" text-anchor="middle" fill="#292B29" font-weight="600" font-size="11">M</text>
            </svg>
            <p className="mt-2 font-body text-body-sm text-light-on-surface-variant">Average 4.1 habits per day this week.</p>
          </article>
        </section>
      
    </>
  )
}
