import { apiClient, type ApiResponse } from './client'
import type { PositionRecord } from '../types/api'

export async function fetchPositions(accountId?: number): Promise<PositionRecord[]> {
  const response = await apiClient.get<ApiResponse<PositionRecord[]>>('/positions', {
    params: accountId ? { account_id: accountId } : undefined,
  })
  return response.data.data
}

export async function refreshPositions(): Promise<PositionRecord[]> {
  const response = await apiClient.post<
    ApiResponse<{ positions: PositionRecord[] }>
  >('/positions/refresh')
  return response.data.data.positions
}

