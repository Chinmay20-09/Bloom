import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Activity, ArrowRight, Droplets, Moon, Monitor, Sparkles } from 'lucide-react'
import { PrimaryButton } from '../../components/common/Buttons'
import { HabitCard } from '../../components/common/HabitCard'
import { JournalCard } from '../../components/common/JournalCard'
import { SectionHeader } from '../../components/common/SectionHeader'
import { StatCard } from '../../components/common/StatCard'
import { PlantGrowthCard } from '../../components/plant/PlantGrowthCard'
import { getPlantStage, getStageProgress, loadPlantGrowth, rewardGrowthActivity } from '../../services/plantGrowthService'

const moods = ['Happy', 'Calm', 'Excited', 'Sad', 'Anxious', 'Stressed']

const habitSeeds = [
  { id: 1, title: 'Drink water', completed: true },
  { id: 2, title: 'Read for 20 minutes', completed: false },
  { id: 3, title: 'Take a short walk', completed: false },
  { id: 4, title: 'Journal your thoughts', completed: false },
]

const currentDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())

const journalEntries = [
  { title: 'Finding steadiness', date: 'Today, 8:42 AM', preview: 'A slow morning gave me room to notice how much more present I felt...', category: 'Reflection' },
  { title: 'Small things from Tuesday', date: 'Yesterday', preview: 'The sunlight in the kitchen, a long walk, and a conversation that felt easy...', category: 'Gratitude' },
]

