import { API_URL } from './config'

// CREATE contact
export const create = async (contact, token) => {
  const response = await fetch(`${API_URL}/api/contacts`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(contact)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Creation failed')
  }

  return data
}

// READ contacts
export const list = async (token) => {
  const response = await fetch(`${API_URL}/api/contacts`, {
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

// UPDATE contact
export const update = async (id, contact, token) => {
  const response = await fetch(`${API_URL}/api/contacts/${id}`, {
    method: 'PUT',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(contact)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Update failed')
  }

  return data
}

// DELETE contact
export const remove = async (id, token) => {
  const response = await fetch(`${API_URL}/api/contacts/${id}`, {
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