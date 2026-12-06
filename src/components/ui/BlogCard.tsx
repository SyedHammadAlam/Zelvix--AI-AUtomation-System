import type { ReactNode } from 'react'
import type { BlogArticle } from '../../data/blog'
import { CornerFrame } from './CornerFrame'

function CardContent({ article }: { article: BlogArticle }) {
  return (
    <>
      <img className="blog-card__image" src={article.image} alt={article.imageAlt} loading="lazy" decoding="async" />
      <div className="blog-card__content">
        <div className="blog-card__meta">
          <span>{article.category}</span>
          <span className="blog-card__separator" aria-hidden="true">·</span>
          <span className="blog-card__time">{article.readingTime}</span>
        </div>
        <h3>{article.title}</h3>
      </div>
    </>
  )
}

export function BlogCard({ article }: { article: BlogArticle }) {
  const content: ReactNode = article.href
    ? <a className="blog-card__link" href={article.href}><CardContent article={article} /></a>
    : <CardContent article={article} />

  return (
    <CornerFrame className="blog-card-frame">
      <article className="blog-card">{content}</article>
    </CornerFrame>
  )
}
