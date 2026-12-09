export default function Wellness() {
  return (
    <>

        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Wellness Tracker</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Care for your body gently through rest, hydration, and movement.</p>
        </div>

        {/* Daily Wellness Balance Summary */}
        <section className="rounded-lg border border-light-outline-variant bg-light-secondary-container/45 p-gutter-lg shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-secondary-container">Daily wellness balance</span>
            <h2 className="font-headline text-headline-md text-light-on-surface">82% of today's gentle goals met</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">Restful sleep and a morning walk set a steady foundation.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-headline-lg text-light-primary tabular-nums">82%</span>
          </div>
        </section>

        {/* Sleep, Water Intake, Physical Activity Cards with Simple Input Forms */}
        <section className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3 items-stretch">
          {/* Sleep Tracking Card */}
          <article className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm gap-5">
            <div>
              <header className="mb-3 flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-light-on-surface">Sleep</h2>
                <span className="material-symbols-outlined text-[22px] text-light-secondary" aria-hidden="true">bedtime</span>
              </header>
              <p id="sleep-display" className="font-headline text-display-lg-mobile text-light-on-surface tabular-nums">7h 45m</p>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">11:15 PM — 7:00 AM · Restful</p>
            </div>

            <form onsubmit="event.preventDefault(); logSleep();" className="flex flex-col gap-3 border-t border-light-outline-variant pt-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-light-on-surface">Log hours slept</span>
                <input id="sleep-input" type="number" step="0.25" min="1" max="16" value="7.75" className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" />
              </label>
              <button type="submit" className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Update Sleep</button>
            </form>
          </article>

          {/* Water Intake Tracker Card */}
          <article className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm gap-5">
            <div>
              <header className="mb-3 flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-light-on-surface">Water intake</h2>
                <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">water_drop</span>
              </header>
              <p id="water-display" className="font-headline text-display-lg-mobile text-light-on-surface tabular-nums">1,500 ml</p>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant tabular-nums">Goal: 2,200 ml</p>
              <div className="mt-3 h-2.5 w-full rounded-full bg-light-surface-container">
                <div id="water-bar" className="h-2.5 rounded-full bg-light-primary transition-all duration-state-change" style={{ width: "68%" }}></div>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-light-outline-variant pt-4">
              <span className="font-label text-label-md text-light-on-surface">Quick add</span>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={(e) => { addWater(250) }} className="rounded-md bg-light-primary px-3 py-2 font-label text-label-lg text-light-on-primary hover:bg-light-on-primary-container tabular-nums">+ 250 ml</button>
                <button type="button" onClick={(e) => { addWater(500) }} className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low tabular-nums">+ 500 ml</button>
              </div>
            </div>
          </article>

          {/* Physical Activity Tracker Card */}
          <article className="flex flex-col justify-between rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm gap-5">
            <div>
              <header className="mb-3 flex items-center justify-between">
                <h2 className="font-headline text-headline-sm text-light-on-surface">Physical activity</h2>
                <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">directions_walk</span>
              </header>
              <p id="activity-display" className="font-headline text-display-lg-mobile text-light-on-surface tabular-nums">35 min</p>
              <p id="activity-type-display" className="mt-1 font-body text-body-sm text-light-on-surface-variant">Morning walk · Gentle pace</p>
            </div>

            <form onsubmit="event.preventDefault(); logActivity();" className="flex flex-col gap-3 border-t border-light-outline-variant pt-4">
              <div className="grid grid-cols-2 gap-2">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Activity</span>
                  <input id="activity-name" type="text" value="Yoga" className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-on-surface">Minutes</span>
                  <input id="activity-mins" type="number" min="5" max="240" value="20" className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-3 py-2 text-body-sm text-light-on-surface tabular-nums focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" />
                </label>
              </div>
              <button type="submit" className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Log Activity</button>
            </form>
          </article>
        </section>

        {/* Weekly & Monthly Progress Visualizations */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm">
          <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">Sleep & movement rhythm</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">7-day overview of rest and active minutes</p>
            </div>
            <div className="flex items-center gap-4 font-label text-label-sm text-light-on-surface-variant">
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-light-secondary"></span>Sleep (hrs)</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-light-primary"></span>Activity (min)</span>
            </div>
          </header>

          <svg viewBox="0 0 640 175" className="w-full h-44" role="img" aria-label="Weekly sleep and physical activity chart">
            <line x1="30" y1="145" x2="610" y2="145" stroke="#D9D8D3" stroke-width="1"></line>
            <rect x="55" y="45" width="22" height="100" rx="5" fill="#DCD8EA"></rect>
            <rect x="81" y="85" width="22" height="60" rx="5" fill="#82977B"></rect>
            <rect x="135" y="38" width="22" height="107" rx="5" fill="#DCD8EA"></rect>
            <rect x="161" y="75" width="22" height="70" rx="5" fill="#82977B"></rect>
            <rect x="215" y="55" width="22" height="90" rx="5" fill="#DCD8EA"></rect>
            <rect x="241" y="95" width="22" height="50" rx="5" fill="#82977B"></rect>
            <rect x="295" y="42" width="22" height="103" rx="5" fill="#DCD8EA"></rect>
            <rect x="321" y="65" width="22" height="80" rx="5" fill="#82977B"></rect>
            <rect x="375" y="30" width="22" height="115" rx="5" fill="#DCD8EA"></rect>
            <rect x="401" y="55" width="22" height="90" rx="5" fill="#82977B"></rect>
            <rect x="455" y="36" width="22" height="109" rx="5" fill="#DCD8EA"></rect>
            <rect x="481" y="70" width="22" height="75" rx="5" fill="#82977B"></rect>
            <rect x="535" y="40" width="22" height="105" rx="5" fill="#5F5D6C"></rect>
            <rect x="561" y="75" width="22" height="70" rx="5" fill="#50644B"></rect>
            <text x="79" y="164" text-anchor="middle" fill="#444841" font-size="11">Tue</text>
            <text x="159" y="164" text-anchor="middle" fill="#444841" font-size="11">Wed</text>
            <text x="239" y="164" text-anchor="middle" fill="#444841" font-size="11">Thu</text>
            <text x="319" y="164" text-anchor="middle" fill="#444841" font-size="11">Fri</text>
            <text x="399" y="164" text-anchor="middle" fill="#444841" font-size="11">Sat</text>
            <text x="479" y="164" text-anchor="middle" fill="#444841" font-size="11">Sun</text>
            <text x="559" y="164" text-anchor="middle" fill="#292B29" font-weight="600" font-size="11">Mon</text>
          </svg>
        </section>
      
    </>
  )
}
