import { http } from './http'

export interface LoginCredentials {
  username: string
  password: string
}

export interface AuthPayload {
  token: string
  username?: string
}

export async function login(credentials: LoginCredentials) {
  const response = await http<{ success: boolean; message: string; data: AuthPayload }>('/auth/login', {
    method: 'POST',
    body: credentials,
  })

  if (!response?.success) {
    throw new Error(response?.message || 'Login fallido')
  }

  return response.data
}
