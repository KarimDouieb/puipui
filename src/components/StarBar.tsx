interface StarBarProps {
  value: number
  max?: number
  onColor: string
  offColor?: string
}

export function StarBar({ value, max = 5, onColor, offColor = '#EAE0C7' }: StarBarProps) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }, (_, i) => (
        <div
          key={i}
          className="w-[18px] h-[9px] rounded-[3px]"
          style={{ background: i < value ? onColor : offColor }}
        />
      ))}
    </div>
  )
}
