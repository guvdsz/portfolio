import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteFrame } from '@/components/layout/SiteFrame'
import { ProjectCarousel } from '@/components/portfolio/ProjectCarousel'
import { ProjectSlide } from '@/components/portfolio/ProjectSlide'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Prose } from '@/components/ui/Prose'
import { getProject, projects } from '@/data/projects'
import { getDictionary } from '@/dictionaries'
import { formatDate } from '@/lib/dates'
import { pageMetadata } from '@/lib/metadata'
import { homePaths, requireLocale } from '@/lib/routes'
import { author } from '@/lib/site'

type ProjectPageProps = PageProps<'/[locale]/projects/[slug]'>

export const dynamicParams = false

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale)
  return projects.map(({ versions }) => ({ slug: versions[locale].slug }))
}

async function resolveProject(params: ProjectPageProps['params']) {
  const { locale: segment, slug } = await params
  const locale = requireLocale(segment)
  const project = getProject(locale, slug)
  if (!project) notFound()
  return { locale, ...project }
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { locale, version, paths } = await resolveProject(params)
  return pageMetadata({
    locale,
    path: paths[locale],
    translations: paths,
    title: version.title + ' | ' + author,
    description: version.description,
  })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, version, date, stack, paths } = await resolveProject(params)
  const { navigation, projects: labels } = await getDictionary(locale)

  return (
    <SiteFrame locale={locale} paths={paths} labels={navigation}>
      <Link className="project-back" href={homePaths[locale] + '#projects'}>
        <span aria-hidden="true">← </span>{labels.back}
      </Link>
      <article>
        <header className="project-header">
          <h1>{version.title}</h1>
          <p className="meta">
            <time dateTime={date}>{formatDate(locale, date, { month: 'short', year: 'numeric' })}</time>
          </p>
          <p>{version.description}</p>
        </header>
        <ProjectCarousel
          labels={labels.gallery}
          slides={(version.slides ?? []).map((slide) => ({
            id: slide.id,
            caption: slide.caption,
            content: <ProjectSlide slide={slide} />,
          }))}
        />
        <Prose>
          {version.sections.map(({ title, ...content }) => (
            <section key={title}>
              <h2>{title}</h2>
              {'text' in content ? <p>{content.text}</p> : (
                <ul>
                  {content.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
          <section>
            <h2>{labels.stack}</h2>
            <p>{stack.join(', ')}</p>
          </section>
          <section>
            <h2>{labels.links}</h2>
            <ul>
              {version.links.map(({ label, href }) => (
                <li key={href}><ExternalLink href={href}>{label}</ExternalLink></li>
              ))}
            </ul>
          </section>
        </Prose>
      </article>
    </SiteFrame>
  )
}
