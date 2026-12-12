import { PackageSearch } from 'lucide-react'

export default function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon"><PackageSearch size={25} /></span>
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </div>
  )
}
