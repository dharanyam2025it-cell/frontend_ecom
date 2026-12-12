import { useState } from 'react'
import { ImagePlus, X } from 'lucide-react'

export default function ProductForm({ product, busy, onCancel, onSubmit }) {
  const [values, setValues] = useState({
    title: product?.title || '',
    price: product ? String(product.price) : '',
    image: product?.image || '',
  })
  const [errors, setErrors] = useState({})

  const change = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
    setErrors((current) => ({ ...current, [event.target.name]: '' }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!values.title.trim() || values.title.trim().length > 200) nextErrors.title = 'Enter a title of up to 200 characters.'
    if (values.price === '' || !Number.isFinite(Number(values.price)) || Number(values.price) < 0) nextErrors.price = 'Enter a valid, non-negative price.'
    if (!values.image.trim() || values.image.trim().length > 2048) nextErrors.image = 'Add a valid image address of up to 2,048 characters.'
    else {
      try {
        const url = new URL(values.image)
        if (!['http:', 'https:'].includes(url.protocol)) nextErrors.image = 'Use an image address beginning with https:// or http://.'
      } catch {
        nextErrors.image = 'Enter a valid image address.'
      }
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    onSubmit({
      title: values.title.trim(),
      price: Number(values.price),
      image: values.image.trim(),
    })
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !busy) onCancel()
    }}>
      <section className="product-form-modal" role="dialog" aria-modal="true" aria-labelledby="product-form-title">
        <div className="modal-heading">
          <div><span className="eyebrow">{product ? 'EDIT YOUR LISTING' : 'ADD TO THE COLLECTION'}</span><h2 id="product-form-title">{product ? 'Refine this piece.' : 'Make something available.'}</h2></div>
          <button type="button" className="modal-close" onClick={onCancel} disabled={busy} aria-label="Close dialog"><X size={19} /></button>
        </div>
        <form className="product-form" onSubmit={submit} noValidate>
          <label className="form-field">
            <span>Product title</span>
            <input autoFocus name="title" value={values.title} onChange={change} maxLength={200} placeholder="e.g. Studio ceramic cup" aria-invalid={Boolean(errors.title)} />
            {errors.title && <small className="field-error">{errors.title}</small>}
          </label>
          <label className="form-field">
            <span>Price <small>INR</small></span>
            <input name="price" value={values.price} onChange={change} type="number" min="0" step="0.01" placeholder="0.00" aria-invalid={Boolean(errors.price)} />
            {errors.price && <small className="field-error">{errors.price}</small>}
          </label>
          <label className="form-field">
            <span>Image URL</span>
            <div className="input-with-icon"><ImagePlus size={17} /><input name="image" value={values.image} onChange={change} type="url" maxLength={2048} placeholder="https://…" aria-invalid={Boolean(errors.image)} /></div>
            {errors.image && <small className="field-error">{errors.image}</small>}
          </label>
          {values.image && !errors.image && (
            <div className="product-form__preview">
              <img src={values.image} alt="Product image preview" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} />
              <span>IMAGE PREVIEW</span>
            </div>
          )}
          <div className="modal-actions">
            <button type="button" className="button button--outline" onClick={onCancel} disabled={busy}>Cancel</button>
            <button type="submit" className="button button--dark" disabled={busy}>{busy ? 'Saving…' : product ? 'Save changes' : 'Create product'}</button>
          </div>
        </form>
      </section>
    </div>
  )
}
