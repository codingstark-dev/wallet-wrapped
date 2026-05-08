import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import type { WrappedResponse } from '../types'

const API_BASE = import.meta.env.VITE_API_URL ?? '/api'

export function useWrapped(wallet: string) {
  return useQuery<WrappedResponse>({
    queryKey: ['wrapped', wallet],
    queryFn: async () => {
      const { data } = await axios.get<WrappedResponse>(
        `${API_BASE}/wrapped/${wallet}`
      )
      return data
    },
    staleTime: 60_000,
    enabled: wallet.length > 40,
    retry: 2,
  })
}
