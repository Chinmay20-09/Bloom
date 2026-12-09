export default function MoodTracker() {
  return (
    <>

        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Mood Tracker</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Notice emotional patterns gently over days and weeks.</p>
        </div>

        {/* Daily Mood Selection (7 Emotions) + Optional Notes */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">Today's check-in</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">Select the emotion that feels closest right now.</p>
            </div>
            <span id="mood-saved-tag" className="rounded-full bg-light-secondary-container px-3 py-1 font-label text-label-md text-light-on-secondary-container">Selected: Calm</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7" role="radiogroup" aria-label="Emotion categories">
            <button type="button" onClick={(e) => { pickEmotion(e.currentTarget, 'Happy') }} className="emotion-btn flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">sentiment_very_satisfied</span>
              <span className="font-label text-label-md">Happy</span>
            </button>
            <button type="button" onClick={(e) => { pickEmotion(e.currentTarget, 'Calm') }} aria-pressed="true" className="emotion-btn flex flex-col items-center gap-1.5 rounded-md border-2 border-light-primary bg-light-primary/10 px-3 py-3 text-light-primary transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">spa</span>
              <span className="font-label text-label-md">Calm</span>
            </button>
            <button type="button" onClick={(e) => { pickEmotion(e.currentTarget, 'Neutral') }} className="emotion-btn flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">sentiment_neutral</span>
              <span className="font-label text-label-md">Neutral</span>
            </button>
            <button type="button" onClick={(e) => { pickEmotion(e.currentTarget, 'Sad') }} className="emotion-btn flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">sentiment_dissatisfied</span>
              <span className="font-label text-label-md">Sad</span>
            </button>
            <button type="button" onClick={(e) => { pickEmotion(e.currentTarget, 'Anxious') }} className="emotion-btn flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">psychology</span>
              <span className="font-label text-label-md">Anxious</span>
            </button>
            <button type="button" onClick={(e) => { pickEmotion(e.currentTarget, 'Stressed') }} className="emotion-btn flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">bolt</span>
              <span className="font-label text-label-md">Stressed</span>
            </button>
            <button type="button" onClick={(e) => { pickEmotion(e.currentTarget, 'Angry') }} className="emotion-btn flex flex-col items-center gap-1.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-3 text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">mood_bad</span>
              <span className="font-label text-label-md">Angry</span>
            </button>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex-1 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Optional note</span>
              <input id="mood-note-input" type="text" placeholder="What's contributing to this feeling today?" className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" />
            </label>
            <button type="button" onClick={(e) => { saveMoodNote() }} data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center rounded-md bg-light-primary px-5 py-2.5 text-light-on-primary font-label transition-colors duration-state-change hover:bg-light-on-primary-container">
              <span data-design-text-token="label-lg">Log Mood</span>
            </button>
          </div>
        </section>

        {/* Weekly / Monthly Chart + Emotion Distribution */}
        <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 items-stretch">
          <article className="lg:col-span-7 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between">
            <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface">Mood patterns</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">Steady upward calm across December</p>
              </div>
              <div className="inline-flex rounded-md border border-light-outline-variant bg-light-surface-container-low p-1">
                <button type="button" onClick={(e) => { switchMoodChart('weekly', e.currentTarget) }} className="chart-tab rounded-sm bg-light-surface-container-lowest px-3 py-1 font-label text-label-md text-light-on-surface shadow-sm">Weekly</button>
                <button type="button" onClick={(e) => { switchMoodChart('monthly', e.currentTarget) }} className="chart-tab rounded-sm px-3 py-1 font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface">Monthly</button>
              </div>
            </header>

            <div id="chart-weekly" className="w-full">
              <svg viewBox="0 0 540 165" className="w-full h-44 overflow-visible" role="img" aria-label="Weekly mood chart">
                <line x1="36" y1="25" x2="520" y2="25" stroke="#E9E8E5" stroke-width="1"></line>
                <line x1="36" y1="65" x2="520" y2="65" stroke="#E9E8E5" stroke-width="1"></line>
                <line x1="36" y1="105" x2="520" y2="105" stroke="#E9E8E5" stroke-width="1"></line>
                <line x1="36" y1="140" x2="520" y2="140" stroke="#E9E8E5" stroke-width="1"></line>
                <path d="M 60 65 L 136 45 L 212 80 L 288 55 L 364 35 L 440 50 L 516 60" fill="none" stroke="#50644B" stroke-width="2.5" stroke-linecap="round"></path>
                <circle cx="60" cy="65" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="136" cy="45" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="212" cy="80" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="288" cy="55" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="364" cy="35" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="440" cy="50" r="4.5" fill="#FFFFFF" stroke="#50644B" stroke-width="2.5"></circle>
                <circle cx="516" cy="60" r="5" fill="#50644B" stroke="#FFFFFF" stroke-width="2"></circle>
                <text x="60" y="160" text-anchor="middle" fill="#444841" font-size="11">Tue</text>
                <text x="136" y="160" text-anchor="middle" fill="#444841" font-size="11">Wed</text>
                <text x="212" y="160" text-anchor="middle" fill="#444841" font-size="11">Thu</text>
                <text x="288" y="160" text-anchor="middle" fill="#444841" font-size="11">Fri</text>
                <text x="364" y="160" text-anchor="middle" fill="#444841" font-size="11">Sat</text>
                <text x="440" y="160" text-anchor="middle" fill="#444841" font-size="11">Sun</text>
                <text x="516" y="160" text-anchor="middle" fill="#292B29" font-weight="600" font-size="11">Mon</text>
              </svg>
            </div>

            <div id="chart-monthly" className="hidden w-full">
              <svg viewBox="0 0 540 165" className="w-full h-44 overflow-visible" role="img" aria-label="Monthly mood chart">
                <line x1="36" y1="25" x2="520" y2="25" stroke="#E9E8E5" stroke-width="1"></line>
                <line x1="36" y1="75" x2="520" y2="75" stroke="#E9E8E5" stroke-width="1"></line>
                <line x1="36" y1="125" x2="520" y2="125" stroke="#E9E8E5" stroke-width="1"></line>
                <path d="M 60 85 L 175 70 L 290 55 L 405 45 L 510 50" fill="none" stroke="#5F5D6C" stroke-width="2.5" stroke-linecap="round"></path>
                <circle cx="60" cy="85" r="4.5" fill="#FFFFFF" stroke="#5F5D6C" stroke-width="2.5"></circle>
                <circle cx="175" cy="70" r="4.5" fill="#FFFFFF" stroke="#5F5D6C" stroke-width="2.5"></circle>
                <circle cx="290" cy="55" r="4.5" fill="#FFFFFF" stroke="#5F5D6C" stroke-width="2.5"></circle>
                <circle cx="405" cy="45" r="4.5" fill="#FFFFFF" stroke="#5F5D6C" stroke-width="2.5"></circle>
                <circle cx="510" cy="50" r="5" fill="#5F5D6C" stroke="#FFFFFF" stroke-width="2"></circle>
                <text x="60" y="155" text-anchor="middle" fill="#444841" font-size="11">Wk 1</text>
                <text x="175" y="155" text-anchor="middle" fill="#444841" font-size="11">Wk 2</text>
                <text x="290" y="155" text-anchor="middle" fill="#444841" font-size="11">Wk 3</text>
                <text x="405" y="155" text-anchor="middle" fill="#444841" font-size="11">Wk 4</text>
                <text x="510" y="155" text-anchor="middle" fill="#292B29" font-weight="600" font-size="11">Now</text>
              </svg>
            </div>
          </article>

          {/* Emotion Distribution */}
          <article className="lg:col-span-5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between">
            <header className="mb-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Emotion distribution</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">Last 30 days of check-ins</p>
            </header>
            <div className="flex flex-col gap-3">
              <div>
                <div className="mb-1 flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface">Calm</span>
                  <span className="font-mono text-light-on-surface-variant tabular-nums">42%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-light-surface-container">
                  <div className="h-2 rounded-full bg-light-primary" style={{ width: "42%" }}></div>
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface">Happy</span>
                  <span className="font-mono text-light-on-surface-variant tabular-nums">28%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-light-surface-container">
                  <div className="h-2 rounded-full bg-sage" style={{ width: "28%" }}></div>
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface">Neutral</span>
                  <span className="font-mono text-light-on-surface-variant tabular-nums">18%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-light-surface-container">
                  <div className="h-2 rounded-full bg-light-secondary" style={{ width: "18%" }}></div>
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface">Anxious / Stressed</span>
                  <span className="font-mono text-light-on-surface-variant tabular-nums">12%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-light-surface-container">
                  <div className="h-2 rounded-full bg-light-tertiary" style={{ width: "12%" }}></div>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Mood History Calendar */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm">
          <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">Mood history calendar</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">December 2026</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 font-label text-label-sm text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-light-primary"></span>Calm / Happy</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-lavender"></span>Neutral</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-light-tertiary-container"></span>Low / Stressed</span>
            </div>
          </header>

          <div className="grid grid-cols-7 gap-2 text-center font-label text-label-md text-light-on-surface-variant mb-2">
            <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2 font-mono text-mono-sm">
            <div className="rounded-md border border-transparent p-1.5 sm:p-2 text-center text-light-on-surface-variant">29</div>
            <div className="rounded-md border border-transparent p-1.5 sm:p-2 text-center text-light-on-surface-variant">30</div>
            <div className="min-w-0 rounded-md border border-light-outline-variant bg-light-primary/10 p-1.5 sm:p-2 text-center"><span className="block text-light-on-surface">1</span><span className="hidden sm:block font-label text-label-sm text-light-primary">Calm</span><span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full bg-light-primary sm:hidden"></span></div>
            <div className="min-w-0 rounded-md border border-light-outline-variant bg-light-primary/15 p-1.5 sm:p-2 text-center"><span className="block text-light-on-surface">2</span><span className="hidden sm:block font-label text-label-sm text-light-primary">Happy</span><span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full bg-light-primary sm:hidden"></span></div>
            <div className="min-w-0 rounded-md border border-light-outline-variant bg-light-secondary-container/60 p-1.5 sm:p-2 text-center"><span className="block text-light-on-surface">3</span><span className="hidden sm:block font-label text-label-sm text-light-secondary">Neutral</span><span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full bg-light-secondary sm:hidden"></span></div>
            <div className="min-w-0 rounded-md border border-light-outline-variant bg-light-tertiary-container/40 p-1.5 sm:p-2 text-center"><span className="block text-light-on-surface">4</span><span className="hidden sm:block font-label text-label-sm text-light-tertiary">Stressed</span><span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full bg-light-tertiary sm:hidden"></span></div>
            <div className="min-w-0 rounded-md border border-light-outline-variant bg-light-primary/15 p-1.5 sm:p-2 text-center"><span className="block text-light-on-surface">5</span><span className="hidden sm:block font-label text-label-sm text-light-primary">Happy</span><span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full bg-light-primary sm:hidden"></span></div>
            <div className="min-w-0 rounded-md border border-light-outline-variant bg-light-primary/10 p-1.5 sm:p-2 text-center"><span className="block text-light-on-surface">6</span><span className="hidden sm:block font-label text-label-sm text-light-primary">Calm</span><span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full bg-light-primary sm:hidden"></span></div>
            <div className="min-w-0 rounded-md border-2 border-light-primary bg-light-primary/10 p-1.5 sm:p-2 text-center"><span className="block font-semibold text-light-primary">7</span><span className="hidden sm:block font-label text-label-sm text-light-primary">Calm</span><span className="mx-auto mt-1 block h-1.5 w-1.5 rounded-full bg-light-primary sm:hidden"></span></div>
          </div>
        </section>
      
    </>
  )
}
