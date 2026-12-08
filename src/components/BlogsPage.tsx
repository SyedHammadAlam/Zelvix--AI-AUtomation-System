import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Mail,
  Search,
  Share2,
} from 'lucide-react'
import { blogCategories, blogPosts, featuredBlogPost, listingBlogPosts, type BlogContentBlock, type BlogPost } from '../data/blogPosts'
import { CornerFrame } from './ui/CornerFrame'
import '../styles/blogs.css'

function BlogReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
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

function ParticleWave() {
  return (
    <svg className="blogs-particle-wave" viewBox="0 0 640 360" role="img" aria-label="Abstract neon particle wave">
      <defs>
        <linearGradient id="blog-wave-accent" x1="0" x2="1">
          <stop offset="0" stopColor="#DFFF00" stopOpacity=".05" />
          <stop offset=".5" stopColor="#DFFF00" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity=".12" />
        </linearGradient>
        <radialGradient id="blog-wave-glow">
          <stop offset="0" stopColor="#DFFF00" stopOpacity=".75" />
          <stop offset="1" stopColor="#DFFF00" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path className="blog-wave-path" d="M0 235 C90 190 112 276 202 220 S323 147 390 194 510 242 640 94" />
      <path className="blog-wave-path blog-wave-path-secondary" d="M0 273 C110 210 128 305 226 250 S344 179 418 215 524 270 640 135" />
      <path className="blog-wave-path blog-wave-path-fine" d="M0 198 C105 160 142 235 220 189 S337 131 419 172 532 205 640 72" />
      <ellipse cx="433" cy="188" rx="120" ry="80" fill="url(#blog-wave-glow)" opacity=".14" />
      {[
        [32, 217, 2], [58, 205, 1.5], [92, 224, 2], [121, 251, 1.5], [148, 237, 2.5],
        [177, 229, 1.5], [207, 204, 2], [238, 195, 1.5], [265, 187, 2.5], [294, 169, 1.5],
        [320, 171, 2], [348, 182, 1.5], [379, 195, 2.5], [407, 199, 1.5], [439, 189, 2],
        [468, 175, 1.5], [497, 157, 2.5], [521, 146, 1.5], [548, 123, 2], [577, 112, 1.5],
        [606, 102, 2], [110, 169, 1], [250, 257, 1], [370, 126, 1], [480, 227, 1],
        [558, 201, 1], [183, 142, 1], [312, 246, 1], [592, 167, 1],
      ].map(([cx, cy, radius], index) => (
        <circle key={`${cx}-${cy}`} className={index % 4 === 0 ? 'blog-wave-particle prominent' : 'blog-wave-particle'} cx={cx} cy={cy} r={radius} />
      ))}
    </svg>
  )
}

function FeaturedArticle() {
  return (
    <section className="blogs-featured-section dark-section">
      <div className="container">
        <BlogReveal className="blogs-featured">
          <a className="blogs-featured-image" href={`/blogs/${featuredBlogPost.slug}`} aria-label={`Read ${featuredBlogPost.title}`}>
            <img src={featuredBlogPost.featuredImage} alt={featuredBlogPost.imageAlt} decoding="async" />
            <span className="blogs-featured-image-grid" aria-hidden="true" />
            <span className="blogs-featured-image-caption">HUMAN INPUT / INTELLIGENT OUTPUT</span>
            <span className="blogs-featured-particles" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
          </a>
          <div className="blogs-featured-copy">
            <div className="blogs-featured-label"><i /> FEATURED <span>DRAFT</span></div>
            <h2>{featuredBlogPost.title}</h2>
            <p>{featuredBlogPost.description}</p>
            <div className="blogs-featured-meta">
              <span><Clock3 size={13} /> {featuredBlogPost.readingTime}</span>
              {featuredBlogPost.publicationDate && <span><CalendarDays size={13} /> {featuredBlogPost.publicationDate}</span>}
            </div>
            <a className="blogs-read-link" href={`/blogs/${featuredBlogPost.slug}`}>READ ARTICLE <ArrowUpRight size={16} /></a>
          </div>
        </BlogReveal>
      </div>
    </section>
  )
}

