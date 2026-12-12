import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, LockKeyhole, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import { useAuth } from '../hooks/useAuth'
import { productsApi } from '../services/productsApi'
import { getErrorMessage } from '../utils/errors'

export default function HomePage() {
  const { isAuthenticated, user } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAuthenticated) return
    let active = true
    productsApi.list(20)
      .then((items) => {
        if (active) {
          setError('')
          setProducts([...items].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).slice(0, 4))
        }
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError, 'We could not load new arrivals.'))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [isAuthenticated])

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero__copy">
          <div className="eyebrow"><span className="eyebrow__dot" /> A quieter kind of good</div>
          <h1>Everyday things.<br /><em>Extraordinary</em> care.</h1>
          <p>Thoughtful essentials for the way you live. Considered design, lasting quality, and nothing you don’t need.</p>
          <div className="hero__actions">
            <Link to="/products" className="button button--dark">Explore the collection <ArrowRight size={17} /></Link>
            <a className="text-link" href="#new-arrivals">Our point of view <ArrowDown size={15} /></a>
          </div>
          <div className="hero__footnote"><Sparkles size={15} /> A little more considered, every day.</div>
        </div>
        <div className="hero__visual">
          <img
            src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=88"
            alt="Warm minimalist interior with thoughtfully arranged home objects"
          />
          <div className="hero__image-caption"><span>THE EVERYDAY EDIT</span><span>NO. 01 — OBJECTS</span></div>
          <div className="hero__floating-note"><span className="hero__note-number">01</span><span>Made to be<br />lived with.</span><ArrowUpRight size={15} /></div>
          <div className="hero__image-index">01 <span /> 04</div>
        </div>
        <div className="hero__side-label">GOODS FOR A MORE THOUGHTFUL EVERYDAY</div>
      </section>

      <section className="home-values" id="new-arrivals">
        <div className="home-values__intro">
          <span className="eyebrow">THE FORMA STANDARD</span>
          <h2>Less, but <em>better.</em></h2>
        </div>
        <div className="value-item"><span>01</span><div><h3>Considered by design</h3><p>Useful, well-made pieces that earn their place.</p></div></div>
        <div className="value-item"><span>02</span><div><h3>Made for real life</h3><p>Everyday essentials you’ll reach for again and again.</p></div></div>
        <div className="value-item"><span>03</span><div><h3>Nothing to hide</h3><p>Honest products. Clear prices. A better way to shop.</p></div></div>
      </section>

      <section className="section home-products">
        <div className="section-heading">
          <div><span className="eyebrow">A FRESH PERSPECTIVE</span><h2>New arrivals<span className="heading-period">.</span></h2></div>
          <Link className="text-link" to="/products">View the collection <ArrowRight size={16} /></Link>
        </div>
        {isAuthenticated && loading && <ProductSkeleton />}
        {isAuthenticated && !loading && error && <div className="inline-notice inline-notice--error" role="alert">{error}</div>}
        {!isAuthenticated && (
          <div className="catalog-access">
            <span><LockKeyhole size={19} /></span>
            <div><strong>A little closer to the good stuff.</strong><p>Sign in to browse the live collection from our store.</p></div>
            <Link className="button button--dark button--small" to="/login">Sign in <ArrowRight size={15} /></Link>
          </div>
        )}
        {isAuthenticated && !loading && !error && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
        )}
        {isAuthenticated && !loading && !error && products.length === 0 && (
          <div className="catalog-access">
            <span><Sparkles size={19} /></span>
            <div><strong>Good things are on their way.</strong><p>There are no products in the collection just yet.</p></div>
            {(user?.role === 'seller' || user?.role === 'admin') && (
              <Link className="text-link" to="/seller">Open seller studio <ArrowRight size={15} /></Link>
            )}
          </div>
        )}
      </section>

      <section className="manifesto">
        <div className="manifesto__image">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Soft sunlight across a calm, carefully arranged home" loading="lazy" />
          <span className="manifesto__image-label">OBJECTS WITH INTENTION / 001</span>
        </div>
        <div className="manifesto__copy">
          <span className="eyebrow">A NOTE ON BUYING WELL</span>
          <h2>Choose things<br />that <em>stay.</em></h2>
          <p>We believe the best things aren’t the loudest. They’re the ones that fit naturally into your life, work beautifully, and feel right year after year.</p>
          <Link className="text-link" to="/products">Find your everyday essential <ArrowRight size={16} /></Link>
          <span className="manifesto__signature">With intention, Forma</span>
        </div>
      </section>

      <section className="home-cta">
        <div><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h2>Make room for<br /><em>better things.</em></h2></div>
        <Link className="button button--light" to="/products">Shop the collection <ArrowUpRight size={17} /></Link>
        <span className="home-cta__orbit">F / GOODS / 01</span>
      </section>
    </div>
  )
}
