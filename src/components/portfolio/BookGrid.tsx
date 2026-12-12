import Image from 'next/image'
import { ExternalLink } from '@/components/ui/ExternalLink'
import type { Book } from '@/data/books'
import type { Locale } from '@/lib/i18n'

const amazonStores = { pt: 'https://www.amazon.com.br/dp/', en: 'https://www.amazon.com/dp/' } satisfies Record<Locale, string>

export function BookGrid({ books, locale }: { books: readonly Book[]; locale: Locale }) {
  return (
    <ul className="book-grid">
      {books.map(({ id, title, author, cover, asin }) => (
        <li key={id}>
          <ExternalLink className="book-card" href={amazonStores[locale] + asin}>
            <Image className="book-cover" src={cover.src} alt="" width={cover.width} height={cover.height} unoptimized />
            <h3>{title}</h3>
            <p className="meta">{author}</p>
          </ExternalLink>
        </li>
      ))}
    </ul>
  )
}