function ArticleCard({ post }: { post: BlogPost }) {
  return (
    <article className="blogs-card">
      <a className="blogs-card-image" href={`/blogs/${post.slug}`} aria-label={`Read ${post.title}`}>
        <img src={post.featuredImage} alt={post.imageAlt} loading="lazy" decoding="async" />
        <span className="blogs-card-draft">DRAFT</span>
      </a>
      <div className="blogs-card-content">
        <div className="blogs-card-meta">
          <span>{post.category}</span>
          <span className="blogs-meta-dot" aria-hidden="true" />
          {post.publicationDate && <span>{post.publicationDate}</span>}
        </div>
        <h2><a href={`/blogs/${post.slug}`}>{post.title}</a></h2>
        <p>{post.description}</p>
        <div className="blogs-card-footer">
          <span><Clock3 size={13} /> {post.readingTime}</span>
          <a href={`/blogs/${post.slug}`}>READ ARTICLE <ArrowUpRight size={15} /></a>
        </div>
      </div>
    </article>
  )
}

function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('Newsletter sign-up is not connected yet. Add a subscription backend before collecting emails.')
  }

  return (
    <section className="blogs-newsletter light-section architectural-grid">
      <div className="container blogs-newsletter-layout">
        <BlogReveal className="blogs-newsletter-heading">
          <div className="section-label dark-label"><b>+</b> / NEWSLETTER</div>
          <h2>STAY AHEAD OF<br />WHAT'S NEXT.</h2>
        </BlogReveal>
        <BlogReveal className="blogs-newsletter-content">
          <p>Get the latest insights on AI, automation and business productivity, straight to your inbox.</p>
          <form className="blogs-newsletter-form" onSubmit={submit}>
            <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
            <div className="blogs-newsletter-input">
              <Mail size={17} aria-hidden="true" />
              <input
                id="newsletter-email"
                type="email"
                name="email"
                value={email}
                onChange={(event) => { setEmail(event.target.value); setStatus('') }}
                autoComplete="email"
                placeholder="Your email address"
                aria-describedby="newsletter-note newsletter-status"
                required
              />
            </div>
            <button type="submit">SUBSCRIBE <ArrowRight size={15} /></button>
          </form>
          <p className="blogs-newsletter-note" id="newsletter-note">Newsletter backend is not configured. Submissions are not stored or sent.</p>
          <p className="blogs-newsletter-status" id="newsletter-status" aria-live="polite">{status}</p>
        </BlogReveal>
      </div>
    </section>
  )
}

