import { Link, useParams } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import CategoryFilter from '../components/CategoryFilter.jsx'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorMenu({ vendor, uid }) {
  const [saved, setSaved] = useLocalStorage(uid ? 'ce-category-' + uid : null, 'All')

  const categories = ['All', ...new Set(vendor.menu.map((item) => item.category))]
  const active = categories.includes(saved) ? saved : 'All'
  const visibleItems =
    active === 'All'
      ? vendor.menu
      : vendor.menu.filter((item) => item.category === active)

  return (
    <>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <CategoryFilter
        categories={categories}
        active={active}
        onSelect={setSaved}
      />
      <MenuList items={visibleItems} />
    </>
  )
}

function VendorPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const { vendors, loading, error, reload } = useVendors()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const vendor = vendors.find((v) => v.id === id)

  if (!vendor) {
    return (
      <div className="card">
        <h2>Vendor not found</h2>
        <p className="muted">There is no vendor with the id "{id}".</p>
        <Link to="/">Back to vendors</Link>
      </div>
    )
  }

  return <VendorMenu key={user ? user.uid : 'guest'} vendor={vendor} uid={user ? user.uid : null} />
}

export default VendorPage
