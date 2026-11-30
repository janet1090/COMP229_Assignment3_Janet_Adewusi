import { API_URL } from './config'

// CREATE qualification
export const create = async (qualification, token) => {
  const response = await fetch(`${API_URL}/api/qualifications`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(qualification)
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Creation failed')
  }

  return data
}

// READ qualifications
export const list = async (token) => {
  const response = await fetch(`${API_URL}/api/qualifications`, {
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

// UPDATE qualification
export const update = async (id, qualification, token) => {
  const response = await fetch(
    `${API_URL}/api/qualifications/${id}`,
    {
      method: 'PUT',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(qualification)
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Update failed')
  }

  return data
}

// DELETE qualification
export const remove = async (id, token) => {
  const response = await fetch(
    `${API_URL}/api/qualifications/${id}`,
    {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`
      }
    }
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Deletion failed')
  }

  return data
}