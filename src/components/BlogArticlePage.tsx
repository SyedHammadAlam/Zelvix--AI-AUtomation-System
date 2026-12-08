import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Clock3, Share2 } from 'lucide-react'
import { blogPosts, type BlogContentBlock, type BlogPost } from '../data/blogPosts'
import { BlogFinalCta } from './BlogPageShared'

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
