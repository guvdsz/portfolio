import { ExternalLink } from '@/components/ui/ExternalLink'
import { socialLinks } from '@/lib/site'

export function SocialLinks({ label }: { label: string }) {
  return (
    <nav className="social-links" aria-label={label}>
      <ul>
        {socialLinks.map(({ label, href, icon }) => (
          <li key={href}>
            <ExternalLink href={href} aria-label={label} title={label}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon} /></svg>
            </ExternalLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
