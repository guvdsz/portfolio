import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { Header } from './Header'
import { SocialLinks } from './SocialLinks'

type SiteFrameProps = Parameters<typeof Header>[0] & { children: ReactNode }

export function SiteFrame({ children, ...header }: SiteFrameProps) {
  return (
    <Container>
      <a className="skip-link" href="#content">{header.labels.skip}</a>
      <Header {...header} />
      <SocialLinks label={header.labels.social} />
      <main className="site-main" id="content" tabIndex={-1}>
        {children}
      </main>
    </Container>
  )
}
