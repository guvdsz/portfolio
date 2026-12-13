import 'server-only'

export interface Book {
  id: string
  title: string
  author: string
  /** Amazon product id (ISBN-10 for books); every book links to its Amazon page. */
  asin: string
  cover: { src: `/${string}`; width: number; height: number }
  status: 'reading'
}

export const books: readonly Book[] = [
  {
    id: 'ai-engineering',
    title: 'AI Engineering: Building Applications with Foundation Models',
    author: 'Chip Huyen',
    asin: '1098166302',
    cover: { src: '/books/ai-engineering.jpg', width: 381, height: 500 },
    status: 'reading',
  },
]
