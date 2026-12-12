import { useEffect, useMemo, useState } from 'react'
import { ArrowDownWideNarrow, LockKeyhole, Search, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import ProductCard from '../components/ProductCard'
import ProductSkeleton from '../components/ProductSkeleton'
import { useAuth } from '../hooks/useAuth'
import { productsApi } from '../services/productsApi'
import { getErrorMessage } from '../utils/errors'

export default function ProductsPage() {
  const { isAuthenticated } = useAuth()
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isAuthenticated) return
    let active = true
    productsApi.list(20)
      .then((items) => {
        if (active) {
          setError('')
          setProducts(items)
        }
      })
      .catch((requestError) => { if (active) setError(getErrorMessage(requestError, 'We could not load the collection.')) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [isAuthenticated])

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => product.title.toLowerCase().includes(search.trim().toLowerCase()))
    return filtered.sort((a, b) => {
      if (sort === 'price-low') return Number(a.price) - Number(b.price)
      if (sort === 'price-high') return Number(b.price) - Number(a.price)
      if (sort === 'name') return a.title.localeCompare(b.title)
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    })
  }, [products, search, sort])

  return (
    <div className="catalog-page">
      <section className="catalog-hero">
        <div className="catalog-hero__left"><span className="eyebrow">THE FORMA COLLECTION / 01</span><h1>Good things,<br /><em>well chosen.</em></h1></div>
        <div className="catalog-hero__right"><p>Useful, lasting pieces for the little rituals that make a day. Browse what’s here, find what feels like you.</p><span>THOUGHTFULLY SELECTED · ALWAYS</span></div>
        <div className="catalog-hero__index">01 <span /> COLLECTION</div>
      </section>

      <section className="section catalog-content">
        {!isAuthenticated ? (
          <div className="auth-prompt">
            <span><LockKeyhole size={24} /></span>
            <h2>The collection is just a sign-in away.</h2>
            <p>Our product catalog is available to signed-in shoppers.</p>
            <Link className="button button--dark" to="/login">Sign in to browse <SlidersHorizontal size={16} /></Link>
          </div>
        ) : (
          <>
            <div className="catalog-toolbar">
              <span className="catalog-count">{products.length} {products.length === 1 ? 'piece' : 'pieces'} <span>IN THE COLLECTION</span></span>
              <label className="search-field">
                <Search size={17} />
                <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find something…" aria-label="Search products by title" />
              </label>
              <label className="sort-field">
                <ArrowDownWideNarrow size={16} />
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
                  <option value="newest">Recently added</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </label>
            </div>
            {loading && <ProductSkeleton count={8} />}
            {!loading && error && <div className="inline-notice inline-notice--error" role="alert">{error}</div>}
            {!loading && !error && visibleProducts.length > 0 && (
              <div className="product-grid product-grid--catalog">
                {visibleProducts.map((product) => <ProductCard key={product._id} product={product} />)}
              </div>
            )}
            {!loading && !error && visibleProducts.length === 0 && products.length > 0 && (
              <EmptyState title="Nothing quite like that." message="Try another search. The good stuff might be under a different name." />
            )}
            {!loading && !error && products.length === 0 && (
              <EmptyState title="A fresh canvas." message="There are no products in the collection yet. Check back soon." />
            )}
            {!loading && !error && products.length > 0 && (
              <p className="catalog-footnote">Showing up to 20 products from the live store collection.</p>
            )}
          </>
        )}
      </section>
    </div>
  )
}
