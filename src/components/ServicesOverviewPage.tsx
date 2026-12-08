import { ArrowRight, ArrowUpRight, Cable, Layers3, RefreshCw, Search } from 'lucide-react'
import { industries, processSteps, serviceDetails, serviceOverviewCopy, servicesOverviewFaqs } from '../data/serviceDetails'
import { ConsultationCta, LimeButton, Reveal, ServiceAccordion, ServiceDirectoryVisual } from './ServicePageShared'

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
                    <ServiceDirectoryVisual slug={service.slug} />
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
