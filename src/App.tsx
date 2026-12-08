import { useEffect, useState, type ReactNode } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { AboutPage } from './components/AboutPage'
import { BlogArticlePage } from './components/BlogArticlePage'
import { BlogArchivePage } from './components/BlogsPage'
import { BlogNotFoundPage } from './components/BlogNotFoundPage'
import { Footer } from './components/Footer'
import { HomePage } from './components/HomePage'
import { ServiceDetailPage } from './components/ServiceDetailPage'
import { ServicesOverviewPage } from './components/ServicesOverviewPage'
import { blogPosts } from './data/blogPosts'
import { serviceDetails } from './data/serviceDetails'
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
      <HomePage />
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
