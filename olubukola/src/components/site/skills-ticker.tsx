function TickerRow({
  skills,
  hidden = false,
}: {
  skills: Array<string>
  hidden?: boolean
}) {
  return (
    <ul
      className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
      aria-hidden={hidden || undefined}
    >
      {skills.map((skill) => (
        <li
          key={skill}
          className="flex items-center gap-2.5 text-sm font-medium whitespace-nowrap text-white/90 md:text-base"
        >
          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
          {skill}
        </li>
      ))}
    </ul>
  )
}

/** Infinite scrolling strip of skills under the hero */
export function SkillsTicker({ skills }: { skills: Array<string> }) {
  return (
    <div className="overflow-hidden bg-night py-4" aria-label="Skills">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <TickerRow skills={skills} />
        <TickerRow skills={skills} hidden />
      </div>
    </div>
  )
}
