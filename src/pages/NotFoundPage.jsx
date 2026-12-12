import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <span className="not-found-page__number">404</span>
      <span className="eyebrow">A LITTLE OFF THE MAP</span>
      <h1>This page isn’t<br /><em>on the shelf.</em></h1>
      <p>Looks like the thing you were looking for has gone somewhere else. Let’s get you back to the good stuff.</p>
      <div className="not-found-page__actions">
        <Link to="/" className="button button--dark"><ArrowLeft size={16} /> Back home</Link>
        <Link to="/products" className="text-link">Browse the collection <ArrowRight size={15} /></Link>
      </div>
    </section>
  )
}
