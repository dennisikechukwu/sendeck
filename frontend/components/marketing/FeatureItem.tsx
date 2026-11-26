type FeatureItemProps = {
  index: number
  title: string
  body: string
  revealOffset: string
}

export function FeatureItem({ index, title, body, revealOffset }: FeatureItemProps) {
  return (
    <li
      className="group/feature relative col-span-2 flex reveal flex-col gap-2 pt-5 md:col-span-4 lg:col-span-3"
      style={{ "--reveal-offset": revealOffset }}
    >
      {/* The rule turns green from the left on hover. */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-foreground" />
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/feature:scale-x-100"
      />
      <span className="text-sm text-muted-foreground tabular-nums transition-colors duration-200 group-hover/feature:text-primary">
        {String(index).padStart(2, "0")}
      </span>
      <h3 className="text-lg font-medium text-foreground">{title}</h3>
      <p className="text-sm/relaxed text-muted-foreground">{body}</p>
    </li>
  )
}
