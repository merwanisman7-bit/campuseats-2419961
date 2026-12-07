import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import CategoryFilter from '../components/CategoryFilter.jsx'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorView({ uid }) {
  const { id } = useParams()
  const [saved, setSaved] = useLocalStorage(uid ? 'ce-category-' + uid : null, 'All')
  const { vendor, menu, categories, active, loading, error } = useVendor(id, saved)

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }))

  return (
    <>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <CategoryFilter categories={categories} active={active} onSelect={setSaved} />
      <MenuList items={items} />
    </>
  )
}

function VendorPage() {
  const { user } = useAuth()
  return <VendorView key={user ? user.uid : 'guest'} uid={user ? user.uid : null} />
}

export default VendorPage
