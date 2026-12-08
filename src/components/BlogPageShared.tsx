import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { CornerFrame } from './ui/CornerFrame'
import '../styles/blogs.css'

export function BlogReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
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

  return <div ref={element} className={`blog-reveal ${visible ? 'is-visible' : ''} ${className}`}>{children}</div>
}

export function BlogFinalCta() {
  return (
    <section className="blogs-final-cta">
      <div className="blogs-cta-particles" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="container blogs-final-cta-layout">
        <BlogReveal className="blogs-final-cta-copy">
          <div className="section-label dark-label"><b>+</b> / WHAT'S NEXT</div>
          <h2>IT'S TIME TO AUTOMATE<br />YOUR BUSINESS.</h2>
        </BlogReveal>
        <BlogReveal className="blogs-final-cta-action">
          <p>Turn manual work into intelligent systems and unlock what's next for your business.</p>
          <CornerFrame className="blogs-final-button-frame">
            <a className="primary-button blogs-final-button" href="/#faq">BOOK A CONSULTATION <ArrowRight size={15} /></a>
          </CornerFrame>
        </BlogReveal>
      </div>
      <span className="blogs-final-wordmark" aria-hidden="true">ZELVIX</span>
    </section>
  )
}
