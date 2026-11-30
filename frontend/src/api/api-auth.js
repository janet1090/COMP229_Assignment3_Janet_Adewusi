import { API_URL } from './config'

export const signin = async (user) => {
  const response = await fetch(`${API_URL}/auth/signin`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(user)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Sign in failed')
  }

  return data
}

export const signout = async () => {
  const response = await fetch(`${API_URL}/auth/signout`, {
    method: 'GET'
  })

  if (!response.ok) {
    throw new Error('Sign out failed')
  }

  return response.json()
}