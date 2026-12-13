'use client'

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface CarouselSlide {
  id: string
  caption: string
  content: ReactNode
}

interface ProjectCarouselProps {
  slides: readonly CarouselSlide[]
  labels: { label: string; previous: string; next: string }
}

export function ProjectCarousel({ slides, labels }: ProjectCarouselProps) {
  const track = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  const last = slides.length - 1

  if (slides.length === 0) return null

  function syncCurrent() {
    const element = track.current
    if (!element || element.clientWidth === 0) return
    setCurrent(Math.min(last, Math.max(0, Math.round(element.scrollLeft / element.clientWidth))))
  }

  function show(index: number) {
    const element = track.current
    if (index < 0 || index > last || !element) return
    element.scrollTo({ left: index * element.clientWidth })
  }

  function handleKeys(event: KeyboardEvent<HTMLUListElement>) {
    const target = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: last }[event.key]
    if (target === undefined) return
    event.preventDefault()
    show(target)
  }

  const many = slides.length > 1

  return (
    <section className="project-carousel" aria-roledescription="carousel" aria-label={labels.label}>
      <ul
        className="project-carousel-track"
        ref={track}
        tabIndex={many ? 0 : undefined}
        onScroll={syncCurrent}
        onKeyDown={many ? handleKeys : undefined}
      >
        {slides.map(({ id, caption, content }, index) => (
          <li
            key={id}
            aria-roledescription="slide"
            aria-label={(index + 1) + ' / ' + slides.length}
            inert={index !== current}
          >
            <figure>
              <div className="project-carousel-content">{content}</div>
              <figcaption>{caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {many && (
        <>
          <button
            className="project-carousel-previous"
            type="button"
            aria-label={labels.previous}
            disabled={current === 0}
            onClick={() => show(current - 1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            className="project-carousel-next"
            type="button"
            aria-label={labels.next}
            disabled={current === last}
            onClick={() => show(current + 1)}
          >
            <span aria-hidden="true">›</span>
          </button>
          <p className="project-carousel-status" aria-live="polite">{(current + 1) + ' / ' + slides.length}</p>
        </>
      )}
    </section>
  )
}
