import 'server-only'
import type { MDXProps } from 'mdx/types'
import type { ComponentType } from 'react'
import { locales, type Locale, type Localized } from '@/lib/i18n'
import { notePath, type LocalizedPaths } from '@/lib/routes'

export interface NoteSummary {
  slug: string
  title: string
  description: string
  publishedAt: string
}

interface NoteVersion extends NoteSummary {
  load: () => Promise<{ default: ComponentType<MDXProps> }>
}

interface Note {
  id: string
  versions: Partial<Localized<NoteVersion>>
}

export const notes: readonly Note[] = []

export function listNotes(locale: Locale): NoteVersion[] {
  return notes.flatMap(({ versions }) => versions[locale] ?? [])
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function getNote(locale: Locale, slug: string) {
  const entry = notes.find(({ versions }) => versions[locale]?.slug === slug)
  const note = entry?.versions[locale]
  return entry && note ? { note, paths: notePaths(entry) } : undefined
}

export function notePaths({ versions }: Note): LocalizedPaths {
  const paths: LocalizedPaths = {}
  for (const locale of locales) {
    const version = versions[locale]
    if (version) paths[locale] = notePath(locale, version.slug)
  }
  return paths
}
