import { API_URL } from './config'

// CREATE project
export const create = async (project, token) => {
  const response = await fetch(`${API_URL}/api/projects`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(project)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Creation failed')
  }

  return data
}

// READ projects
export const list = async (token) => {
  const response = await fetch(`${API_URL}/api/projects`, {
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

// UPDATE project
export const update = async (id, project, token) => {
  const response = await fetch(`${API_URL}/api/projects/${id}`, {
    method: 'PUT',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(project)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Update failed')
  }

  return data
}

// DELETE project
export const remove = async (id, token) => {
  const response = await fetch(`${API_URL}/api/projects/${id}`, {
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