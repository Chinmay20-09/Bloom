export default function Insights() {
  return (
    <>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">Insights</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">Meaningful patterns from your reflections and daily rhythms.</p>
          </div>
          <div className="inline-flex rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-1">
            <button type="button" onClick={(e) => { setPeriod('This Week', e.currentTarget) }} className="period-btn rounded-sm bg-light-primary px-3 py-1.5 font-label text-label-md text-light-on-primary">Weekly</button>
            <button type="button" onClick={(e) => { setPeriod('Last 30 Days', e.currentTarget) }} className="period-btn rounded-sm px-3 py-1.5 font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface">Monthly</button>
          </div>
        </div>

        {/* Personal Progress Highlights */}
        <section className="grid grid-cols-1 gap-gutter-md md:grid-cols-3 items-stretch">
          <article className="rounded-lg border border-light-outline-variant bg-light-secondary-container/45 p-gutter-lg shadow-sm flex flex-col justify-between gap-2">
            <span className="font-label text-label-md text-light-on-secondary-container">Sleep & Mood</span>
            <p className="font-title text-title-md text-light-on-surface text-pretty">You feel noticeably calmer on mornings after 7.5+ hours of sleep.</p>
          </article>
          <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between gap-2">
            <span className="font-label text-label-md text-light-primary">Habit anchor</span>
            <p className="font-title text-title-md text-light-on-surface text-pretty">Morning meditation has been your steadiest habit for 12 days.</p>
          </article>
          <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant">Reflection rhythm</span>
            <p className="font-title text-title-md text-light-on-surface text-pretty">You wrote 5 journal entries this week, mostly in the evening.</p>
          </article>
        </section>

        {/* Mood Trends & Habit Consistency */}
        <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 items-stretch">
          <article className="lg:col-span-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between">
            <header className="mb-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Mood trend summary</h2>
              <p id="insights-period-label" className="font-body text-body-sm text-light-on-surface-variant">This Week · 70% Calm or Happy</p>
            </header>
            <svg viewBox="0 0 440 150" className="w-full h-40" role="img" aria-label="Mood trend summary">
              <line x1="20" y1="125" x2="420" y2="125" stroke="#E9E8E5" stroke-width="1"></line>
              <path d="M 30 70 L 95 55 L 160 80 L 225 50 L 290 35 L 355 48 L 415 55" fill="none" stroke="#50644B" stroke-width="2.5" stroke-linecap="round"></path>
              <circle cx="30" cy="70" r="4" fill="#50644B"></circle>
              <circle cx="95" cy="55" r="4" fill="#50644B"></circle>
              <circle cx="160" cy="80" r="4" fill="#50644B"></circle>
              <circle cx="225" cy="50" r="4" fill="#50644B"></circle>
              <circle cx="290" cy="35" r="4" fill="#50644B"></circle>
              <circle cx="355" cy="48" r="4" fill="#50644B"></circle>
              <circle cx="415" cy="55" r="4" fill="#50644B"></circle>
              <text x="30" y="144" text-anchor="middle" fill="#444841" font-size="11">T</text>
              <text x="95" y="144" text-anchor="middle" fill="#444841" font-size="11">W</text>
              <text x="160" y="144" text-anchor="middle" fill="#444841" font-size="11">T</text>
              <text x="225" y="144" text-anchor="middle" fill="#444841" font-size="11">F</text>
              <text x="290" y="144" text-anchor="middle" fill="#444841" font-size="11">S</text>
              <text x="355" y="144" text-anchor="middle" fill="#444841" font-size="11">S</text>
              <text x="415" y="144" text-anchor="middle" fill="#292B29" font-weight="600" font-size="11">M</text>
            </svg>
          </article>

          <article className="lg:col-span-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between">
            <header className="mb-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Habit consistency</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">Completion rate by routine</p>
            </header>
            <div className="flex flex-col gap-3.5">
              <div>
                <div className="mb-1 flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface">Morning meditation</span>
                  <span className="font-mono text-light-primary tabular-nums">92%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-light-surface-container">
                  <div className="h-2 rounded-full bg-light-primary" style={{ width: "92%" }}></div>
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface">Drinking water (2L)</span>
                  <span className="font-mono text-light-primary tabular-nums">80%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-light-surface-container">
                  <div className="h-2 rounded-full bg-sage" style={{ width: "80%" }}></div>
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface">Outdoor walk</span>
                  <span className="font-mono text-light-on-surface-variant tabular-nums">71%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-light-surface-container">
                  <div className="h-2 rounded-full bg-light-secondary" style={{ width: "71%" }}></div>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Sleep Patterns & Journal Activity Frequency */}
        <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 items-stretch">
          <article className="lg:col-span-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between">
            <header className="mb-3">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Sleep patterns</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">Average 7h 38m per night · Bedtime around 11:15 PM</p>
            </header>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="min-w-0 rounded-md bg-light-surface-container-low p-3">
                <span className="font-label text-label-sm text-light-on-surface-variant">Average</span>
                <p className="mt-1 font-headline text-headline-sm text-light-on-surface tabular-nums">7h 38m</p>
              </div>
              <div className="min-w-0 rounded-md bg-light-surface-container-low p-3">
                <span className="font-label text-label-sm text-light-on-surface-variant">Best night</span>
                <p className="mt-1 font-headline text-headline-sm text-light-primary tabular-nums">8h 20m</p>
              </div>
              <div className="min-w-0 rounded-md bg-light-surface-container-low p-3">
                <span className="font-label text-label-sm text-light-on-surface-variant">Consistent</span>
                <p className="mt-1 font-headline text-headline-sm text-light-on-surface tabular-nums">86%</p>
              </div>
            </div>
          </article>

          <article className="lg:col-span-6 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between">
            <header className="mb-3">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Journal activity frequency</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">14 entries written this month · Most common tag: Gratitude</p>
            </header>
            <div className="grid grid-cols-7 gap-2 pt-2 text-center">
              <div className="rounded-md bg-light-primary/15 p-2.5"><span className="block font-mono text-mono-sm text-light-on-surface">M</span><span className="mt-1 block font-label text-label-sm text-light-on-surface">2</span></div>
              <div className="rounded-md bg-light-primary/10 p-2.5"><span className="block font-mono text-mono-sm text-light-on-surface">T</span><span className="mt-1 block font-label text-label-sm text-light-on-surface">1</span></div>
              <div className="rounded-md bg-light-primary/15 p-2.5"><span className="block font-mono text-mono-sm text-light-on-surface">W</span><span className="mt-1 block font-label text-label-sm text-light-on-surface">2</span></div>
              <div className="rounded-md bg-light-surface-container-low p-2.5"><span className="block font-mono text-mono-sm text-light-on-surface">T</span><span className="mt-1 block font-label text-label-sm text-light-on-surface-variant">0</span></div>
              <div className="rounded-md bg-light-primary/25 p-2.5"><span className="block font-mono text-mono-sm text-light-on-surface">F</span><span className="mt-1 block font-label text-label-sm text-light-on-surface">3</span></div>
              <div className="rounded-md bg-light-primary/25 p-2.5"><span className="block font-mono text-mono-sm text-light-on-surface">S</span><span className="mt-1 block font-label text-label-sm text-light-on-surface">3</span></div>
              <div className="rounded-md bg-light-primary/25 p-2.5"><span className="block font-mono text-mono-sm text-light-on-surface">S</span><span className="mt-1 block font-label text-label-sm text-light-on-surface">3</span></div>
            </div>
          </article>
        </section>
      
    </>
  )
}
