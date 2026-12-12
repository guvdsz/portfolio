import Link from 'next/link'
import type { Dictionary } from '@/dictionaries/types'
import type { Locale } from '@/lib/i18n'
import { booksPaths, homePaths, notesPaths, type LocalizedPaths } from '@/lib/routes'
import { author, username } from '@/lib/site'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LocaleSwitcher } from './LocaleSwitcher'

interface HeaderProps {
  locale: Locale
  paths: LocalizedPaths
  labels: Dictionary['navigation']
  current?: 'notes' | 'books'
}

export function Header({ locale, paths, labels, current }: HeaderProps) {
  const home = homePaths[locale]

  return (
    <header className="site-header">
      <Link className="site-name" href={home}>
        <span className="site-author">{author}</span>
        <span className="meta" aria-hidden="true">|</span>
        <span className="meta">@{username}</span>
      </Link>
      <div className="header-controls">
        <nav className="primary-nav" aria-label={labels.primary}>
          <Link href={notesPaths[locale]} aria-current={current === 'notes' ? 'page' : undefined}>
            {labels.notes}
          </Link>
          <Link href={booksPaths[locale]} aria-current={current === 'books' ? 'page' : undefined}>
            {labels.books}
          </Link>
        </nav>
        <LocaleSwitcher locale={locale} paths={paths} label={labels.language} />
        <ThemeToggle darkModeLabel={labels.darkMode} />
      </div>
    </header>
  )
}
