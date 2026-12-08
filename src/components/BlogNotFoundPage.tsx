import { ArrowLeft } from 'lucide-react'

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
