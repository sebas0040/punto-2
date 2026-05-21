import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import TicketList from '../components/TicketList'
import './Dashboard.css'

export default function DashboardPage() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="dashboard-page dashboard-page--tickets">
      <section className="dashboard-card dashboard-card--hero">
        <div>
          <p className="dashboard-card__label">Panel de tickets</p>
          <h1>Bienvenido{user ? `, ${user}` : ''}</h1>
          <p>Revisa los tickets actuales, filtra por estado, prioridad y categoría, y mantén el control de tu equipo.</p>
        </div>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </section>

      <TicketList />
    </main>
  )
}
