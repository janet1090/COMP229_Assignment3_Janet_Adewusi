import { API_URL } from './config'

// CREATE user
export const create = async (user) => {
  const response = await fetch(`${API_URL}/api/users`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(user)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Registration failed')
  }

  return data
}

// READ users
export const list = async (token) => {
  const response = await fetch(`${API_URL}/api/users`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Retrieval failed')
  }

  return data
}

// UPDATE user
export const update = async (id, user, token) => {
  const response = await fetch(`${API_URL}/api/users/${id}`, {
    method: 'PUT',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(user)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Update failed')
  }

  return data
}

// DELETE user
export const remove = async (id, token) => {
  const response = await fetch(`${API_URL}/api/users/${id}`, {
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${token}`
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Deletion failed')
  }

  return data
}