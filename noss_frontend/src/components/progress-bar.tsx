interface ProgressBarProps {
  goal: number
  completed: number
}

export default function ProgressBar({ goal, completed }: ProgressBarProps) {
  const progress = Math.min((completed / goal) * 100, 100)

  return (
    <div className="w-full h-2 max-w-md bg-neutral-700 rounded-full overflow-hidden">
      <div
        className="h-full bg-neutral-400 transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
