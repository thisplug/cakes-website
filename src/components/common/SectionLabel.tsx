type SectionLabelProps = {
  n: string
  text: string
}

export default function SectionLabel({ n, text }: SectionLabelProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      <span className="font-mono text-xs tracking-widest text-purple/80">{n}</span>
      <span className="h-px w-12 flex-1 max-w-[80px] bg-purple/30 sm:w-auto" />
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-cream-muted sm:tracking-[0.3em]">
        {text}
      </span>
    </div>
  )
}
