import { apiClient, type ApiResponse } from './client'
import type { DashboardSnapshot } from '../types/api'

export async function fetchDashboard(): Promise<DashboardSnapshot> {
  const response = await apiClient.get<ApiResponse<DashboardSnapshot>>('/dashboard')
  return response.data.data
}

