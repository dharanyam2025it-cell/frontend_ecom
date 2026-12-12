import { Outlet } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'

export default function AppLayout() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="page-main"><Outlet /></main>
      <SiteFooter />
    </div>
  )
}
