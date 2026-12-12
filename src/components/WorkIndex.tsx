import { works } from '../content'
import { TLink } from './PageTransition'

const number = (n: number) => String(n).padStart(2, '0')

export default function WorkIndex({ onClose }: { onClose?: () => void }) {
  return (
    <section id={onClose ? undefined : 'works'} aria-label="Selected work" className="relative bg-fg px-4 pt-24 pb-16 text-bg sm:px-8 sm:pb-24">
      <div className="mb-8 flex items-end justify-between gap-3">
        <h2 className="display text-[clamp(2rem,6vw,6rem)]">Selected work</h2>
        <span className="label hidden text-bg/70! sm:block">Index / {number(works.length)}</span>
      </div>
      <ul className="border-b border-bg/25">
        {works.map((work, i) => (
          <li key={work.slug} className="border-t border-bg/25">
            <TLink onClick={onClose} to={`/work/${work.slug}`} className="group flex items-center gap-3 py-4 outline-bg! sm:gap-6 sm:py-5">
              <span className="label hidden text-bg/70! sm:block">{number(i + 1)}</span>
              <span className="aspect-video w-[22vw] max-w-44 shrink-0 overflow-hidden rounded-sm bg-bg/10">
                <img src={work.hero.image} alt="" loading="lazy" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1 lg:flex-row lg:items-center lg:justify-between">
                <span className="text-[clamp(1.35rem,4vw,4rem)] leading-tight font-medium tracking-[-0.055em]">{work.title}</span>
                <span className="label text-[10px]! text-bg/70! sm:text-xs!">{work.tags.join(' / ')}</span>
              </span>
              <span className="label hidden text-bg! md:mx-5 md:block">{work.year}</span>
              <span aria-hidden className="shrink-0 motion-safe:transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                <svg viewBox="0 0 24 24" className="size-6 sm:size-9" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 19 19 5M6 5h13v13" />
                </svg>
              </span>
            </TLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
