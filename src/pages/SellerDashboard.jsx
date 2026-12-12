import { useCallback, useEffect, useState } from 'react'
import { ArrowDownUp, ArrowLeft, ArrowUpRight, Boxes, CirclePlus, ExternalLink, LayoutDashboard, Pencil, ShieldCheck, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import ProductForm from '../components/ProductForm'
import { formatPrice } from '../utils/formatPrice'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { productsApi } from '../services/productsApi'
import { getErrorMessage } from '../utils/errors'

export default function SellerDashboard() {
  const { user } = useAuth()
  const { notify } = useToast()
  const isAdmin = user?.role === 'admin'
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [saving, setSaving] = useState(false)
  const [deletingProduct, setDeletingProduct] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [sortAscending, setSortAscending] = useState(false)

  const loadProducts = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      const items = await productsApi.list(100)
      setProducts(items)
    } catch (error) {
      setLoadError(getErrorMessage(error, 'We could not load your product list.'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    productsApi.list(100)
      .then((items) => { if (active) setProducts(items) })
      .catch((error) => { if (active) setLoadError(getErrorMessage(error, 'We could not load your product list.')) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const sortedProducts = [...products].sort((a, b) => {
    const result = new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
    return sortAscending ? result : -result
  })

  const openCreate = () => {
    setEditingProduct(null)
    setFormOpen(true)
  }

  const openEdit = (product) => {
    setEditingProduct(product)
    setFormOpen(true)
  }

  const saveProduct = async (payload) => {
    setSaving(true)
    try {
      if (editingProduct) {
        await productsApi.update(editingProduct._id, payload)
        notify('Your product changes have been saved.')
      } else {
        await productsApi.create(payload)
        notify('Your product has been added to the collection.')
      }
      setFormOpen(false)
      await loadProducts()
    } catch (error) {
      notify(getErrorMessage(error, 'We could not save this product.'), 'error')
    } finally {
      setSaving(false)
    }
  }

  const removeProduct = async () => {
    setDeleting(true)
    try {
      await productsApi.remove(deletingProduct._id)
      notify('Product removed from the collection.')
      setDeletingProduct(null)
      await loadProducts()
    } catch (error) {
      notify(getErrorMessage(error, 'We could not remove this product.'), 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <Link className="dashboard-sidebar__brand" to="/"><span className="brand__mark">F</span><span>forma<span className="brand__period">.</span></span></Link>
        <span className="dashboard-sidebar__label">WORKSPACE</span>
        <div className="dashboard-sidebar__nav">
          <a className="dashboard-side-link dashboard-side-link--active" href="#overview"><LayoutDashboard size={17} /> Overview</a>
          <a className="dashboard-side-link" href="#products"><Boxes size={17} /> Products</a>
        </div>
        <div className="dashboard-sidebar__bottom">
          <span className="dashboard-user-initial">{String(user?.useremail || 'F').slice(0, 1).toUpperCase()}</span>
          <div><strong>{isAdmin ? 'Administrator' : 'Seller account'}</strong><span>{user?.useremail}</span></div>
        </div>
      </aside>

      <main className="dashboard-main">
        <div className="dashboard-topbar"><Link className="back-link" to="/"><ArrowLeft size={15} /> Back to store</Link><span className="dashboard-role"><ShieldCheck size={15} /> {isAdmin ? 'ADMINISTRATOR' : 'SELLER STUDIO'}</span></div>
        <section className="dashboard-welcome" id="overview">
          <div><span className="eyebrow">YOUR FORMA STUDIO / {isAdmin ? 'ADMIN' : 'SELLER'}</span><h1>Good morning<span className="heading-period">.</span></h1><p>Thoughtful products start with thoughtful people. Here’s your workspace.</p></div>
          <button className="button button--dark" type="button" onClick={openCreate}><CirclePlus size={17} /> Add a product</button>
        </section>

        <section className="dashboard-stats" aria-label="Product summary">
          <div className="dashboard-stat"><span className="dashboard-stat__label">CATALOG ITEMS LOADED</span><strong>{loading ? '—' : products.length}</strong><span>Up to 100 from the store API</span></div>
          <div className="dashboard-stat"><span className="dashboard-stat__label">ACCOUNT TYPE</span><strong className="dashboard-stat__role">{isAdmin ? 'Admin' : 'Seller'}</strong><span>Verified by your sign-in token</span></div>
          <div className="dashboard-stat dashboard-stat--accent"><span className="dashboard-stat__label">CREATE SOMETHING</span><strong><CirclePlus size={20} /> New product</strong><button type="button" onClick={openCreate}>Add a listing <ArrowUpRight size={14} /></button></div>
        </section>

        <section className="dashboard-products" id="products">
          <div className="dashboard-section-heading">
            <div><span className="eyebrow">YOUR PRODUCT WORKSPACE</span><h2>Product list<span className="heading-period">.</span></h2></div>
            <button type="button" className="sort-button" onClick={() => setSortAscending((current) => !current)}><ArrowDownUp size={15} /> {sortAscending ? 'Oldest first' : 'Recently added'}</button>
          </div>
          <div className="dashboard-api-note"><ShieldCheck size={17} /><span>Every change is verified by the backend. Seller accounts can only edit or remove their own listings; admins can manage all products.</span></div>
          {loadError && <div className="inline-notice inline-notice--error" role="alert">{loadError}<button type="button" onClick={loadProducts}>Try again</button></div>}
          {!loadError && (
            <div className="product-table-wrap">
              {loading ? (
                <div className="dashboard-table-loading"><span className="spinner spinner--dark" /> Loading products…</div>
              ) : products.length === 0 ? (
                <EmptyState title="A clean slate." message="Your product list is empty for now. Add your first product to get started." action={<button className="button button--dark button--small" type="button" onClick={openCreate}><CirclePlus size={15} /> Add a product</button>} />
              ) : (
                <table className="product-table">
                  <thead><tr><th>PRODUCT</th><th>PRICE</th><th>ADDED</th><th className="product-table__actions">ACTIONS</th></tr></thead>
                  <tbody>
                    {sortedProducts.map((product) => {
                      const knownOtherSeller = product.sellerId && product.sellerId !== user?.sub && !isAdmin
                      return (
                        <tr key={product._id}>
                          <td>
                            <div className="table-product">
                              <div className="table-product__image"><img src={product.image} alt="" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} /></div>
                              <div><strong>{product.title}</strong><span>#{product._id.slice(-8)}</span></div>
                            </div>
                          </td>
                          <td className="table-price">{formatPrice(product.price)}</td>
                          <td className="table-date">{product.createdAt ? new Date(product.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}</td>
                          <td className="table-actions">
                            <Link to={`/products/${product._id}`} className="table-icon-button" aria-label={`View ${product.title}`} title="View product"><ExternalLink size={16} /></Link>
                            {!knownOtherSeller && <button className="table-icon-button" type="button" onClick={() => openEdit(product)} aria-label={`Edit ${product.title}`} title="Edit product"><Pencil size={16} /></button>}
                            {!knownOtherSeller && <button className="table-icon-button table-icon-button--danger" type="button" onClick={() => setDeletingProduct(product)} aria-label={`Delete ${product.title}`} title="Delete product"><Trash2 size={16} /></button>}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              )}
            </div>
          )}
          {!loading && products.length === 100 && <p className="dashboard-limit-note">Showing the first 100 catalog items, the maximum supported by this API.</p>}
        </section>
      </main>

      {formOpen && <ProductForm product={editingProduct} busy={saving} onCancel={() => setFormOpen(false)} onSubmit={saveProduct} />}
      {deletingProduct && (
        <ConfirmDialog
          title="Remove this product?"
          message={`“${deletingProduct.title}” will be deleted from the store. This action cannot be undone.`}
          confirmLabel="Delete product"
          busy={deleting}
          onConfirm={removeProduct}
          onCancel={() => setDeletingProduct(null)}
        />
      )}
    </div>
  )
}
