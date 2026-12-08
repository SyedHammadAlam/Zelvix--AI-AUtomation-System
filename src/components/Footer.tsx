import { siteConfig } from '../data/site'
import '../styles/footer.css'

function ConfiguredLink({ href, children, className = '' }: { href: string | null; children: string; className?: string }) {
  return href ? <a className={className} href={href}>{children}</a> : <span className={className}>{children}</span>
}

export function Footer({ currentPath = window.location.pathname }: { currentPath?: string } = {}) {
  const footerHref = (label: string, href: string | null) => {
    if (label === 'HOME') return currentPath === '/' ? '#home' : '/'
    if (href?.startsWith('/')) return href
    return href ? (currentPath === '/' ? href : `/${href}`) : null
  }

  return (
    <footer className="site-footer architectural-grid">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a className="footer-logo" href={currentPath === '/' ? '#home' : '/'} aria-label="Zelvix home">ZELVIX<span>+</span></a>
          <p>We build AI-powered automation systems that eliminate manual work and help businesses scale without adding headcount.</p>
          <a className="footer-collaborate" href={currentPath === '/' ? siteConfig.contactDestination : `/${siteConfig.contactDestination}`}>
            <span className="footer-collaborate-arrow" aria-hidden="true">↗</span>
            <b>LET'S COLLABORATE</b>
          </a>
        </div>

        <nav className="footer-link-group footer-navigation" aria-label="Footer navigation">
          <h2>NAVIGATION</h2>
          <ul>
            {siteConfig.footerNavigation.map(({ label, href }) => (
              <li key={label}><ConfiguredLink href={footerHref(label, href)}>{label}</ConfiguredLink></li>
            ))}
          </ul>
        </nav>

        <nav className="footer-link-group footer-case-studies" aria-label="Case studies">
          <h2>CASE STUDIES</h2>
          <ul>
            {siteConfig.caseStudies.map(({ label, href }) => (
              <li key={label}><ConfiguredLink href={href}>{label}</ConfiguredLink></li>
            ))}
          </ul>
        </nav>

        <div className="footer-socials" aria-label="Social media">
          {siteConfig.socialLinks.map(({ label, icon, href }) => {
            const iconImage = <img src={`/icons/${icon}.svg`} alt="" aria-hidden="true" loading="lazy" decoding="async" />
            return href
              ? <a className="footer-social" href={href} aria-label={label} key={label}>{iconImage}</a>
              : <span className="footer-social" key={label}>{iconImage}</span>
          })}
        </div>

        <div className="footer-wordmark" aria-hidden="true">ZELVIX</div>

        <div className="footer-legal">
          <span>©2026 ZELVIX. ALL RIGHTS RESERVED.</span>
          <span aria-hidden="true" />
          <ConfiguredLink className="footer-legal-terms" href={siteConfig.legalDestinations.terms}>TERMS &amp; CONDITIONS</ConfiguredLink>
          <ConfiguredLink className="footer-legal-privacy" href={siteConfig.legalDestinations.privacy}>PRIVACY POLICY</ConfiguredLink>
        </div>
      </div>
    </footer>
  )
}
