export default function MyJournal() {
  return (
    <>

        {/* Page Header with Prominent New Entry Button */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">My Journal</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">A quiet space to untangle thoughts and notice what matters.</p>
          </div>
          <button type="button" onClick={(e) => { resetEditor() }} data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-2 rounded-md bg-light-primary px-5 py-2.5 text-light-on-primary font-label transition-colors duration-state-change hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>
            <span data-design-text-token="label-lg">New Entry</span>
          </button>
        </section>

        {/* Distraction-free Writing Workspace + Timeline & Calendar */}
        <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-12 items-start">
          {/* Writing Area (Left 8 cols) */}
          <section className="lg:col-span-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg lg:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
            {/* Date, Time & Mood Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-4">
              <div className="flex items-center gap-2 text-light-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">calendar_today</span>
                <span className="font-mono text-mono-sm">Mon, Dec 7, 2026 · 7:42 AM</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-label text-label-md text-light-on-surface-variant">Mood:</span>
                <select aria-label="Entry mood" className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-1 font-label text-label-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20">
                  <option value="Calm" selected>Calm</option>
                  <option value="Happy">Happy</option>
                  <option value="Neutral">Neutral</option>
                  <option value="Anxious">Anxious</option>
                  <option value="Sad">Sad</option>
                </select>
              </div>
            </div>

            {/* Journal Title */}
            <input id="journal-title" type="text" value="A quiet start to the week" placeholder="Give this reflection a title..." className="w-full border-0 bg-transparent p-0 font-headline text-headline-md text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:outline-none focus:ring-0" />

            {/* Subtle Rich-Text Formatting Bar */}
            <div className="flex flex-wrap items-center gap-1 rounded-md border border-light-outline-variant bg-light-surface-container-low p-1.5">
              <button type="button" aria-label="Bold" className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-light-on-surface-variant hover:bg-light-surface-container-lowest hover:text-light-on-surface">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">format_bold</span>
              </button>
              <button type="button" aria-label="Italic" className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-light-on-surface-variant hover:bg-light-surface-container-lowest hover:text-light-on-surface">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">format_italic</span>
              </button>
              <button type="button" aria-label="Bullet list" className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-light-on-surface-variant hover:bg-light-surface-container-lowest hover:text-light-on-surface">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">format_list_bulleted</span>
              </button>
              <button type="button" aria-label="Quote" className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-light-on-surface-variant hover:bg-light-surface-container-lowest hover:text-light-on-surface">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">format_quote</span>
              </button>
            </div>

            {/* Distraction-free Content Editor */}
            <textarea id="journal-body" rows="11" placeholder="Write freely..." className="w-full resize-none border-0 bg-transparent p-0 font-body text-body-lg text-light-on-surface leading-relaxed placeholder:text-light-on-surface-variant/60 focus:outline-none focus:ring-0">Woke up twenty minutes earlier than usual and sat by the window with warm tea before checking any notifications. There is something grounding about letting the morning arrive at its own pace.

I want to carry that same unhurried energy into today's design review—focusing on one conversation at a time instead of rushing through a checklist.</textarea>

            {/* Optional Tags */}
            <div className="flex flex-wrap items-center gap-2 border-t border-light-outline-variant pt-4">
              <span className="font-label text-label-md text-light-on-surface-variant mr-1">Tags:</span>
              <button type="button" onClick={(e) => { toggleTag(e.currentTarget) }} aria-pressed="true" data-component-id="chip-filter-selected" data-component-type="chip" data-component-variant="filter" className="inline-flex items-center rounded-full border border-light-secondary-container bg-light-secondary-container px-3 py-1 font-label text-label-md text-light-on-secondary-container transition-colors duration-state-change">
                <span data-design-text-token="label-md">Reflection</span>
              </button>
              <button type="button" onClick={(e) => { toggleTag(e.currentTarget) }} aria-pressed="false" data-component-id="chip-action" data-component-type="chip" data-component-variant="action" className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1 font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary">
                <span data-design-text-token="label-md">Personal</span>
              </button>
              <button type="button" onClick={(e) => { toggleTag(e.currentTarget) }} aria-pressed="false" data-component-id="chip-action" data-component-type="chip" data-component-variant="action" className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1 font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary">
                <span data-design-text-token="label-md">Gratitude</span>
              </button>
              <button type="button" onClick={(e) => { toggleTag(e.currentTarget) }} aria-pressed="false" data-component-id="chip-action" data-component-type="chip" data-component-variant="action" className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1 font-label text-label-md text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary">
                <span data-design-text-token="label-md">Work</span>
              </button>
            </div>

            {/* Save Draft & Save Entry Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span id="save-feedback" className="font-body text-body-sm text-light-on-surface-variant">Draft saved locally</span>
              <div className="flex items-center gap-3">
                <button type="button" onClick={(e) => { showSaved('Draft saved') }} data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 text-light-on-surface font-label transition-colors duration-state-change hover:bg-light-surface-container-low">
                  <span data-design-text-token="label-lg">Save Draft</span>
                </button>
                <button type="button" onClick={(e) => { showSaved('Entry published') }} data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center rounded-md bg-light-primary px-5 py-2 text-light-on-primary font-label transition-colors duration-state-change hover:bg-light-on-primary-container">
                  <span data-design-text-token="label-lg">Save Entry</span>
                </button>
              </div>
            </div>
          </section>

          {/* Right Column: Calendar & Searchable Timeline (4 cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
            {/* Mini Calendar View */}
            <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-sm">
              <header className="mb-3 flex items-center justify-between">
                <h2 className="font-title text-title-md text-light-on-surface">December 2026</h2>
                <div className="flex items-center gap-1">
                  <button type="button" aria-label="Previous month" className="inline-flex h-7 w-7 items-center justify-center rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chevron_left</span>
                  </button>
                  <button type="button" aria-label="Next month" className="inline-flex h-7 w-7 items-center justify-center rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chevron_right</span>
                  </button>
                </div>
              </header>
              <div className="grid grid-cols-7 gap-1 text-center font-label text-label-sm text-light-on-surface-variant mb-1.5">
                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center font-mono text-mono-sm">
                <span className="py-1.5 text-light-on-surface-variant">29</span>
                <span className="py-1.5 text-light-on-surface-variant">30</span>
                <button type="button" className="rounded-md py-1.5 text-light-on-surface hover:bg-light-surface-container-low">1</button>
                <button type="button" className="rounded-md py-1.5 text-light-on-surface hover:bg-light-surface-container-low">2</button>
                <button type="button" className="rounded-md py-1.5 bg-light-secondary-container/60 text-light-on-secondary-container font-medium">3</button>
                <button type="button" className="rounded-md py-1.5 text-light-on-surface hover:bg-light-surface-container-low">4</button>
                <button type="button" className="rounded-md py-1.5 bg-light-secondary-container/60 text-light-on-secondary-container font-medium">5</button>
                <button type="button" className="rounded-md py-1.5 bg-light-secondary-container/60 text-light-on-secondary-container font-medium">6</button>
                <button type="button" className="rounded-md py-1.5 bg-light-primary text-light-on-primary font-medium">7</button>
                <button type="button" className="rounded-md py-1.5 text-light-on-surface hover:bg-light-surface-container-low">8</button>
                <button type="button" className="rounded-md py-1.5 text-light-on-surface hover:bg-light-surface-container-low">9</button>
                <button type="button" className="rounded-md py-1.5 text-light-on-surface hover:bg-light-surface-container-low">10</button>
                <button type="button" className="rounded-md py-1.5 text-light-on-surface hover:bg-light-surface-container-low">11</button>
                <button type="button" className="rounded-md py-1.5 text-light-on-surface hover:bg-light-surface-container-low">12</button>
              </div>
            </article>

            {/* Searchable Timeline */}
            <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md shadow-sm flex flex-col gap-3">
              <header className="flex items-center justify-between">
                <h2 className="font-title text-title-md text-light-on-surface">Previous entries</h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">14 total</span>
              </header>
              <label className="relative flex items-center">
                <span className="material-symbols-outlined pointer-events-none absolute left-3 text-[16px] text-light-on-surface-variant" aria-hidden="true">search</span>
                <input type="search" oninput="filterEntries(this.value)" placeholder="Filter timeline..." className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low py-2 pl-9 pr-3 text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" />
              </label>

              <div id="timeline-list" className="flex flex-col gap-2">
                <button type="button" onClick={(e) => { loadEntry('Sunday evening reset', 'Slow dinner, chamomile tea, and leaving my phone in the hallway before nine made the whole evening feel spacious.') }} className="timeline-item text-left rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3 transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-bright">
                  <div className="flex items-center justify-between text-label-sm text-light-on-surface-variant mb-1">
                    <span className="font-mono">Dec 6</span>
                    <span>Gratitude</span>
                  </div>
                  <p className="font-title text-label-lg text-light-on-surface">Sunday evening reset</p>
                </button>
                <button type="button" onClick={(e) => { loadEntry('Morning walk by the park', 'The air was crisp and quiet. Noticed how much clearer my thoughts feel when I move before opening my laptop.') }} className="timeline-item text-left rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3 transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-bright">
                  <div className="flex items-center justify-between text-label-sm text-light-on-surface-variant mb-1">
                    <span className="font-mono">Dec 5</span>
                    <span>Personal</span>
                  </div>
                  <p className="font-title text-label-lg text-light-on-surface">Morning walk by the park</p>
                </button>
                <button type="button" onClick={(e) => { loadEntry('Setting gentler boundaries', 'Wrapped up the sprint review without rushing into next week\'s tasks. Learning to leave work at the desk.') }} className="timeline-item text-left rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3 transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-bright">
                  <div className="flex items-center justify-between text-label-sm text-light-on-surface-variant mb-1">
                    <span className="font-mono">Dec 3</span>
                    <span>Work</span>
                  </div>
                  <p className="font-title text-label-lg text-light-on-surface">Setting gentler boundaries</p>
                </button>
              </div>
            </article>
          </aside>
        </div>
      
    </>
  )
}
