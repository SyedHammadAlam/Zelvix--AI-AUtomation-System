import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Cable,
  Check,
  ChevronDown,
  Database,
  Headphones,
  Layers3,
  Lightbulb,
  MessageCircle,
  Plus,
  RefreshCw,
  Search,
} from 'lucide-react'
import { serviceDetails, serviceOverviewCopy, servicesOverviewFaqs, industries, processSteps, type ServiceDetail } from '../data/serviceDetails'
import { CornerFrame } from './ui/CornerFrame'
import '../styles/services.css'

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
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

function ServiceAccordion({ items, idPrefix, lime = false }: { items: [string, string][]; idPrefix: string; lime?: boolean }) {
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

function LimeButton({ href, children }: { href: string; children: string }) {
  return (
    <CornerFrame className="service-lime-frame">
      <a className="primary-button service-lime-button" href={href}>{children}<ArrowUpRight size={15} /></a>
    </CornerFrame>
  )
}

function ServiceImage({ service, className = '' }: { service: ServiceDetail; className?: string }) {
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

export function ServicesOverviewPage() {
  return (
    <div className="service-page services-overview-page">
      <section className="service-overview-hero architectural-grid">
        <div className="container service-overview-hero-grid">
          <Reveal className="service-overview-copy">
            <div className="service-page-label"><i /> / OUR SERVICES</div>
            <h1>INTELLIGENT SYSTEMS.<br />REAL BUSINESS IMPACT.</h1>
            <p>We design and build AI-powered systems that eliminate repetitive work, streamline operations and give your business more room to grow.</p>
            <LimeButton href="#services-directory">EXPLORE OUR SOLUTIONS</LimeButton>
          </Reveal>
          <Reveal className="service-overview-art">
            <img src="/images/hero-character.png" alt="Human and AI-inspired character in a cinematic monochrome scene" />
            <div className="service-hero-art-grid" aria-hidden="true" />
            <div className="service-art-readout"><span>SYS. 001</span><b>HUMAN + INTELLIGENCE</b></div>
            <div className="service-art-coordinate">ZELVIX / AUTOMATION SYSTEMS</div>
            <span className="service-art-particles" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></span>
          </Reveal>
        </div>
      </section>

      <section className="service-directory light-section architectural-grid" id="services-directory">
        <div className="container">
          <Reveal className="service-directory-heading">
            <div>
              <div className="section-label dark-label"><b>+</b> / 01</div>
              <h2>OUR SERVICES</h2>
            </div>
            <p>Four core solutions to help you automate, scale and operate smarter.</p>
          </Reveal>
          <div className="service-directory-grid">
            {serviceDetails.map((service, index) => (
              <Reveal className="service-directory-card" key={service.slug}>
                <a className="service-directory-card-link" href={service.path} aria-label={`Explore ${service.name}`}>
                  <div className={`service-directory-image ${service.slug === 'sales-marketing-automation' ? 'service-image-growth' : ''} ${service.slug === 'customer-support-automation' ? 'service-image-support' : ''}`}>
                    <img src={service.image} alt={service.imageAlt} loading="lazy" decoding="async" />
                    <span className="service-image-grid" aria-hidden="true" />
                    {service.slug === 'sales-marketing-automation' && (
                      <svg className="service-growth-line" viewBox="0 0 400 240" aria-hidden="true">
                        <polyline points="0,205 68,185 126,190 194,132 248,144 314,76 400,32" />
                        <path d="M383 32h17v17" />
                      </svg>
                    )}
                    {service.slug === 'customer-support-automation' && <HeadsetGraphic />}
                    <span className="service-directory-number">{String(index + 1).padStart(2, '0')} / 04</span>
                  </div>
                  <div className="service-directory-content">
                    <h3>{service.name}</h3>
                    <p>{serviceOverviewCopy[service.slug]}</p>
                    <span className="service-card-link">EXPLORE SERVICE <ArrowUpRight size={15} /></span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="service-overview-process dark-section architectural-grid">
        <div className="container service-overview-process-layout">
          <Reveal className="service-overview-process-copy">
            <div className="section-label"><b>+</b> / HOW WE WORK</div>
            <h2>A SIMPLE, PROVEN<br />PROCESS.</h2>
            <p>From discovery to optimization, we build automation systems that fit your business.</p>
          </Reveal>
          <div className="service-process-grid">
            {processSteps.map((step, index) => {
              const StepIcon = [Search, Layers3, Cable, RefreshCw][index]
              return (
                <Reveal className="service-process-card" key={step.number}>
                  <div className="service-process-card-top">
                    <span>{step.number}</span>
                    {index < processSteps.length - 1 && <ArrowRight size={16} aria-hidden="true" />}
                  </div>
                  <StepIcon size={22} strokeWidth={1.4} aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="service-industries light-section architectural-grid">
        <div className="container service-industries-layout">
          <Reveal className="service-industries-heading">
            <div className="section-label dark-label"><b>+</b> / WHO WE HELP</div>
            <h2>INDUSTRIES<br />WE SERVE.</h2>
            <p>Intelligent automation for businesses across industries.</p>
          </Reveal>
          <div className="service-industry-grid">
            {industries.map(({ label, icon: Icon }) => (
              <Reveal className="service-industry-card" key={label}>
                <Icon size={23} strokeWidth={1.45} aria-hidden="true" />
                <span>{label}</span>
                <ArrowUpRight size={14} className="service-industry-arrow" aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="service-overview-faq dark-section architectural-grid">
        <div className="container service-faq-layout">
          <Reveal className="service-faq-heading">
            <div className="section-label"><b>+</b> / NEED TO KNOW</div>
            <h2>FREQUENTLY<br />ASKED<br />QUESTIONS.</h2>
          </Reveal>
          <Reveal className="service-faq-content">
            <p className="service-faq-intro">A few things to consider as you explore intelligent automation for your business.</p>
            <ServiceAccordion items={servicesOverviewFaqs} idPrefix="services-faq" lime />
          </Reveal>
        </div>
      </section>

      <ConsultationCta
        id="services-consultation"
        title={<>IT'S TIME TO AUTOMATE<br />YOUR BUSINESS.</>}
        copy="Let's turn repetitive work into intelligent systems that drive real results."
        button="GET STARTED"
      />
    </div>
  )
}

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
  const relatedServices = serviceDetails.filter((item) => item.slug !== service.slug)
  return (
    <div className={`service-page service-detail-page service-${service.slug}`}>
      <section className="service-detail-hero dark-section architectural-grid">
        <div className="container service-detail-hero-layout">
          <Reveal className="service-detail-copy">
            <nav className="service-breadcrumbs" aria-label="Breadcrumb">
              <a href="/">HOME</a><span>/</span><a href="/services">SERVICES</a><span>/</span><span aria-current="page">{service.name.toUpperCase()}</span>
            </nav>
            <div className="service-page-label"><i /> / {service.name.toUpperCase()}</div>
            <h1>{service.title.map((line) => <span key={line}>{line}</span>)}</h1>
            <p>{service.description}</p>
            <LimeButton href="#service-capabilities">EXPLORE CAPABILITIES</LimeButton>
          </Reveal>
          <Reveal className="service-detail-art">
            <ServiceImage service={service} />
            <span className="service-detail-art-index">ZELVIX / 0{serviceDetails.indexOf(service) + 1}</span>
          </Reveal>
        </div>
      </section>

      <section className="service-detail-intro light-section architectural-grid">
        <div className="container service-detail-intro-layout">
          <Reveal className="service-detail-intro-index">
            <div className="section-label dark-label"><b>+</b> / 0{serviceDetails.indexOf(service) + 1}</div>
            <span>BUILT AROUND<br />YOUR WORKFLOW.</span>
          </Reveal>
          <Reveal className="service-detail-intro-copy">
            <div className="section-label dark-label"><b>+</b> / THE OPPORTUNITY</div>
            <h2>{service.introHeading.map((line) => <span key={line}>{line}</span>)}</h2>
            <p>{service.introCopy}</p>
          </Reveal>
        </div>
      </section>

      <section className="service-challenges dark-section architectural-grid">
        <div className="container">
          <Reveal className="service-section-heading">
            <div className="section-label"><b>+</b> / THE CHALLENGE</div>
            <h2>WHERE WORK<br />GETS STUCK.</h2>
            <p>Common friction points this service can help your team address.</p>
          </Reveal>
          <div className="service-challenge-grid">
            {service.challenges.map((challenge, index) => (
              <Reveal className="service-challenge-card" key={challenge}>
                <span>0{index + 1}</span><p>{challenge}</p><i aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="service-capabilities light-section architectural-grid" id="service-capabilities">
        <div className="container">
          <Reveal className="service-section-heading service-capabilities-heading">
            <div className="section-label dark-label"><b>+</b> / WHAT WE BUILD</div>
            <h2>CAPABILITIES<br />THAT CONNECT.</h2>
            <p>Choose the building blocks that make sense for your workflows and goals.</p>
          </Reveal>
          <div className="service-capability-grid">
            {service.capabilities.map(({ label, icon: Icon }, index) => (
              <Reveal className="service-capability-card" key={label}>
                <span className="service-capability-number">0{index + 1}</span>
                <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
                <h3>{label}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="service-detail-process dark-section architectural-grid">
        <div className="container">
          <Reveal className="service-section-heading">
            <div className="section-label"><b>+</b> / HOW IT WORKS</div>
            <h2>FROM FIRST STEP<br />TO BETTER SYSTEMS.</h2>
          </Reveal>
          <div className="service-detail-process-grid">
            {processSteps.map((step, index) => (
              <Reveal className="service-detail-process-step" key={step.number}>
                <div><span>{step.number}</span>{index < 3 && <ArrowRight size={17} aria-hidden="true" />}</div>
                <h3>{step.title}</h3>
                <p>{[
                  'Map your current workflow, goals and constraints.',
                  'Shape a solution around the people and systems involved.',
                  'Connect, test and refine the workflow with your team.',
                  'Review how it works and identify useful improvements.',
                ][index]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="service-benefits light-section">
        <div className="container service-benefits-layout">
          <Reveal className="service-benefits-heading">
            <div className="section-label dark-label"><b>+</b> / THE OUTCOME</div>
            <h2>MORE ROOM FOR<br />MEANINGFUL WORK.</h2>
            <p>Well-designed automation supports your people and gives everyday work a clearer path forward.</p>
          </Reveal>
          <div className="service-benefit-list">
            {service.benefits.map((benefit, index) => (
              <Reveal className="service-benefit-item" key={benefit}>
                <span>0{index + 1}</span><Check size={17} aria-hidden="true" /><p>{benefit}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="service-integrations dark-section architectural-grid">
        <div className="container service-integrations-layout">
          <Reveal className="service-integrations-copy">
            <div className="section-label"><b>+</b> / BUILT TO CONNECT</div>
            <h2>TOOLS THAT WORK<br />BETTER TOGETHER.</h2>
            <p>We review your current stack and confirm available integrations before recommending a connection. No platform is assumed until your requirements are clear.</p>
          </Reveal>
          <div className="service-integration-grid">
            {service.integrationCategories.map((category, index) => {
              const IntegrationIcon = [Cable, Database, MessageCircle, Activity][index]
              return <Reveal className="service-integration-card" key={category}>
                <IntegrationIcon size={20} strokeWidth={1.4} aria-hidden="true" />
                <span>0{index + 1}</span>
                <b>{category}</b>
              </Reveal>
            })}
          </div>
        </div>
      </section>

      <section className="service-detail-faq light-section architectural-grid">
        <div className="container service-detail-faq-layout">
          <Reveal className="service-detail-faq-heading">
            <div className="section-label dark-label"><b>+</b> / FAQ</div>
            <h2>QUESTIONS ABOUT<br />{service.name.toUpperCase()}?</h2>
          </Reveal>
          <Reveal><ServiceAccordion items={service.faqs} idPrefix={`${service.slug}-faq`} /></Reveal>
        </div>
      </section>

      <section className="service-related dark-section architectural-grid">
        <div className="container">
          <Reveal className="service-section-heading">
            <div className="section-label"><b>+</b> / KEEP EXPLORING</div>
            <h2>RELATED SERVICES.</h2>
          </Reveal>
          <div className="service-related-grid">
            {relatedServices.map((related) => (
              <a className="service-related-card" href={related.path} key={related.slug}>
                <img src={related.image} alt="" loading="lazy" decoding="async" />
                <span>{related.name.toUpperCase()} <ArrowUpRight size={14} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta
        id="service-consultation"
        title={<>LET'S BUILD A<br />BETTER WORKFLOW.</>}
        copy={`Talk with us about how ${service.name.toLowerCase()} could support your business.`}
        button="BOOK A CONSULTATION"
      />
    </div>
  )
}

function ConsultationCta({ id, title, copy, button }: { id: string; title: ReactNode; copy: string; button: string }) {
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
