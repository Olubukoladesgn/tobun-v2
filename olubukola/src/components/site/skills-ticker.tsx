import { SKILL_TICKER } from '@/config/site'

function TickerRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
      aria-hidden={hidden || undefined}
    >
      {SKILL_TICKER.map((skill) => (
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
export function SkillsTicker() {
  return (
    <div className="overflow-hidden bg-night py-4" aria-label="Skills">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <TickerRow />
        <TickerRow hidden />
      </div>
    </div>
  )
}
