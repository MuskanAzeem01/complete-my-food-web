
import { Navigate } from 'react-router-dom'

export default function AdminRoute({ children }) {
    const token = localStorage.getItem('spicybite-token')
    const user = JSON.parse(
        localStorage.getItem('spicybite-user') || 'null'
    )

    if (!token) {
        return <Navigate to="/login" replace />
    }

    if (user?.role !== 'admin') {
        return <Navigate to="/" replace />
    }

    return children
}
