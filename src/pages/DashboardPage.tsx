import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Dashboard.css'

export default function DashboardPage() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <h1>Bienvenido{user ? `, ${user}` : ''}</h1>
        <p>Ya estás autenticado y puedes usar los endpoints protegidos.</p>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </section>
    </main>
  )
}
