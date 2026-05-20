import { useNavigate } from 'react-router-dom'
import { clearToken } from '../auth'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    clearToken()
    navigate('/login', { replace: true })
  }

  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <h1>Bienvenido al backend de tickets</h1>
        <p>Ya estás autenticado y puedes usar los endpoints protegidos.</p>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </section>
    </main>
  )
}

export default Dashboard
