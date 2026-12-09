import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../Context/authContext.js'

export default function ProtectedRoute() {
  const { usuario } = useAuth()
  const location = useLocation()

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: location }} />
  }

  return <Outlet />
}
