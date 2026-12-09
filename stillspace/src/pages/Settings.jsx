export default function Settings() {
  return (
    <>

        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">Settings</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Manage your profile, privacy, reminders, and sanctuary preferences.</p>
        </div>

        {/* Personal Profile Management */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div className="flex items-center gap-4">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCAcO_k6mMrXuJCrC1pIMk-fJ44sVwRunRqz7l1WkajYJER5KvJl16oaWe-Iqp5lUVeqdY2oWxw0xPHR4Ygh5RD83pU318dSdQSwkTKlXQZvlN_DrBtN2rloJ_fJGcpP6rO24eifioBQHl-FJW6ExMFEMSjwalD_B11t2at6sJtq_tNnJm08hEvGrFOuMKr_64Zf0asxe5I2hHnXTf_Lp1zvpkhGm8yR8RrkltQByDF_2cx3w" alt="Alex Rivera" className="h-14 w-14 rounded-full object-cover border border-light-outline-variant" />
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface">Alex Rivera</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">alex.rivera@stillspace.app</p>
              </div>
            </div>
            <span id="profile-saved" className="font-label text-label-md text-light-primary"></span>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Display name</span>
              <input type="text" value="Alex Rivera" className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Email address</span>
              <input type="email" value="alex.rivera@stillspace.app" className="rounded-md border border-light-outline-variant bg-light-surface-container-low px-3.5 py-2 text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary" />
            </label>
          </div>

          <div className="flex justify-end">
            <button type="button" onClick={(e) => { document.getElementById('profile-saved').textContent='Profile saved' }} className="rounded-md bg-light-primary px-5 py-2 font-label text-label-lg text-light-on-primary hover:bg-light-on-primary-container">Save Profile</button>
          </div>
        </section>

        {/* Theme Selection & Notification Preferences */}
        <section className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 items-stretch">
          <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">Theme selection</h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">Choose the atmosphere that feels most restful.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={(e) => { selectTheme('light', e.currentTarget) }} aria-pressed="true" className="theme-opt flex items-center justify-center gap-2 rounded-md border-2 border-light-primary bg-light-primary/10 px-4 py-3 font-label text-label-lg text-light-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">light_mode</span>
                <span>Light</span>
              </button>
              <button type="button" onClick={(e) => { selectTheme('dark', e.currentTarget) }} aria-pressed="false" className="theme-opt flex items-center justify-center gap-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-label text-label-lg text-light-on-surface-variant hover:border-light-primary">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">dark_mode</span>
                <span>Dark</span>
              </button>
            </div>
          </article>

          <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-3">
            <h2 className="font-headline text-headline-sm text-light-on-surface">Notification preferences</h2>
            <label className="flex cursor-pointer items-center justify-between py-1">
              <span className="font-body text-body-md text-light-on-surface">Morning mood check-in</span>
              <input type="checkbox" checked className="h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
            </label>
            <label className="flex cursor-pointer items-center justify-between py-1">
              <span className="font-body text-body-md text-light-on-surface">Evening reflection reminder</span>
              <input type="checkbox" checked className="h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
            </label>
            <label className="flex cursor-pointer items-center justify-between py-1">
              <span className="font-body text-body-md text-light-on-surface">Weekly insights summary</span>
              <input type="checkbox" className="h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
            </label>
          </article>
        </section>

        {/* Account Security, Privacy & Data Export */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-headline-sm text-light-on-surface">Privacy & security</h2>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-4">
            <div>
              <p className="font-title text-title-md text-light-on-surface">Journal passcode lock</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">Require a passphrase when opening Stillspace after 15 minutes.</p>
            </div>
            <input type="checkbox" checked aria-label="Journal passcode lock" className="h-5 w-5 rounded-sm border-light-outline text-light-primary focus:ring-2 focus:ring-light-primary" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-4">
            <div>
              <p className="font-title text-title-md text-light-on-surface">Two-factor authentication</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">Add an extra layer of protection to your account.</p>
            </div>
            <button type="button" className="rounded-md border border-light-outline-variant px-4 py-2 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">Configure 2FA</button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-title text-title-md text-light-on-surface">Data export</p>
              <p className="font-body text-body-sm text-light-on-surface-variant">Your entries belong to you. Export your journal and mood history anytime.</p>
            </div>
            <button type="button" onClick={(e) => { document.getElementById('export-note').textContent='Preparing your archive...' }} className="inline-flex items-center gap-2 rounded-md border border-light-outline-variant px-4 py-2 font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span>
              <span>Export Data</span>
            </button>
          </div>
          <span id="export-note" className="font-body text-body-sm text-light-primary"></span>
        </section>

        {/* Account Management (Isolated at Bottom) */}
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface">Account management</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">Permanently remove your Stillspace account and all stored entries.</p>
          </div>
          <button type="button" className="rounded-md border border-light-error/40 bg-light-error-container/40 px-4 py-2 font-label text-label-lg text-light-error hover:bg-light-error-container">Delete Account</button>
        </section>
      
    </>
  )
}