function BlogFinalCta() {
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

export function BlogArchivePage() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All Articles')
  const [visibleCount, setVisibleCount] = useState(6)
  const availableCategories = ['All Articles', ...blogCategories]
  const filteredPosts = useMemo(() => listingBlogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All Articles' || post.category === activeCategory
    const normalizedQuery = query.trim().toLowerCase()
    const matchesSearch = !normalizedQuery || `${post.title} ${post.description} ${post.category}`.toLowerCase().includes(normalizedQuery)
    return matchesCategory && matchesSearch
  }), [activeCategory, query])
  const visiblePosts = filteredPosts.slice(0, visibleCount)

  return (
    <div className="blogs-page">
      <section className="blogs-hero architectural-grid">
        <div className="container blogs-hero-layout">
          <BlogReveal className="blogs-hero-copy">
            <div className="service-page-label"><i /> / INSIGHTS &amp; RESOURCES</div>
            <h1>IDEAS, INSIGHTS &amp;<br />AUTOMATION THINKING.</h1>
            <p>Explore practical insights, emerging technologies and smarter ways to work with AI and automation.</p>
          </BlogReveal>
          <BlogReveal className="blogs-hero-art"><ParticleWave /></BlogReveal>
        </div>
      </section>

      <FeaturedArticle />

      <section className="blogs-library dark-section">
        <div className="container">
          <div className="blogs-library-heading">
            <div className="section-label"><b>+</b> / THE LIBRARY</div>
            <span>{filteredPosts.length.toString().padStart(2, '0')} ARTICLES</span>
          </div>
          <div className="blogs-search">
            <Search size={18} aria-hidden="true" />
            <label className="visually-hidden" htmlFor="blog-search">Search articles</label>
            <input id="blog-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles..." />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">×</button>}
          </div>
          <div className="blogs-filter-scroller" aria-label="Article categories">
            {availableCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? 'active' : ''}
                aria-pressed={activeCategory === category}
                onClick={() => { setActiveCategory(category); setVisibleCount(6) }}
              >
                {category}
              </button>
            ))}
          </div>
          {visiblePosts.length ? (
            <div className="blogs-article-grid">
              {visiblePosts.map((post) => <ArticleCard key={post.id} post={post} />)}
            </div>
          ) : (
            <div className="blogs-empty-state">
              <Search size={25} aria-hidden="true" />
              <h2>NO ARTICLES FOUND.</h2>
              <p>Try a different search or choose another category.</p>
              <button type="button" onClick={() => { setQuery(''); setActiveCategory('All Articles') }}>CLEAR FILTERS</button>
            </div>
          )}
          {filteredPosts.length > visibleCount && (
            <div className="blogs-load-more">
              <button type="button" onClick={() => setVisibleCount((count) => count + 6)}>LOAD MORE ARTICLES <ArrowRight size={15} /></button>
            </div>
          )}
        </div>
      </section>

      <NewsletterSection />
      <BlogFinalCta />
    </div>
  )
}

function ArticleBlockView({ block }: { block: BlogContentBlock }) {
  if (block.type === 'heading') return <h2 id={block.id}>{block.text}</h2>
  if (block.type === 'paragraph') return <p>{block.text}</p>
  if (block.type === 'list') return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
  if (block.type === 'quote') return <blockquote><span aria-hidden="true">“</span><p>{block.text}</p>{block.attribution && <cite>{block.attribution}</cite>}</blockquote>
  return (
    <figure className="blogs-article-figure">
      <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  )
}

function TableOfContents({ headings }: { headings: Extract<BlogContentBlock, { type: 'heading' }>[] }) {
  return (
    <>
      <nav className="blogs-toc-desktop" aria-label="Table of contents">
        <h2>IN THIS ARTICLE</h2>
        <ol>{headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>)}</ol>
      </nav>
      <details className="blogs-toc-mobile">
        <summary>IN THIS ARTICLE <ArrowRight size={14} /></summary>
        <ol>{headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>)}</ol>
      </details>
    </>
  )
}

function ArticleStructuredData({ post }: { post: BlogPost }) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: new URL(post.featuredImage, window.location.origin).href,
    mainEntityOfPage: `${window.location.origin}/blogs/${post.slug}`,
    publisher: { '@type': 'Organization', name: 'ZELVIX' },
    creativeWorkStatus: post.status === 'draft' ? 'Draft' : 'Published',
    ...(post.author ? { author: { '@type': 'Person', name: post.author } } : {}),
    ...(post.publicationDate ? { datePublished: post.publicationDate } : {}),
  }
  return <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
}

