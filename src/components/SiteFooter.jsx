import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="footer-brand">
          <Link className="brand brand--footer" to="/">
            <span className="brand__mark">F</span>
            <span>forma<span className="brand__period">.</span></span>
          </Link>
          <p>Good things, made for<br />the everyday.</p>
        </div>
        <div className="footer-column">
          <span className="footer-label">Explore</span>
          <Link to="/products">Shop all</Link>
          <Link to="/cart">Your bag</Link>
        </div>
        <div className="footer-column">
          <span className="footer-label">Your account</span>
          <Link to="/login">Sign in</Link>
          <Link to="/register">Create an account</Link>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Forma Goods Co.</span>
        <span>Thoughtfully selected. Made to last.</span>
      </div>
    </footer>
  )
}
