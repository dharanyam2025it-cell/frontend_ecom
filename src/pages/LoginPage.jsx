import { useState } from 'react'
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Sparkles } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useToast } from '../hooks/useToast'
import { getErrorMessage } from '../utils/errors'

export default function LoginPage() {
  const { login } = useAuth()
  const { notify } = useToast()
  const location = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState(location.state?.email || '')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const user = await login({ email: email.trim(), password })
      notify('Welcome back. Good to have you here.')
      const destination = location.state?.from?.pathname
        || (user.role === 'seller' || user.role === 'admin' ? '/seller' : '/products')
      navigate(destination, { replace: true })
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'We could not sign you in.'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-story auth-story--login">
        <div className="auth-story__top"><span className="eyebrow">WELCOME BACK</span><span className="auth-story__index">FORMA / 01</span></div>
        <div className="auth-story__main">
          <span className="auth-story__symbol"><Sparkles size={20} /></span>
          <h1>Good things<br />are waiting <em>for you.</em></h1>
          <p>Pick up where you left off. Your next everyday favourite is just around the corner.</p>
        </div>
        <div className="auth-story__bottom"><span>THOUGHTFULLY SELECTED</span><span>01 — 04</span></div>
      </div>
      <div className="auth-form-wrap">
        <Link className="back-link auth-back" to="/"><ArrowLeft size={15} /> Back to Forma</Link>
        <div className="auth-form-content">
          <span className="eyebrow"><LockKeyhole size={13} /> YOUR FORMA ACCOUNT</span>
          <h2>Sign in.</h2>
          <p className="auth-subtitle">A little more considered, every day.</p>
          {error && <div className="inline-notice inline-notice--error" role="alert">{error}</div>}
          <form className="auth-form" onSubmit={submit}>
            <label className="form-field">
              <span>Email address</span>
              <input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required placeholder="you@example.com" />
            </label>
            <label className="form-field">
              <span>Password</span>
              <div className="password-input">
                <input autoComplete="current-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} required maxLength={72} placeholder="Your password" />
                <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
            </label>
            <button className="button button--dark auth-submit" type="submit" disabled={busy}>
              {busy ? <span className="spinner" /> : <>Sign in <ArrowRight size={17} /></>}
            </button>
          </form>
          <p className="auth-switch">New to Forma? <Link to="/register">Create an account <ArrowRight size={14} /></Link></p>
          <p className="auth-security"><LockKeyhole size={13} /> Your sign-in is protected by the Forma API.</p>
        </div>
      </div>
    </section>
  )
}
