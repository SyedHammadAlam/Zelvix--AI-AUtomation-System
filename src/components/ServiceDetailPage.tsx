import { Activity, ArrowRight, ArrowUpRight, Cable, Check, Database, MessageCircle } from 'lucide-react'
import { processSteps, serviceDetails, type ServiceDetail } from '../data/serviceDetails'
import { ConsultationCta, LimeButton, Reveal, ServiceAccordion, ServiceImage } from './ServicePageShared'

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
              return (
                <Reveal className="service-integration-card" key={category}>
                  <IntegrationIcon size={20} strokeWidth={1.4} aria-hidden="true" />
                  <span>0{index + 1}</span>
                  <b>{category}</b>
                </Reveal>
              )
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
