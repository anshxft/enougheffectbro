import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { works } from '../content'
import { projectThumbnails } from '../lib/work-media'
import { filters, lab, notes, type Experiment, type Filter } from '../projectIndex'
import { TLink } from './PageTransition'

function OutLink({ url, label, name }: { url: string; label: string; name: string }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium whitespace-nowrap underline decoration-bg/35 underline-offset-4 outline-bg! hover:decoration-bg">
      {label}
      <svg aria-hidden viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 13 13 3M3 3h10v10" />
      </svg>
      <span className="sr-only">{name} (new tab)</span>
    </a>
  )
}

function LabExample({ item }: { item: Experiment }) {
  const [choice, setChoice] = useState(0)
  const { value, result } = item.choices[choice]
  return (
    <article className="flex flex-col gap-3 py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-3xl font-medium tracking-tight sm:text-4xl">{item.name}</h4>
        <span className="label text-bg/70!">{item.stage}</span>
      </div>
      <p className="mb-auto max-w-lg leading-snug text-bg/75">
        <strong className="mb-1 block font-medium text-bg">{item.question}</strong>
        {item.rule}
      </p>
      <div role="group" aria-label={item.name + ' example'} className="mt-2 flex flex-wrap gap-2">
        {item.choices.map(({ label }, i) => (
          <button key={label} type="button" aria-pressed={choice === i} onClick={() => setChoice(i)}
            className="min-h-11 cursor-pointer rounded-full border border-bg/30 px-4 text-sm outline-bg! hover:border-bg aria-pressed:bg-bg aria-pressed:text-fg">
            {label}
          </button>
        ))}
      </div>
      <div aria-hidden className="relative mt-3 h-2 bg-bg/15">
        <div className="h-full bg-bg motion-safe:transition-[width] motion-safe:duration-300" style={{ width: (100 * value / item.scale) + '%' }} />
        <span className="absolute -top-1.5 h-5 w-0.5 bg-bg ring-2 ring-fg" style={{ left: (100 * item.threshold / item.scale) + '%' }} />
      </div>
      <p role="status" className="flex flex-wrap justify-between gap-2 font-mono text-sm">
        <span>{value}{item.unit} / {item.threshold}{item.unit === '% cash' ? '%' : ''} required</span>
        <strong>{result}</strong>
      </p>
      {item.links.length > 0 && <div className="flex flex-wrap gap-x-5">
        {item.links.map(link => <OutLink key={link.url} {...link} name={item.name} />)}
      </div>}
    </article>
  )
}

export default function WorkIndex({ id = 'works', onClose }: { id?: string; onClose?: () => void }) {
  const [filter, setFilter] = useState<Filter>('All')
  const section = useRef<HTMLElement>(null)
  const cases = works.filter(work => filter === 'All' || notes[work.slug]?.topics.includes(filter))
  const examples = lab.filter(item => filter === 'All' || item.topics.includes(filter))

  // Re-measure downstream scroll animations after inline filters change the
  // section height. A dialog never affects the underlying document.
  useEffect(() => {
    const el = section.current
    if (onClose || !el) return
    let height = el.offsetHeight
    const observer = new ResizeObserver(() => {
      if (el.offsetHeight === height) return
      height = el.offsetHeight
      ScrollTrigger.refresh()
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [onClose])

  return (
    <section ref={section} id={onClose ? undefined : id} aria-label="Selected work" className={`relative bg-fg px-4 pb-16 text-bg sm:px-8 sm:pb-24 ${onClose ? 'pt-6' : 'pt-24'}`}>
      <h2 className="display text-[clamp(1.65rem,6vw,6rem)]">Selected work</h2>
      <div className="mt-5 mb-3 flex flex-wrap items-center justify-between gap-x-5">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-5 sm:gap-x-8">
          {filters.map(topic => (
            <button key={topic} type="button" aria-pressed={topic === filter} onClick={() => setFilter(topic)}
              className="min-h-11 cursor-pointer border-b-2 border-transparent text-sm font-medium text-bg/65 outline-bg! hover:text-bg aria-pressed:border-bg aria-pressed:text-bg sm:text-base">
              {topic}
            </button>
          ))}
        </div>
        <span role="status" className="label text-bg/70! max-sm:sr-only">
          {cases.length + examples.length} projects
        </span>
      </div>
      {cases.length > 0 && <ul className="border-b border-bg/25">
        {cases.map(work => (
          <li key={work.slug} className="grid items-center gap-x-6 border-t border-bg/25 py-3 sm:grid-cols-[1fr_auto] lg:gap-x-12">
            <TLink onClick={onClose} to={'/work/' + work.slug} className="group flex min-w-0 items-center gap-4 py-1 outline-bg! sm:gap-6">
              <span className="aspect-video w-[22vw] max-w-44 shrink-0 overflow-hidden rounded-sm bg-bg/10">
                <img src={projectThumbnails[work.slug] ?? work.hero.image} alt="" width={384} height={216} loading="lazy" decoding="async" className="size-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1 lg:flex-row lg:items-center lg:gap-6">
                <span className="text-[clamp(1.4rem,3.5vw,3.75rem)] leading-tight font-medium tracking-[-0.055em] lg:w-[20vw] lg:shrink-0">{work.title}</span>
                <span className="max-w-md text-sm leading-snug text-bg/75 sm:text-base">
                  {notes[work.slug]?.line ?? work.summary}
                  <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-wider text-bg/70">{work.year} · {work.tags.join(' / ')}</span>
                </span>
              </span>
              <span className="ml-auto flex shrink-0 items-center gap-2 text-sm font-medium">
                <span className="max-xl:sr-only">Case study</span>
                <span aria-hidden className="shrink-0 motion-safe:transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
                  <svg viewBox="0 0 24 24" className="size-6 sm:size-9" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 19 19 5M6 5h13v13" />
                  </svg>
                </span>
              </span>
            </TLink>
            <div className="ml-[calc(22vw+1rem)] sm:ml-0 sm:min-w-24 sm:text-right">
              <OutLink name={work.title} url={work.url} label={work.url.startsWith('https://github.com/') ? 'View code' : 'Visit site'} />
            </div>
          </li>
        ))}
      </ul>}
      {examples.length > 0 && <div className={cases.length ? 'mt-14' : ''}>
        <h3 className="display border-b border-bg/25 pb-4 text-[clamp(1.5rem,4vw,4rem)]">Lab</h3>
        <div className="grid divide-y divide-bg/25 md:grid-cols-2 md:gap-x-[6vw] md:divide-y-0">
          {examples.map(item => <LabExample key={item.name} item={item} />)}
        </div>
      </div>}
    </section>
  )
}
