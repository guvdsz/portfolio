import { SiteFrame } from '@/components/layout/SiteFrame'
import { BookGrid } from '@/components/portfolio/BookGrid'
import { books } from '@/data/books'
import { getDictionary } from '@/dictionaries'
import { pageMetadata } from '@/lib/metadata'
import { booksPaths, requireLocale } from '@/lib/routes'
import { author } from '@/lib/site'

type BooksProps = PageProps<'/[locale]/books'>

export async function generateMetadata({ params }: BooksProps) {
  const locale = requireLocale((await params).locale)
  const { books: labels } = await getDictionary(locale)
  return pageMetadata({
    locale,
    path: booksPaths[locale],
    translations: booksPaths,
    title: labels.title + ' | ' + author,
    description: labels.description,
  })
}

export default async function BooksPage({ params }: BooksProps) {
  const locale = requireLocale((await params).locale)
  const { books: labels, navigation } = await getDictionary(locale)
  const reading = books.filter((book) => book.status === 'reading')

  return (
    <SiteFrame locale={locale} paths={booksPaths} labels={navigation} current="books">
      <div className="intro">
        <h1>{labels.title}</h1>
      </div>
      {reading.length > 0 && (
        <section className="home-section" aria-labelledby="reading-heading">
          <h2 id="reading-heading">{labels.reading}</h2>
          <BookGrid books={reading} locale={locale} />
        </section>
      )}
    </SiteFrame>
  )
}
