import { blogArticles } from '../data/blog'
import { BlogCard } from './ui/BlogCard'
import { CornerFrame } from './ui/CornerFrame'
import '../styles/blog.css'

export function Blog() {
  return (
    <section className="blog light-section architectural-grid" id="articles">
      <div className="container blog-container">
        <div className="blog-heading">
          <div className="blog-title">
            <div className="section-label dark-label"><b>+</b> BLOG</div>
            <h2><span>IDEAS, INSIGHTS &amp;</span><span>AUTOMATION</span><span>THINKING</span></h2>
          </div>
          <div className="blog-intro">
            <p>Practical guides and insights on AI automation — no fluff, just actionable content to help you understand and apply what we do.</p>
            <CornerFrame className="blog-cta-frame">
              <a className="blog-cta" href="#blog-grid">READ ARTICLES <span aria-hidden="true">→</span></a>
            </CornerFrame>
          </div>
        </div>
        <div className="blog-grid" id="blog-grid">
          {blogArticles.map((article) => <BlogCard key={article.title} article={article} />)}
        </div>
      </div>
    </section>
  )
}
