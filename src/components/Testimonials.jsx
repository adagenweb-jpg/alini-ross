import { useEffect, useRef, useState } from 'react'
import { TESTIMONIALS } from '../config'
import { IconChevron, IconQuote } from './Icons'

export default function Testimonials() {
  const track = useRef(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)

  // Calcula quantas "páginas" o carrossel tem e qual está visível
  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () => {
      const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth))
      setPages(total)
      setPage(Math.min(total - 1, Math.round(el.scrollLeft / el.clientWidth)))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const goTo = (i) => {
    const el = track.current
    if (!el) return
    const target = (i + pages) % pages
    el.scrollTo({ left: target * el.clientWidth, behavior: 'smooth' })
  }

  return (
    <section id="depoimentos" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <header className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow">Depoimentos</p>
          <h2 className="mt-4 font-serif text-balance text-[2.3rem] leading-[1.08] text-ink sm:text-[2.8rem]">
            Histórias, experiências e transformações.
          </h2>
        </header>

        <div className="reveal relative mt-12 lg:px-14" role="region" aria-roledescription="carrossel" aria-label="Depoimentos">
          {pages > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(page - 1)}
                aria-label="Depoimento anterior"
                className="absolute left-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-terra/50 text-terra-dark transition-colors hover:bg-terra-dark hover:text-ivory lg:flex"
              >
                <IconChevron dir="left" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(page + 1)}
                aria-label="Próximo depoimento"
                className="absolute right-0 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-terra/50 text-terra-dark transition-colors hover:bg-terra-dark hover:text-ivory lg:flex"
              >
                <IconChevron className="h-5 w-5" />
              </button>
            </>
          )}

          <ul
            ref={track}
            className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-2 [scrollbar-width:none] sm:-mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((t) => (
              <li
                key={t.author + t.text.slice(0, 12)}
                className="flex w-[85%] shrink-0 snap-start gap-4 rounded-2xl border border-line/80 bg-ivory p-7 sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)]"
              >
                <IconQuote className="mt-1 h-5 w-7 shrink-0 text-terra" />
                <figure>
                  <blockquote className="text-[0.92rem] leading-relaxed text-ink/85">“{t.text}”</blockquote>
                  <figcaption className="mt-4 font-serif text-[1.05rem] text-ink">{t.author}</figcaption>
                </figure>
              </li>
            ))}
          </ul>

          {pages > 1 && (
            <div className="mt-8 flex justify-center gap-2">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Ir para o grupo ${i + 1} de depoimentos`}
                  aria-current={page === i ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${page === i ? 'w-6 bg-terra-dark' : 'w-2 bg-terra/30 hover:bg-terra/50'}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
