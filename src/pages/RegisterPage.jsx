import { useState } from 'react'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { getErrorMessage } from '../utils/errors'

export default function RegisterPage() {
  const { register } = useAuth()
  const { notify } = useToast()
  const navigate = useNavigate()
  const [values, setValues] = useState({ username: '', email: '', password: '', role: 'buyer' })
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const change = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
    setFieldErrors((current) => ({ ...current, [event.target.name]: '' }))
  }

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!/^[a-zA-Z0-9_]{3,30}$/.test(values.username.trim())) nextErrors.username = 'Use 3–30 letters, numbers, or underscores.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (values.password.length < 8 || values.password.length > 72 || !/[a-z]/.test(values.password) || !/[A-Z]/.test(values.password) || !/[0-9]/.test(values.password)) {
      nextErrors.password = 'Use 8–72 characters with an uppercase letter, lowercase letter, and number.'
    }
    setFieldErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setError('')
    setBusy(true)
    try {
      await register({
        username: values.username.trim(),
        email: values.email.trim(),
        password: values.password,
        role: values.role,
      })
      notify('Your account is ready. Sign in to explore.')
      navigate('/login', { replace: true, state: { email: values.email.trim() } })
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'We could not create your account.'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="auth-page auth-page--register">
      <div className="auth-story auth-story--register">
        <div className="auth-story__top"><span className="eyebrow">MAKE YOURSELF AT HOME</span><span className="auth-story__index">FORMA / 02</span></div>
        <div className="auth-story__main">
          <span className="auth-story__symbol"><Sparkles size={20} /></span>
          <h1>A little less,<br /><em>a little better.</em></h1>
          <p>Create your account to discover considered essentials and make your everyday a little more yours.</p>
        </div>
        <div className="auth-story__bottom"><span>BUY WELL. KEEP WELL.</span><span>02 — 04</span></div>
      </div>
      <div className="auth-form-wrap">
        <Link className="back-link auth-back" to="/"><ArrowLeft size={15} /> Back to Forma</Link>
        <div className="auth-form-content">
          <span className="eyebrow">START SOMETHING GOOD</span>
          <h2>Create account.</h2>
          <p className="auth-subtitle">Tell us a little about yourself.</p>
          {error && <div className="inline-notice inline-notice--error" role="alert">{error}</div>}
          <form className="auth-form" onSubmit={submit} noValidate>
            <label className="form-field">
              <span>Your name</span>
              <input autoComplete="username" name="username" value={values.username} onChange={change} maxLength={30} required placeholder="e.g. alex_morgan" aria-invalid={Boolean(fieldErrors.username)} />
              {fieldErrors.username && <small className="field-error">{fieldErrors.username}</small>}
            </label>
            <label className="form-field">
              <span>Email address</span>
              <input autoComplete="email" type="email" name="email" value={values.email} onChange={change} required placeholder="you@example.com" aria-invalid={Boolean(fieldErrors.email)} />
              {fieldErrors.email && <small className="field-error">{fieldErrors.email}</small>}
            </label>
            <label className="form-field">
              <span>Password</span>
              <div className="password-input">
                <input autoComplete="new-password" type={showPassword ? 'text' : 'password'} name="password" value={values.password} onChange={change} minLength={8} maxLength={72} required placeholder="At least 8 characters" aria-invalid={Boolean(fieldErrors.password)} />
                <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
              {fieldErrors.password && <small className="field-error">{fieldErrors.password}</small>}
            </label>
            <fieldset className="role-picker">
              <legend>I’m here as a</legend>
              <label className={values.role === 'buyer' ? 'role-option role-option--selected' : 'role-option'}>
                <input type="radio" name="role" value="buyer" checked={values.role === 'buyer'} onChange={change} />
                <span>Shopper</span><small>Discover goods for your everyday</small>
              </label>
              <label className={values.role === 'seller' ? 'role-option role-option--selected' : 'role-option'}>
                <input type="radio" name="role" value="seller" checked={values.role === 'seller'} onChange={change} />
                <span>Seller</span><small>Bring your products to Forma</small>
              </label>
            </fieldset>
            <button className="button button--dark auth-submit" type="submit" disabled={busy}>
              {busy ? <span className="spinner" /> : <>Create account <ArrowRight size={17} /></>}
            </button>
          </form>
          <p className="auth-switch">Already with us? <Link to="/login">Sign in <ArrowRight size={14} /></Link></p>
          <p className="auth-security">Admin accounts are created by the store team.</p>
        </div>
      </div>
    </section>
  )
}