function RelatedArticles({ post }: { post: BlogPost }) {
  const related = blogPosts.filter((article) => article.id !== post.id)
  const sameCategory = related.filter((article) => article.category === post.category)
  const suggestions = [...sameCategory, ...related.filter((article) => article.category !== post.category)].slice(0, 3)
  return (
    <section className="blogs-related dark-section">
      <div className="container">
        <div className="blogs-related-heading">
          <div className="section-label"><b>+</b> / KEEP EXPLORING</div>
          <h2>RELATED ARTICLES.</h2>
        </div>
        <div className="blogs-related-grid">
          {suggestions.map((article) => (
            <a className="blogs-related-card" href={`/blogs/${article.slug}`} key={article.id}>
              <img src={article.featuredImage} alt="" loading="lazy" decoding="async" />
              <span>{article.category}</span>
              <h3>{article.title}</h3>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BlogArticlePage({ post }: { post: BlogPost }) {
  const [progress, setProgress] = useState(0)
  const articleIndex = blogPosts.findIndex((article) => article.id === post.id)
  const previous = blogPosts[articleIndex - 1]
  const next = blogPosts[articleIndex + 1]
  const headings = post.content.filter((block): block is Extract<BlogContentBlock, { type: 'heading' }> => block.type === 'heading')

  useEffect(() => {
    let ticking = false
    const updateProgress = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight
        setProgress(scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0)
        ticking = false
      })
    }
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div className="blogs-page blogs-article-page">
      <div className="blogs-reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      <ArticleStructuredData post={post} />
      <section className="blogs-article-hero">
        <div className="container">
          <nav className="blogs-breadcrumbs" aria-label="Breadcrumb">
            <a href="/">HOME</a><span>/</span><a href="/blogs">BLOGS</a><span>/</span><span aria-current="page">{post.category.toUpperCase()}</span>
          </nav>
          <div className="blogs-article-category"><i /> {post.category.toUpperCase()} <span>DRAFT</span></div>
          <h1>{post.title}</h1>
          <p className="blogs-article-deck">{post.description}</p>
          <div className="blogs-article-meta">
            {post.author && <span>{post.author}</span>}
            {post.publicationDate && <span><CalendarDays size={14} /> {post.publicationDate}</span>}
            <span><Clock3 size={14} /> {post.readingTime}</span>
          </div>
        </div>
        <div className="container blogs-article-cover">
          <img src={post.featuredImage} alt={post.imageAlt} decoding="async" />
          <span className="blogs-cover-grid" aria-hidden="true" />
          <span className="blogs-cover-caption">ZELVIX / INSIGHTS &amp; RESOURCES</span>
        </div>
      </section>

      <section className="blogs-reading-section light-section architectural-grid">
        <div className="container blogs-reading-layout">
          <aside className="blogs-reading-aside"><TableOfContents headings={headings} /></aside>
          <article className="blogs-reading-content" id="article-content">
            {post.content.map((block, index) => <ArticleBlockView block={block} key={`${block.type}-${index}`} />)}
            <div className="blogs-article-share">
              <span><Share2 size={15} /> SHARE THIS ARTICLE</span>
              <div>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer">LINKEDIN</a>
                <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer">X</a>
                <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(window.location.href)}`}>EMAIL</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <div className="blogs-post-navigation dark-section">
        <div className="container">
          {previous && <a className="blogs-post-nav-link previous" href={`/blogs/${previous.slug}`}><span><ArrowLeft size={14} /> PREVIOUS ARTICLE</span><b>{previous.title}</b></a>}
          {next && <a className="blogs-post-nav-link next" href={`/blogs/${next.slug}`}><span>NEXT ARTICLE <ArrowRight size={14} /></span><b>{next.title}</b></a>}
        </div>
      </div>
      <RelatedArticles post={post} />
      <BlogFinalCta />
    </div>
  )
}

export function BlogNotFoundPage() {
  return (
    <div className="blogs-page blogs-not-found">
      <section className="container">
        <div className="section-label"><b>+</b> / 404 — ARTICLE NOT FOUND</div>
        <h1>THIS STORY<br />ISN'T HERE.</h1>
        <p>The article may have moved or the link may be incorrect.</p>
        <a href="/blogs"><ArrowLeft size={15} /> BACK TO ALL ARTICLES</a>
      </section>
    </div>
  )
}
