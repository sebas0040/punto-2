import { http } from './http'

export interface TicketResponse {
  id: number
  titulo: string
  descripcion: string
  status: string
  prioridad: string
  categoriaId: number | null
  categoriaNombre: string | null
  creadoPorId: number | null
  creadoPorUsername: string | null
  asignadoAId: number | null
  asignadoAUsername: string | null
  asignadoANombreCompleto: string | null
  createdAt: string
  updatedAt: string | null
  closedAt: string | null
}

interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export async function getTickets() {
  const response = await http<ApiResponse<TicketResponse[]>>('/tickets')
  return response.data
}
