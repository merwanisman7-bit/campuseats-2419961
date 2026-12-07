import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function RoleRoute({ roles }) {
  const { user, role, loading } = useAuth()

  if (loading) return <p className="muted" role="status">Checking login…</p>
  if (!user) return <Navigate to="/login" replace />
  if (!roles.includes(role)) return <p>This page is for {roles.join(' or ')} accounts.</p>
  return <Outlet />
}

export default RoleRoute
