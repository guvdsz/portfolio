import Image from 'next/image'
import type { FlowStep, ProjectSlide as Slide } from '@/data/projects'

const flow = { width: 400, gap: 12, title: 44, line: 20, inset: 36 }

function FlowDiagram({ steps, label }: { steps: readonly FlowStep[]; label: string }) {
  const heights = steps.map(({ details }) => flow.title + (details ? details.length * flow.line + 4 : 0))
  const boxes = steps.map((step, index) => ({
    ...step,
    height: heights[index],
    y: heights.slice(0, index).reduce((sum, height) => sum + height + flow.gap, 0),
  }))
  const total = boxes[boxes.length - 1].y + boxes[boxes.length - 1].height

  return (
    <svg
      className="project-flow"
      viewBox={'0 0 ' + flow.width + ' ' + total}
      role="img"
      aria-label={label}
    >
      {boxes.map(({ title, details, y, height }, index) => (
        <g key={title}>
          <rect x={flow.inset + 0.5} y={y + 0.5} width={flow.width - flow.inset - 1} height={height - 1} rx="8" />
          <circle cx="12.5" cy={y + height / 2} r="12" />
          <text className="project-flow-number" x="12.5" y={y + height / 2}>{index + 1}</text>
          <text className="project-flow-title" x={flow.inset + 16} y={y + 28}>{title}</text>
          {details?.map((detail, line) => (
            <text className="project-flow-detail" key={detail} x={flow.inset + 16} y={y + 28 + (line + 1) * flow.line}>
              {detail}
            </text>
          ))}
        </g>
      ))}
    </svg>
  )
}

export function ProjectSlide({ slide }: { slide: Slide }) {
  switch (slide.kind) {
    case 'flow':
      return <FlowDiagram steps={slide.steps} label={slide.alt} />
    case 'extraction':
      return (
        <div className="project-extraction">
          <div>
            <p className="meta">{slide.imageLabel}</p>
            <Image
              className="project-slide-image"
              src={slide.image.src}
              alt={slide.alt}
              width={slide.image.width}
              height={slide.image.height}
              sizes="(min-width: 36rem) 17rem, 80vw"
            />
          </div>
          <div>
            <p className="meta">{slide.codeLabel}</p>
            <pre><code>{slide.code}</code></pre>
          </div>
        </div>
      )
    case 'table':
      return (
        <div className="project-results">
          <table aria-label={slide.alt}>
            <caption>{slide.title}</caption>
            <thead>
              <tr>{slide.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
            </thead>
            <tbody>
              {slide.rows.map(([name, ...values]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {values.map((value, index) => <td key={index}>{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="meta">{slide.note}</p>
        </div>
      )
    case 'image':
      return (
        <>
          <Image
            className={'project-slide-image' + (slide.mobileImage ? ' project-slide-wide' : '')}
            src={slide.image.src}
            alt={slide.alt}
            width={slide.image.width}
            height={slide.image.height}
            sizes="(min-width: 48rem) 42rem, 100vw"
          />
          {slide.mobileImage && (
            <Image
              className="project-slide-image project-slide-narrow"
              src={slide.mobileImage.src}
              alt={slide.alt}
              width={slide.mobileImage.width}
              height={slide.mobileImage.height}
              sizes="100vw"
            />
          )}
        </>
      )
  }
}