export function HomePage() {
  const navigate = useNavigate()
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [checkedIn, setCheckedIn] = useState(false)
  const [habits, setHabits] = useState(habitSeeds)
  const [growth, setGrowth] = useState(() => loadPlantGrowth())

  const stage = getPlantStage(growth.totalPoints)
  const stageProgress = getStageProgress(growth.totalPoints)

  const toggleHabit = (id: number) => {
    setHabits(items => items.map(item => {
      if (item.id !== id) return item
      if (!item.completed) {
        const result = rewardGrowthActivity(growth, 'habit', item.title, `habit-${item.id}`)
        setGrowth(result.state)
      }
      return { ...item, completed: !item.completed }
    }))
  }

  const checkIn = () => {
    if (!selectedMood) return
    setCheckedIn(true)
    const result = rewardGrowthActivity(growth, 'mood', `${selectedMood} mood check-in`, 'daily-check-in')
    setGrowth(result.state)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-forest-green/55">{currentDate}</p>
          <h1 className="font-serif text-[2rem] font-semibold tracking-tight text-dark-text sm:text-[2.6rem]">Good morning, Alex</h1>
          <p className="mt-2 text-sm text-muted-text sm:text-base">Make a little space for yourself today.</p>
        </div>
        <span className="hidden size-12 place-items-center rounded-full bg-peach font-serif text-sm font-bold text-forest-green sm:grid">AR</span>
      </header>

      <div className="mb-8"><PlantGrowthCard stage={stage} points={growth.totalPoints} progress={stageProgress.percentage} remaining={stageProgress.remaining} /></div>

      <section className="mb-8 rounded-[2rem] border border-forest-green/[0.06] bg-white p-5 shadow-[0_14px_45px_rgba(52,72,60,0.055)] sm:p-7">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-soft-sage">Daily check-in</p><h2 className="mt-2 font-serif text-xl font-semibold text-dark-text sm:text-2xl">How are you feeling today?</h2></div>
          {selectedMood && <span className="w-fit rounded-full bg-mint px-3 py-1.5 text-xs font-semibold text-forest-green">{checkedIn ? `${selectedMood} · checked in` : `${selectedMood} selected`}</span>}
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3" role="radiogroup" aria-label="Choose today's mood">
          {moods.map(mood => (
            <button key={mood} type="button" role="radio" aria-checked={selectedMood === mood} onClick={() => { setSelectedMood(mood); setCheckedIn(false) }} className={`min-h-12 rounded-2xl border px-3 text-xs font-semibold transition-all sm:min-w-[98px] sm:px-4 ${selectedMood === mood ? 'border-forest-green bg-forest-green text-white shadow-[0_8px_18px_rgba(52,72,60,0.12)]' : 'border-forest-green/[0.08] bg-warm-ivory/70 text-dark-text/70 hover:border-soft-sage hover:bg-mint/70'}`}>{mood}</button>
          ))}
        </div>
        <div className="mt-5 flex justify-end"><PrimaryButton type="button" disabled={!selectedMood} onClick={checkIn}>Check in <ArrowRight size={16} /></PrimaryButton></div>
      </section>

      <section className="mb-8">
        <SectionHeader title="Your wellness today" description="A gentle snapshot · sample values" />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard icon={Droplets} label="Water intake" value="1.8 L" detail="6 of 8 glasses" progress={75} tone="mint" />
          <StatCard icon={Moon} label="Sleep" value="7h 20m" detail="Feeling rested" progress={82} tone="lavender" />
          <StatCard icon={Activity} label="Activity" value="4,860" detail="Daily steps" progress={61} tone="peach" />
          <StatCard icon={Monitor} label="Screen time" value="3h 12m" detail="28m below yesterday" progress={64} tone="sage" />
        </div>
      </section>

      <div className="grid gap-8 xl:grid-cols-[1.25fr_0.75fr]">
        <section>
          <SectionHeader title="Today's habits" description={`${habits.filter(habit => habit.completed).length} of ${habits.length} completed`} action={<button type="button" onClick={() => navigate('/habits')} className="text-xs font-semibold text-forest-green hover:underline">View all</button>} />
          <div className="grid gap-2 sm:grid-cols-2">{habits.map(habit => <HabitCard key={habit.id} title={habit.title} completed={habit.completed} onToggle={() => toggleHabit(habit.id)} />)}</div>
        </section>

        <aside>
          <SectionHeader title="Daily reflection" />
          <div className="relative overflow-hidden rounded-[1.75rem] bg-lavender px-6 py-7">
            <span className="absolute right-4 top-3 font-serif text-7xl leading-none text-white/55">“</span>
            <Sparkles size={17} className="text-forest-green/70" />
            <blockquote className="mt-5 max-w-sm font-serif text-lg leading-8 text-dark-text">“Sometimes growing means giving yourself the time and space to bloom.”</blockquote>
          </div>
        </aside>
      </div>

      <section className="mt-8">
        <SectionHeader title="Your recent thoughts" action={<button type="button" onClick={() => navigate('/journal')} className="flex items-center gap-1 text-xs font-semibold text-forest-green hover:underline">View journal <ArrowRight size={14} /></button>} />
        <div className="grid gap-3 md:grid-cols-2">{journalEntries.map(entry => <button key={entry.title} type="button" onClick={() => navigate('/journal')} className="text-left"><JournalCard {...entry} /></button>)}</div>
      </section>

      <section className="mt-8 overflow-hidden rounded-[2rem] bg-forest-green px-6 py-7 text-white sm:flex sm:items-center sm:justify-between sm:px-8">
        <div className="max-w-xl"><div className="mb-3 flex items-center gap-2 text-peach"><Sparkles size={16} /><span className="text-[10px] font-bold uppercase tracking-[0.18em]">BLOOM companion</span></div><h2 className="font-serif text-xl font-semibold sm:text-2xl">Need a moment to reflect?</h2><p className="mt-2 text-sm leading-6 text-white/65">Your thoughts deserve a little space. Start a conversation with BLOOM.</p></div>
        <button type="button" onClick={() => navigate('/bloom')} className="mt-5 min-h-11 w-full rounded-full bg-peach px-5 text-sm font-bold text-forest-green transition-transform hover:-translate-y-0.5 sm:mt-0 sm:w-auto">Talk to BLOOM</button>
      </section>
    </motion.div>
  )
}
