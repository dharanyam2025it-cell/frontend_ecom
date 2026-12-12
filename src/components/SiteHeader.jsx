import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { useToast } from '../hooks/useToast'

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { isAuthenticated, user, logout } = useAuth()
  const { itemCount, clearCart } = useCart()
  const { notify } = useToast()
  const navigate = useNavigate()

  const signOut = () => {
    logout()
    clearCart()
    setMenuOpen(false)
    notify('You have been signed out.')
    navigate('/')
  }

  const closeMenu = () => setMenuOpen(false)
  const navClass = ({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" to="/" aria-label="Forma home" onClick={closeMenu}>
          <span className="brand__mark">F</span>
          <span>forma<span className="brand__period">.</span></span>
        </Link>

        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
          <NavLink className={navClass} to="/products" onClick={closeMenu}>Shop all</NavLink>
          {user?.role === 'seller' || user?.role === 'admin'
            ? <NavLink className={navClass} to="/seller" onClick={closeMenu}>Studio</NavLink>
            : null}
          <Link className="nav-link nav-link--mobile" to="/cart" onClick={closeMenu}>Shopping bag ({itemCount})</Link>
          {!isAuthenticated && <NavLink className="nav-link nav-link--mobile" to="/login" onClick={closeMenu}>Sign in</NavLink>}
          {isAuthenticated && <button className="nav-link nav-link--mobile nav-link--button" type="button" onClick={signOut}>Sign out</button>}
        </nav>

        <div className="header-actions">
          <Link className="bag-link" to="/cart" aria-label={`Shopping bag, ${itemCount} items`}>
            <ShoppingBag size={19} strokeWidth={1.7} />
            <span className="bag-link__count">{itemCount}</span>
          </Link>
          {isAuthenticated
            ? <button className="header-account" type="button" onClick={signOut}>Sign out <ArrowUpRight size={14} /></button>
            : <Link className="header-account" to="/login">Sign in <ArrowUpRight size={14} /></Link>}
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}
