import { useEffect, useState } from 'react'
import { subscribeToVendor, subscribeToMenu } from '../services/vendors.js'

export function useVendor(vendorId, requested = 'All') {
  const [vendor, setVendor] = useState(undefined)
  const [categories, setCategories] = useState([])
  const [menu, setMenu] = useState([])
  const [error, setError] = useState(null)

  const active =
    categories.length === 0 || categories.includes(requested) ? requested : 'All'

  useEffect(() => {
    const stopVendor = subscribeToVendor(vendorId, setVendor, (err) => setError(err.message))
    const stopAll = subscribeToMenu(
      vendorId,
      'All',
      (items) => setCategories(['All', ...new Set(items.map((item) => item.category))]),
      (err) => setError(err.message),
    )
    return () => {
      stopVendor()
      stopAll()
    }
  }, [vendorId])

  useEffect(() => {
    return subscribeToMenu(vendorId, active, setMenu, (err) => setError(err.message))
  }, [vendorId, active])

  return { vendor, menu, categories, active, loading: vendor === undefined && !error, error }
}
