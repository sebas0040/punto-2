import { useQuery } from '@tanstack/react-query'
import { getTickets, type TicketResponse } from './tickets'

export const ticketKeys = {
  all: ['tickets'] as const,
}

export function useTickets() {
  return useQuery<TicketResponse[]>({
    queryKey: ticketKeys.all,
    queryFn: getTickets,
    retry: 1,
    refetchOnWindowFocus: false,
  })
}
