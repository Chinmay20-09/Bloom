export default function Overview() {
  return (
    <>

        {/* Welcome Header */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">Good morning, Alex</h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">Take a moment for yourself today.</p>
          </div>
          <a href="../journal/Journal.html" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-2 rounded-md bg-light-primary px-5 py-2.5 text-light-on-primary font-label transition-colors duration-state-change hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">edit_note</span>
            <span data-design-text-token="label-lg">New Entry</span>
          </a>
        </section>

        {/* Daily Mood Check-in + Daily Journal Prompt */}
        <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 items-stretch">
          {/* Daily Mood Check-in Card */}
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm">
            <header className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-surface">How are you feeling this morning?</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant">Check in with yourself — no judgment, just noticing.</p>
              </div>
              <span id="mood-status-badge" className="rounded-full bg-light-secondary-container px-3 py-1 font-label text-label-md text-light-on-secondary-container">Calm</span>
            </header>

            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5" role="radiogroup" aria-label="Daily mood check-in">
              <button type="button" onClick={(e) => { selectMood(e.currentTarget, 'Happy') }} className="mood-pill flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">sentiment_very_satisfied</span>
                <span className="font-label text-label-md">Happy</span>
              </button>
              <button type="button" onClick={(e) => { selectMood(e.currentTarget, 'Calm') }} aria-pressed="true" className="mood-pill flex flex-col items-center gap-1.5 rounded-md border-2 border-light-primary bg-light-primary/10 px-3 py-3 text-light-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">spa</span>
                <span className="font-label text-label-md">Calm</span>
              </button>
              <button type="button" onClick={(e) => { selectMood(e.currentTarget, 'Neutral') }} className="mood-pill flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">sentiment_neutral</span>
                <span className="font-label text-label-md">Neutral</span>
              </button>
              <button type="button" onClick={(e) => { selectMood(e.currentTarget, 'Anxious') }} className="mood-pill flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">psychology</span>
                <span className="font-label text-label-md">Anxious</span>
              </button>
              <button type="button" onClick={(e) => { selectMood(e.currentTarget, 'Sad') }} className="mood-pill flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">sentiment_dissatisfied</span>
                <span className="font-label text-label-md">Sad</span>
              </button>
            </div>
          </article>

          {/* Daily Journal Prompt Card */}
          <article data-component-id="card-action" data-component-type="card" data-component-variant="action" className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-secondary-container/45 p-gutter-lg shadow-sm">
            <header className="mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-secondary" aria-hidden="true">auto_awesome</span>
              <h2 data-design-text-token="title-md" className="font-title text-title-md text-light-on-surface">Daily journal prompt</h2>
            </header>
            <div className="mb-5">
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface text-pretty">“What small, quiet moment brought you a sense of ease over the weekend?”</p>
            </div>
            <footer className="flex items-center justify-between gap-3">
              <span className="font-body text-body-sm text-light-on-surface-variant">3 min reflection</span>
              <a href="../journal/Journal.html" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-2 rounded-md bg-light-primary px-4 py-2 text-light-on-primary font-label transition-colors duration-state-change hover:bg-light-on-primary-container">
                <span data-design-text-token="label-lg">Write response</span>
              </a>
            </footer>
          </article>
        </section>

        {/* Today's Wellness Summary (4 metric cards) */}
        <section aria-label="Today's wellness summary" className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 xl:grid-cols-4 items-stretch">
          <a href="../wellness/WellnessTracker.html" className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-sm transition-colors duration-state-change hover:border-light-primary">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">Sleep duration</span>
              <span className="material-symbols-outlined text-[20px] text-light-secondary" aria-hidden="true">bedtime</span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">7h 45m</span>
              <span className="font-body text-body-sm text-light-primary">Restful</span>
            </div>
          </a>

          <a href="../wellness/WellnessTracker.html" className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-sm transition-colors duration-state-change hover:border-light-primary">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">Water intake</span>
              <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">water_drop</span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">1,500 ml</span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">of 2,200 ml</span>
            </div>
          </a>

          <a href="../wellness/WellnessTracker.html" className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-sm transition-colors duration-state-change hover:border-light-primary">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">Physical activity</span>
              <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">directions_walk</span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-headline text-headline-md text-light-on-surface tabular-nums">35 min</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Morning walk</span>
            </div>
          </a>

          <a href="../habits/HabitTracker.html" className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-sm transition-colors duration-state-change hover:border-light-primary">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">Completed habits</span>
              <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">check_circle</span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span id="overview-habit-count" className="font-headline text-headline-md text-light-on-surface tabular-nums">3 / 5</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Today</span>
            </div>
          </a>
        </section>

        {/* Habit Checklist + Weekly Mood Trend Chart */}
        <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 items-stretch">
          {/* Habit Checklist */}
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm">
            <div>
              <header className="mb-4 flex items-center justify-between">
                <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-surface">Today's habits</h2>
                <a href="../habits/HabitTracker.html" className="font-label text-label-md text-light-primary hover:underline">View all</a>
              </header>
              <div className="flex flex-col gap-2">
                <label className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 transition-colors duration-state-change hover:bg-light-surface-container-low">
                  <span className="flex items-center gap-3">
                    <input type="checkbox" checked onchange="updateHabitCount()" className="overview-habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                    <span className="font-body text-body-md text-light-on-surface-variant line-through">Morning meditation (10m)</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">12d</span>
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 transition-colors duration-state-change hover:bg-light-surface-container-low">
                  <span className="flex items-center gap-3">
                    <input type="checkbox" checked onchange="updateHabitCount()" className="overview-habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                    <span className="font-body text-body-md text-light-on-surface-variant line-through">Drink 2L water</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">8d</span>
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 transition-colors duration-state-change hover:bg-light-surface-container-low">
                  <span className="flex items-center gap-3">
                    <input type="checkbox" checked onchange="updateHabitCount()" className="overview-habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                    <span className="font-body text-body-md text-light-on-surface-variant line-through">20 min outdoor walk</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary tabular-nums">5d</span>
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 transition-colors duration-state-change hover:bg-light-surface-container-low">
                  <span className="flex items-center gap-3">
                    <input type="checkbox" onchange="updateHabitCount()" className="overview-habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                    <span className="font-body text-body-md text-light-on-surface">Read 15 pages</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">4d</span>
                </label>
                <label className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 transition-colors duration-state-change hover:bg-light-surface-container-low">
                  <span className="flex items-center gap-3">
                    <input type="checkbox" onchange="updateHabitCount()" className="overview-habit-cb h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
                    <span className="font-body text-body-md text-light-on-surface">Screen-free wind down</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">3d</span>
                </label>
              </div>
            </div>
          </article>

          {/* Weekly Mood Trend Chart */}
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm">
            <header className="mb-4 flex items-center justify-between">
              <div>
                <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-light-on-surface">Weekly mood trend</h2>
                <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant text-balance">Mostly calm & steady over the last 7 days</p>
              </div>
              <a href="../mood-tracker/MoodTracker.html" className="font-label text-label-md text-light-primary hover:underline">Explore moods</a>
            </header>

            <div className="w-full pt-2">
              <svg viewBox="0 0 560 170" className="w-full h-44 overflow-visible" role="img" aria-label="Weekly mood trend line chart from Tuesday to Monday">
                {/* Subtle horizontal guide lines */}
                <line x1="36" y1="25" x2="536" y2="25" stroke="#E9E8E5" stroke-width="1"></line>
                <line x1="36" y1="65" x2="536" y2="65" stroke="#E9E8E5" stroke-width="1"></line>
                <line x1="36" y1="105" x2="536" y2="105" stroke="#E9E8E5" stroke-width="1"></line>
                <line x1="36" y1="145" x2="536" y2="145" stroke="#E9E8E5" stroke-width="1"></line>
                {/* Y-axis mood labels */}
                <text x="0" y="29" fill="#444841" font-size="11" font-family="Instrument Sans">Happy</text>
                <text x="0" y="69" fill="#444841" font-size="11" font-family="Instrument Sans">Calm</text>
                <text x="0" y="109" fill="#444841" font-size="11" font-family="Instrument Sans">Neutral</text>
                <text x="0" y="149" fill="#444841" font-size="11" font-family="Instrument Sans">Low</text>
                {/* Soft area fill */}
                <path d="M 66 65 L 144 45 L 222 80 L 300 60 L 378 35 L 456 50 L 530 60 L 530 145 L 66 145 Z" fill="#82977B" opacity="0.14"></path>
                {/* Smooth trend line */}
                <path d="M 66 65 L 144 45 L 222 80 L 300 60 L 378 35 L 456 50 L 530 60" fill="none" stroke="#50644B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path>
                {/* Data points */}
                <circle cx="66" cy="65" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="144" cy="45" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="222" cy="80" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="300" cy="60" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="378" cy="35" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="456" cy="50" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="530" cy="60" r="5.5" fill="#50644B" stroke="#FFFFFF" stroke-width="2"></circle>
                {/* X-axis day labels */}
                <text x="66" y="166" text-anchor="middle" fill="#444841" font-size="11" font-family="Instrument Sans">Tue</text>
                <text x="144" y="166" text-anchor="middle" fill="#444841" font-size="11" font-family="Instrument Sans">Wed</text>
                <text x="222" y="166" text-anchor="middle" fill="#444841" font-size="11" font-family="Instrument Sans">Thu</text>
                <text x="300" y="166" text-anchor="middle" fill="#444841" font-size="11" font-family="Instrument Sans">Fri</text>
                <text x="378" y="166" text-anchor="middle" fill="#444841" font-size="11" font-family="Instrument Sans">Sat</text>
                <text x="456" y="166" text-anchor="middle" fill="#444841" font-size="11" font-family="Instrument Sans">Sun</text>
                <text x="530" y="166" text-anchor="middle" fill="#292B29" font-weight="600" font-size="11" font-family="Instrument Sans">Mon</text>
              </svg>
            </div>
          </article>
        </section>

        {/* Recent Journal Entries */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Recent journal entries</h2>
            <a href="../journal/Journal.html" className="font-label text-label-md text-light-primary hover:underline">Open journal</a>
          </div>
          <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3 items-stretch">
            <a href="../journal/Journal.html" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-bright">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">Dec 6 · 8:45 PM</span>
                  <span className="rounded-full bg-light-secondary-container px-2.5 py-0.5 font-label text-label-sm text-light-on-secondary-container">Gratitude</span>
                </div>
                <h3 data-design-text-token="title-md" className="mb-1.5 font-title text-title-md text-light-on-surface">Sunday evening reset</h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">Slow dinner, chamomile tea, and leaving my phone in the hallway before nine made the whole evening feel spacious.</p>
              </div>
            </a>

            <a href="../journal/Journal.html" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-bright">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">Dec 5 · 10:15 AM</span>
                  <span className="rounded-full bg-light-surface-variant px-2.5 py-0.5 font-label text-label-sm text-light-on-surface-variant">Personal</span>
                </div>
                <h3 data-design-text-token="title-md" className="mb-1.5 font-title text-title-md text-light-on-surface">Morning walk by the park</h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">The air was crisp and quiet. Noticed how much clearer my thoughts feel when I move before opening my laptop.</p>
              </div>
            </a>

            <a href="../journal/Journal.html" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-bright">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">Dec 3 · 6:30 PM</span>
                  <span className="rounded-full bg-light-surface-variant px-2.5 py-0.5 font-label text-label-sm text-light-on-surface-variant">Work</span>
                </div>
                <h3 data-design-text-token="title-md" className="mb-1.5 font-title text-title-md text-light-on-surface">Setting gentler boundaries</h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">Wrapped up the sprint review without rushing into next week's tasks. Learning to leave work at the desk.</p>
              </div>
            </a>
          </div>
        </section>
      
    </>
  )
}
