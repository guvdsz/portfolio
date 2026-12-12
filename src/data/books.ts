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
    id: 'the-linux-command-line-3e',
    title: 'The Linux Command Line, 3rd Edition',
    author: 'William Shotts',
    asin: '1718504527',
    cover: { src: '/books/the-linux-command-line-3e.jpg', width: 475, height: 630 },
    status: 'reading',
  },
]
