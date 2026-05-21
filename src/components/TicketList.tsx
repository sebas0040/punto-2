import { useMemo, useState } from 'react'
import { useTickets } from '../api/tickets.queries'
import './TicketList.css'

const statusOptions = ['ABIERTO', 'EN_PROCESO', 'PENDIENTE', 'RESUELTO', 'CERRADO']
const priorityOptions = ['BAJA', 'MEDIA', 'ALTA', 'CRITICA']

function formatLabel(value: string | null) {
  if (!value) return 'Sin categoría'
  return value.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase())
}

function formatDate(value: string | null) {
  if (!value) return '-'
  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export default function TicketList() {
  const [statusFilter, setStatusFilter] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [search, setSearch] = useState('')
  const { data: tickets, isLoading, isError, error, refetch } = useTickets()

  const categories = useMemo(() => {
    if (!tickets) return []
    const unique = Array.from(
      new Set(tickets.map((ticket) => ticket.categoriaNombre ?? 'Sin categoría')),
    )
    return unique.sort()
  }, [tickets])

  const filteredTickets = useMemo(() => {
    if (!tickets) return []

    return tickets.filter((ticket) => {
      const matchesStatus = statusFilter ? ticket.status === statusFilter : true
      const matchesPriority = priorityFilter ? ticket.prioridad === priorityFilter : true
      const matchesCategory = categoryFilter
        ? (ticket.categoriaNombre ?? 'Sin categoría') === categoryFilter
        : true
      const normalizedSearch = search.trim().toLowerCase()
      const matchesSearch = normalizedSearch
        ? [ticket.titulo, ticket.descripcion, ticket.categoriaNombre, ticket.asignadoAUsername]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
            .includes(normalizedSearch)
        : true

      return matchesStatus && matchesPriority && matchesCategory && matchesSearch
    })
  }, [tickets, statusFilter, priorityFilter, categoryFilter, search])

  return (
    <section className="ticket-list">
      <div className="ticket-list__header">
        <div>
          <h2>Tickets</h2>
          <p className="ticket-list__subtitle">
            Consulta los tickets existentes y filtra por estado, prioridad o categoría.
          </p>
        </div>
        <div className="ticket-list__stats">
          <span>{tickets ? `${tickets.length} tickets totales` : 'Cargando...'}</span>
          <span>{filteredTickets.length} resultados</span>
        </div>
      </div>

      <div className="ticket-list__filters">
        <label>
          Estado
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="">Todos</option>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {formatLabel(status)}
              </option>
            ))}
          </select>
        </label>

        <label>
          Prioridad
          <select value={priorityFilter} onChange={(event) => setPriorityFilter(event.target.value)}>
            <option value="">Todos</option>
            {priorityOptions.map((priority) => (
              <option key={priority} value={priority}>
                {formatLabel(priority)}
              </option>
            ))}
          </select>
        </label>

        <label>
          Categoría
          <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
            <option value="">Todas</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="ticket-list__search">
          Buscar
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Título, descripción o técnico"
          />
        </label>
      </div>

      {isLoading && <div className="ticket-list__state">Cargando tickets...</div>}
      {isError && (
        <div className="ticket-list__state ticket-list__state--error">
          No se pudieron cargar los tickets. {error instanceof Error ? error.message : ''}
          <button type="button" onClick={() => refetch()}>
            Reintentar
          </button>
        </div>
      )}

      {!isLoading && !isError && filteredTickets.length === 0 && (
        <div className="ticket-list__state">No hay tickets que coincidan con los filtros.</div>
      )}

      {!isLoading && !isError && filteredTickets.length > 0 && (
        <div className="ticket-table-wrapper">
          <table className="ticket-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Estado</th>
                <th>Prioridad</th>
                <th>Categoría</th>
                <th>Asignado a</th>
                <th>Creado</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.titulo}</td>
                  <td>{formatLabel(ticket.status)}</td>
                  <td>{formatLabel(ticket.prioridad)}</td>
                  <td>{ticket.categoriaNombre ?? 'Sin categoría'}</td>
                  <td>{ticket.asignadoAUsername ?? 'No asignado'}</td>
                  <td>{formatDate(ticket.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
