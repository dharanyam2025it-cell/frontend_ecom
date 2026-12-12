import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, LockKeyhole, Plus, ShieldCheck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { formatPrice } from '../utils/formatPrice'
import ProductSkeleton from '../components/ProductSkeleton'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { useToast } from '../hooks/useToast'
import { productsApi } from '../services/productsApi'
import { getErrorMessage } from '../utils/errors'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { isAuthenticated } = useAuth()
  const { addItem } = useCart()
  const { notify } = useToast()
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!isAuthenticated) return
    let active = true
    productsApi.get(id)
      .then((item) => { if (active) setResult({ id, product: item, error: '' }) })
      .catch((requestError) => { if (active) setResult({ id, product: null, error: getErrorMessage(requestError, 'We could not load this product.') }) })
    return () => { active = false }
  }, [id, isAuthenticated])

  if (!isAuthenticated) {
    return (
      <div className="detail-prompt">
        <span><LockKeyhole size={25} /></span>
        <h1>Sign in to see the details.</h1>
        <p>Product details are available to signed-in shoppers.</p>
        <Link className="button button--dark" to="/login">Sign in <ArrowRight size={16} /></Link>
      </div>
    )
  }

  const loading = isAuthenticated && result?.id !== id
  const product = result?.id === id ? result.product : null
  const error = result?.id === id ? result.error : ''
  if (loading) return <div className="section detail-loading"><ProductSkeleton count={1} /></div>
  if (error || !product) {
    return (
      <div className="detail-error">
        <span className="eyebrow">NOT FOUND / 404</span>
        <h1>This piece has moved on.</h1>
        <p>{error || 'The product could not be found.'}</p>
        <Link className="button button--dark" to="/products"><ArrowLeft size={16} /> Back to the collection</Link>
      </div>
    )
  }

  return (
    <section className="detail-page">
      <Link className="back-link" to="/products"><ArrowLeft size={16} /> Back to the collection</Link>
      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.title} onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />
          <span className="detail-image__fallback">FORMA GOODS / OBJECT NO. 01</span>
        </div>
        <div className="detail-info">
          <span className="eyebrow">A FORMA EVERYDAY ESSENTIAL</span>
          <h1>{product.title}</h1>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <div className="detail-divider" />
          <p className="detail-copy">The store currently provides an image, title, and price for this product. Additional specifications aren’t available through the product API.</p>
          <button
            className="button button--dark detail-add"
            type="button"
            onClick={() => {
              addItem(product)
              notify(`${product.title} added to your bag.`)
            }}
          >
            Add to bag <Plus size={17} />
          </button>
          <div className="detail-assurance"><ShieldCheck size={17} /><span>Thoughtful objects. Clear, honest pricing.</span></div>
          <div className="detail-meta"><span>PRODUCT</span><span>{product._id}</span></div>
        </div>
      </div>
    </section>
  )
}
