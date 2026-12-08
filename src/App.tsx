import { useEffect, useState, type ReactNode } from 'react'
import { ArrowRight, Menu, X, Plus, ChevronDown } from 'lucide-react'
import { services } from './data/services'
import { plans } from './data/pricing'
import { faqs } from './data/faq'
import { siteConfig } from './data/site'
import { Blog } from './components/Blog'
import { AboutPage } from './components/AboutPage'
import { BlogArchivePage, BlogArticlePage, BlogNotFoundPage } from './components/BlogsPage'
import { ServiceDetailPage, ServicesOverviewPage } from './components/ServicesPage'
import { Footer } from './components/Footer'
import { CornerFrame } from './components/ui/CornerFrame'
import { serviceDetails } from './data/serviceDetails'
import { blogPosts } from './data/blogPosts'
import './App.css'

function Header() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const isHomePage = currentPath === '/'
  const isAboutPage = currentPath === '/about'
  const isServicesPage = currentPath.startsWith('/services')
  const isBlogsPage = currentPath === '/blogs' || currentPath.startsWith('/blogs/')
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(isServicesPage)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const navigation = [
    ['Home', isHomePage ? '#home' : '/'],
    ['About', '/about'],
    ['Pricing', isHomePage ? '#pricing' : '/#pricing'],
    ['FAQ', isHomePage ? '#faq' : '/#faq'],
    ['Blogs', '/blogs'],
  ]
  return (
    <header className="header">
      <a className="header-logo" href={isHomePage ? '#home' : '/'} aria-label="Zelvix home">
        ZELVIX<span>+</span>
      </a>
      <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open}>
        <Menu size={18} />
      </button>
      {open && (
        <div className="nav-overlay" role="dialog" aria-modal="true" aria-label="Main navigation">
          <button className="nav-close" onClick={() => setOpen(false)} aria-label="Close navigation"><X size={20} /></button>
          <nav>
            <a href={navigation[0][1]} onClick={() => setOpen(false)}>{navigation[0][0]}<ArrowRight size={18} /></a>
            <div className={`nav-services ${isServicesPage ? 'active' : ''}`}>
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-submenu"
                onClick={() => setServicesOpen((value) => !value)}
              >
                SERVICES <ChevronDown size={16} />
              </button>
              <div className="nav-services-submenu" id="services-submenu" hidden={!servicesOpen}>
                <a href="/services" aria-current={currentPath === '/services' ? 'page' : undefined} onClick={() => setOpen(false)}>ALL SERVICES <ArrowRight size={15} /></a>
                {serviceDetails.map((service) => (
                  <a
                    href={service.path}
                    key={service.slug}
                    aria-current={currentPath === service.path ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {service.name.toUpperCase()} <ArrowRight size={15} />
                  </a>
                ))}
              </div>
            </div>
            {navigation.slice(1).map(([label, href]) => (
              <a
                key={label}
                href={href}
                className={(label === 'About' && isAboutPage) || (label === 'Blogs' && isBlogsPage) ? 'active' : ''}
                aria-current={(label === 'About' && isAboutPage) || (label === 'Blogs' && isBlogsPage) ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}<ArrowRight size={18} />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="hero architectural-grid" id="home">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow"><i /> AI POWERED AUTO AGENCY</div>
          <h1>BUILT BY <em className="human-underline">HUMANS,</em><br />VIA <em>AI SYSTEMS</em></h1>
          <p><b>We build AI-powered systems</b> that eliminate repetitive work, streamline operations, and unlock scalable growth.</p>
          <CornerFrame className="hero-button-frame">
            <a className="primary-button" href={siteConfig.pricingDestination}>START NOW <ArrowRight size={15} /></a>
          </CornerFrame>
          <div className="partner-strip"><img src="/images/partner-elasticwave.png" alt="Elasticwave" /><img src="/images/partner-constellation.png" alt="Constellation" /></div>
        </div>
        <div className="hero-character">
          <img src="/images/hero-character.png" alt="Futuristic human and AI cyborg" />
          <span className="human-ai">HUMAN + AI</span>
          <div className="status-card status-1"><i /><div><b>ADDED TO THE EMAIL LIST</b><span>Email collected successfully</span></div></div>
          <div className="status-card status-2"><i /><div><b>WAIT FOR 12 HOURS</b><span>Email collected successfully</span></div></div>
          <div className="status-card status-3"><i /><div><b>LEAD GENERATED VIA FORM</b><span>Email collected successfully</span></div></div>
        </div>
        <div className="hero-wordmark">ZELVIX</div>
        <div className="trust">
          <div className="trust-avatars"><img src="/images/avatar-01.jpeg" alt="" /><img src="/images/avatar-02.jpeg" alt="" /><img src="/images/avatar-03.jpg" alt="" /></div>
          <div><div className="stars">★★★★★</div><span>{siteConfig.trustStatement}</span></div>
        </div>
      </div>
      <div className="benefit-strip">
        <span><i /> CUT OPERATIONAL COSTS BY UP TO 45%</span>
        <span><i /> SCALE WITHOUT HIRING MORE HEADCOUNT</span>
        <span><i /> AI SYSTEMS THAT RUN 24/7 WITHOUT BREAKS</span>
      </div>
    </section>
  )
}

function InformationStrip() {
  return (
    <section className="information-strip" aria-label="Company information">
      {['[FOUNDED. 2019]', '[100+ CLIENTS]', '[95% CLIENT RETENTION]', '[REMOTE. WORLDWIDE]'].map((item) => <div key={item}>{item}</div>)}
    </section>
  )
}

function Services() {
  return (
    <section className="services dark-section architectural-grid" id="services">
      <div className="container">
        <div className="section-intro">
          <div className="services-heading">
            <div className="section-label"><b>+</b> WHAT WE OFFER</div>
            <h2>TURNING REPETITIVE WORK<br />INTO TIME-SAVING SYSTEMS</h2>
          </div>
          <p>Each service is built around eliminating a specific operational bottleneck — so your team gets time back.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-row" key={service.num}>
              <div className="service-number">{service.num}</div>
              <div className="service-content">
                <h3><a href={service.href}>{service.title[0]}<br />{service.title[1]}</a></h3>
                <p>{service.copy}</p>
                <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <CornerFrame className="service-image-frame">
                <img src={service.image} alt={service.title.join(' ')} />
              </CornerFrame>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about light-section architectural-grid" id="about">
      <div className="container">
        <div className="about-heading">
          <div className="section-label dark-label"><b>+</b> WHO WE ARE</div>
          <h2>WE BUILD AI SYSTEMS THAT<br />ELIMINATE REPETITIVE WORK.</h2>
        </div>
        <p className="about-description">We provide practical AI consulting and automation<br /><span>services for companies.</span></p>
        <div className="about-main">
          <div className="about-side">
            <div className="about-bullets">
              {['ROI PROJECTIONS FOR YOUR BUSINESS', 'BEST-FIT TECHNOLOGY STACK', 'IMPLEMENTATION TIMELINE'].map((item) => <div key={item}><i />{item}</div>)}
            </div>
          </div>
          <div className="founder-column">
            <div className="founder-image">
              <img src="/images/founder-portrait.jpeg" alt="Mark Williams, founder and CEO of Zelvix" />
              <div><b>{siteConfig.founderName}</b><span>{siteConfig.founderTitle}</span></div>
            </div>
            <article className="founder-quote">
              <div className="quote-vertical">FOUNDER'S WORD</div>
              <span className="quote-mark">“</span>
              <blockquote>
                I started Zelvix because I kept seeing ambitious teams lose their best hours to repetitive work instead of using that energy to build, sell, and serve better.<br /><br />
                The purpose was simple: give growing agencies and businesses the systems they wish they had from day one — automations that remove friction.<br /><br />
                <span>Connect their tools, and create space for people to do the work that actually moves the company forward.</span>
              </blockquote>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const [billing, setBilling] = useState('MONTHLY')
  return (
    <section className="pricing dark-section architectural-grid" id="pricing">
      <div className="container">
        <div className="pricing-head">
          <div>
            <div className="section-label"><b>+</b> PRICING</div>
            <h2>SIMPLE PLANS,<br />REAL RESULTS</h2>
          </div>
          <p>Transparent pricing with no hidden fees. Pick the plan that fits where you are, and scale up as your automation grows.</p>
          <div className="custom-solution"><span>Need a Custom Solution?</span><CornerFrame><a href={siteConfig.contactDestination} className="primary-button grey-button">LET'S TALK <ArrowRight size={14} /></a></CornerFrame></div>
        </div>
        <div className="billing-toggle" aria-label="Billing period">
          {['MONTHLY', 'YEARLY'].map((option) => <button key={option} className={billing === option ? 'active' : ''} onClick={() => setBilling(option)}>{option}</button>)}
        </div>
        {billing === 'YEARLY' && <div className="yearly-note">Yearly pricing is not supplied in the reference. Contact us for availability.</div>}
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <article className={`plan-card ${index === 1 ? 'featured-plan' : ''}`} key={plan.name}>
              {index === 1 && <div className="popular">POPULAR</div>}
              <header><h3>{plan.name}</h3></header>
              <div className="plan-price">{plan.price}<span>/MONTH</span></div>
              <div className="capacity"><b>{plan.tasks}</b><div className="progress"><i style={{ width: `${plan.fill}%` }} /></div></div>
              <h4>WHAT'S INCLUDED</h4>
              <ul>{plan.features.map((feature) => <li key={feature}><i>✓</i>{feature}</li>)}</ul>
              <CornerFrame className={index === 1 ? 'lime-frame' : ''}>
                <a className={`plan-button ${index === 1 ? 'lime-button' : ''}`} href={siteConfig.contactDestination}>GET STARTED <ArrowRight size={13} /></a>
              </CornerFrame>
              <p className="plan-support">{plan.support}</p>
              {index === 1 && <div className="plan-stars">★★★★★ <span>{siteConfig.reviewStatement}</span></div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq light-section architectural-grid" id="faq">
      <div className="container faq-layout">
        <aside className="faq-aside">
          <div className="section-label dark-label"><b>+</b> FAQ</div>
          <div className="support-image">
            <img src="/images/customer-support.jpeg" alt="Customer support team available to assist Zelvix clients" />
            <a href="#home">SUPPORT IS AVAILABLE!</a>
          </div>
        </aside>
        <div className="faq-main">
          <h2>FREQUENTLY ASKED<br />QUESTIONS</h2>
          <p className="faq-description">Answers to the most common questions about our AI automation services, process, pricing, and how we work with clients.</p>
          <div className="accordion">
            {faqs.map(([question, answer], index) => {
              const active = open === index
              return (
                <article className={active ? 'accordion-item active' : 'accordion-item'} key={question}>
                  <button aria-expanded={active} aria-controls={`faq-panel-${index}`} onClick={() => setOpen(active ? -1 : index)}>
                    <span className="accordion-number">{String(index + 1).padStart(2, '0')}</span>
                    <b>{question}</b>
                    {active ? <ChevronDown className="chevron" size={16} /> : <Plus size={16} />}
                  </button>
                  <p id={`faq-panel-${index}`} role="region" hidden={!active}>{answer}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'
  const servicePage = serviceDetails.find((service) => service.path === currentPath)
  const blogSlug = currentPath.startsWith('/blogs/') ? currentPath.slice('/blogs/'.length) : ''
  const blogPost = blogPosts.find((post) => post.slug === blogSlug)

  useEffect(() => {
    const detailPage = serviceDetails.find((service) => service.path === currentPath)
    const article = blogPosts.find((post) => post.slug === blogSlug)
    const meta = currentPath === '/about'
      ? { title: 'About Us | ZELVIX', description: 'Meet ZELVIX: human creativity and intelligent automation, built to help businesses work better.' }
      : currentPath === '/services'
        ? { title: 'Services | ZELVIX', description: 'Explore ZELVIX AI automation services for workflows, AI assistants, sales and marketing, and customer support.' }
        : detailPage
          ? { title: `${detailPage.name} | ZELVIX`, description: detailPage.metaDescription }
          : currentPath === '/blogs'
            ? { title: 'Insights & Resources | ZELVIX', description: 'Explore practical insights on AI, automation, and smarter ways to work.' }
            : article
              ? { title: article.seoTitle, description: article.metaDescription }
              : currentPath.startsWith('/blogs/')
                ? { title: 'Article Not Found | ZELVIX', description: 'The requested ZELVIX article could not be found.' }
                : null
    if (!meta) return
    const originalTitle = document.title
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const originalDescription = descriptionTag?.content
    document.title = meta.title
    if (descriptionTag) descriptionTag.content = meta.description
    return () => {
      document.title = originalTitle
      if (descriptionTag && originalDescription !== undefined) descriptionTag.content = originalDescription
    }
  }, [blogSlug, currentPath])

  if (currentPath === '/about') return <AboutPageLayout />
  if (currentPath === '/services') return <ServicesLayout><ServicesOverviewPage /></ServicesLayout>
  if (servicePage) return <ServicesLayout><ServiceDetailPage service={servicePage} /></ServicesLayout>
  if (currentPath === '/blogs') return <ServicesLayout><BlogArchivePage /></ServicesLayout>
  if (blogPost) return <ServicesLayout><BlogArticlePage post={blogPost} /></ServicesLayout>
  if (currentPath.startsWith('/blogs/')) return <ServicesLayout><BlogNotFoundPage /></ServicesLayout>

  return (
    <>
      <Header />
      <main>
        <Hero />
        <InformationStrip />
        <Services />
        <About />
        <Pricing />
        <FAQ />
        <Blog />
      </main>
      <Footer />
    </>
  )
}

function AboutPageLayout() {
  return (
    <>
      <Header />
      <main><AboutPage /></main>
      <Footer />
    </>
  )
}

function ServicesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default App
