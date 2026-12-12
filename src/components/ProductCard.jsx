import { ArrowUpRight, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useToast } from '../hooks/useToast'
import { formatPrice } from '../utils/formatPrice'

export default function ProductCard({ product, compact = false }) {
  const { addItem } = useCart()
  const { notify } = useToast()

  const addToBag = (event) => {
    event.preventDefault()
    event.stopPropagation()
    addItem(product)
    notify(`${product.title} added to your bag.`)
  }

  return (
    <article className={`product-card${compact ? ' product-card--compact' : ''}`}>
      <Link to={`/products/${product._id}`} className="product-card__image-link" aria-label={`View ${product.title}`}>
        <div className="product-card__image-wrap">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden'
            }}
          />
          <span className="product-card__image-fallback">FORMA GOODS</span>
          <span className="product-card__view"><ArrowUpRight size={16} /></span>
        </div>
      </Link>
      <div className="product-card__info">
        <div>
          <Link to={`/products/${product._id}`} className="product-card__title">{product.title}</Link>
          <span className="product-card__price">{formatPrice(product.price)}</span>
        </div>
        <button type="button" className="product-card__add" onClick={addToBag} aria-label={`Add ${product.title} to bag`}>
          <ShoppingBag size={16} />
        </button>
      </div>
    </article>
  )
}
