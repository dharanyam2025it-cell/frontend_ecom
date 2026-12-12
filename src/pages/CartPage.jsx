import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import { formatPrice } from '../utils/formatPrice'
import { useCart } from '../hooks/useCart'

export default function CartPage() {
  const { items, itemCount, subtotal, setQuantity, removeItem } = useCart()

  return (
    <section className="cart-page">
      <div className="cart-heading"><span className="eyebrow">YOUR EVERYDAY FINDS / {String(itemCount).padStart(2, '0')}</span><h1>Your bag<span className="heading-period">.</span></h1></div>
      {items.length === 0 ? (
        <EmptyState
          title="Nothing in your bag. Yet."
          message="The best things are the ones you choose with care. Take a look around."
          action={<Link className="button button--dark" to="/products"><ShoppingBag size={16} /> Explore the collection</Link>}
        />
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => (
              <article className="cart-item" key={item._id}>
                <Link to={`/products/${item._id}`} className="cart-item__image"><img src={item.image} alt={item.title} onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} /></Link>
                <div className="cart-item__details">
                  <Link to={`/products/${item._id}`} className="cart-item__title">{item.title}</Link>
                  <span className="cart-item__price">{formatPrice(item.price)}</span>
                  <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                    <button type="button" aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => setQuantity(item._id, item.quantity - 1)}><Minus size={13} /></button>
                    <span>{item.quantity}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(item._id, item.quantity + 1)}><Plus size={13} /></button>
                  </div>
                </div>
                <div className="cart-item__end">
                  <strong>{formatPrice(Number(item.price) * item.quantity)}</strong>
                  <button type="button" onClick={() => removeItem(item._id)} aria-label={`Remove ${item.title}`}><Trash2 size={16} /></button>
                </div>
              </article>
            ))}
            <Link to="/products" className="back-link cart-continue"><ArrowLeft size={15} /> Continue exploring</Link>
          </div>
          <aside className="cart-summary">
            <span className="eyebrow">A LITTLE SUMMARY</span>
            <h2>Good choices.</h2>
            <div className="cart-summary__row"><span>Subtotal · {itemCount} {itemCount === 1 ? 'item' : 'items'}</span><strong>{formatPrice(subtotal)}</strong></div>
            <div className="cart-summary__row"><span>Shipping</span><span>Unavailable</span></div>
            <div className="cart-summary__total"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
            <p className="cart-summary__note">This is a session-only bag. Checkout and order placement aren’t available through the current store API.</p>
            <span className="cart-summary__seal"><ShoppingBag size={15} /> GOOD THINGS, WELL CHOSEN</span>
            <Link className="text-link" to="/products">Keep browsing <ArrowRight size={15} /></Link>
          </aside>
        </div>
      )}
    </section>
  )
}
