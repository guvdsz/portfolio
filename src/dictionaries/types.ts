export type ParagraphPart = string | { text: string; href: string }

export interface Dictionary {
  navigation: {
    notes: string
    books: string
    primary: string
    social: string
    language: string
    darkMode: string
    skip: string
  }
  experience: {
    title: string
    current: string
  }
  home: {
    title: string
    paragraphs: ParagraphPart[][]
    description: string
  }
  notes: {
    title: string
    all: string
    empty: string
  }
  books: {
    title: string
    description: string
    reading: string
  }
  projects: {
    title: string
    empty: string
    back: string
    stack: string
    links: string
    gallery: {
      label: string
      previous: string
      next: string
    }
  }
}
