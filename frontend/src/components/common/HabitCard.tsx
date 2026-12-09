interface HabitCardProps {
  title: string
  completed: boolean
  onToggle: () => void
}

export function HabitCard({ title, completed, onToggle }: HabitCardProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-forest-green/[0.06] bg-white px-4 py-3.5 transition-colors hover:bg-soft-sage/[0.08]">
      <input type="checkbox" checked={completed} onChange={onToggle} className="size-5 rounded-md border-forest-green/20 text-forest-green accent-[#34483C] focus:ring-forest-green/30" />
      <span className={`text-sm font-medium ${completed ? 'text-muted-text line-through' : 'text-dark-text'}`}>{title}</span>
    </label>
  )
}
