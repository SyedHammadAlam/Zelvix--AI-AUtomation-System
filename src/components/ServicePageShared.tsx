import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Headphones, Lightbulb, Plus } from 'lucide-react'
import type { ServiceDetail } from '../data/serviceDetails'
import { CornerFrame } from './ui/CornerFrame'
import '../styles/services.css'

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const element = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window),
  )

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.1 })

    if (element.current) observer.observe(element.current)
    return () => observer.disconnect()
  }, [])

  return <div ref={element} className={`service-reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>
}

export function ServiceAccordion({ items, idPrefix, lime = false }: { items: [string, string][]; idPrefix: string; lime?: boolean }) {
  const [open, setOpen] = useState(0)
  return (
    <div className={`service-accordion ${lime ? 'lime-accordion' : ''}`}>
      {items.map(([question, answer], index) => {
        const active = open === index
        const panelId = `${idPrefix}-panel-${index}`
        return (
          <article className={`service-accordion-item ${active ? 'active' : ''}`} key={question}>
            <button aria-expanded={active} aria-controls={panelId} onClick={() => setOpen(active ? -1 : index)}>
              <span className="service-accordion-number">{String(index + 1).padStart(2, '0')}</span>
              <b>{question}</b>
              {active ? <ChevronDown size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
            </button>
            <div className="service-accordion-panel" id={panelId} role="region" hidden={!active}>
              <p>{answer}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export function LimeButton({ href, children }: { href: string; children: string }) {
  return (
    <CornerFrame className="service-lime-frame">
      <a className="primary-button service-lime-button" href={href}>{children}<ArrowUpRight size={15} /></a>
    </CornerFrame>
  )
}

export function ServiceImage({ service, className = '' }: { service: ServiceDetail; className?: string }) {
  const isSales = service.slug === 'sales-marketing-automation'
  const isSupport = service.slug === 'customer-support-automation'
  return (
    <div className={`service-image ${isSales ? 'service-image-growth' : ''} ${isSupport ? 'service-image-support' : ''} ${className}`}>
      <img src={service.image} alt={service.imageAlt} />
      <span className="service-image-grid" aria-hidden="true" />
      {isSales && (
        <svg className="service-growth-line" viewBox="0 0 400 240" aria-hidden="true">
          <polyline points="0,205 68,185 126,190 194,132 248,144 314,76 400,32" />
          <path d="M383 32h17v17" />
        </svg>
      )}
      {isSupport && <HeadsetGraphic />}
      {!isSales && !isSupport && <span className="service-image-node" aria-hidden="true" />}
      <span className="service-image-caption">{service.slug.replaceAll('-', ' ').toUpperCase()} / SYSTEMS VIEW</span>
    </div>
  )
}

function HeadsetGraphic() {
  return (
    <span className="service-headset-mark" aria-hidden="true">
      <Headphones size={48} strokeWidth={1} />
    </span>
  )
}

export function ServiceDirectoryVisual({ slug }: { slug: string }) {
  return (
    <>
      {slug === 'sales-marketing-automation' && (
        <svg className="service-growth-line" viewBox="0 0 400 240" aria-hidden="true">
          <polyline points="0,205 68,185 126,190 194,132 248,144 314,76 400,32" />
          <path d="M383 32h17v17" />
        </svg>
      )}
      {slug === 'customer-support-automation' && <HeadsetGraphic />}
    </>
  )
}

export function ConsultationCta({ id, title, copy, button }: { id: string; title: ReactNode; copy: string; button: string }) {
  return (
    <section className="service-final-cta" id={id}>
      <div className="service-cta-particles" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="container service-final-cta-layout">
        <Reveal className="service-final-cta-copy">
          <div className="section-label dark-label"><b>+</b> / WHAT'S NEXT</div>
          <h2>{title}</h2>
        </Reveal>
        <Reveal className="service-final-cta-action">
          <p>{copy}</p>
          <CornerFrame className="service-final-button-frame">
            <a className="primary-button service-final-button" href="/#faq">{button}<ArrowRight size={15} /></a>
          </CornerFrame>
        </Reveal>
      </div>
      <Lightbulb className="service-cta-emblem" size={58} strokeWidth={0.75} aria-hidden="true" />
      <span className="service-cta-word" aria-hidden="true">ZELVIX</span>
    </section>
  )
}
