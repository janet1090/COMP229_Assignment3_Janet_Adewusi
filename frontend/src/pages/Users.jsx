import { useState, useEffect } from 'react'
import { list, update, remove } from '../api/api-user'

function Users() {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)

  const [values, setValues] = useState({
    name: '',
    email: ''
  })

  const auth = JSON.parse(
    sessionStorage.getItem('jwt') || 'null'
  )

  const isAdmin = auth?.user?.role === 'admin'
  const token = auth?.token

  useEffect(() => {
    const loadUsers = async () => {
      if (!isAdmin || !token) {
        setLoading(false)
        return
      }

      try {
        const data = await list(token)
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [token, isAdmin])

  const handleEdit = (user) => {
    setError('')
    setSuccess('')
    setEditingId(user._id)

    setValues({
      name: user.name,
      email: user.email
    })
  }

  const handleChange = (event) => {
    setValues({
      ...values,
      [event.target.name]: event.target.value
    })
  }

  const handleUpdate = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!isAdmin) return

    try {
      await update(editingId, values, token)

      setUsers(await list(token))
      setEditingId(null)
      setSuccess('User updated successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!isAdmin) return

    if (id === auth.user._id) {
      setError('You cannot delete your own account.')
      return
    }

    if (!window.confirm('Delete this user account?')) {
      return
    }

    setError('')
    setSuccess('')

    try {
      await remove(id, token)

      setUsers((previous) =>
        previous.filter((user) => user._id !== id)
      )

      if (editingId === id) {
        setEditingId(null)
      }

      setSuccess('User deleted successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  if (!isAdmin) {
    return (
      <main className="page-section">
        <h1>Access Denied</h1>
        <p>Only administrators can manage users.</p>
      </main>
    )
  }

  return (
    <main className="page-section">
      <p className="section-label">ADMINISTRATION</p>

      <h1 className="page-heading">
        User Management
      </h1>

      <p>View and manage registered portfolio users.</p>

      <section className="contact-form">
        <h2>Registered Users</h2>

        {loading && <p>Loading users...</p>}

        {error && (
          <p className="form-error">{error}</p>
        )}

        {success && (
          <p className="form-success">{success}</p>
        )}

        {!loading && !error && users.length === 0 && (
          <p>No registered users found.</p>
        )}

        {users.map((user) => (
          <div
            key={user._id}
            style={{
              padding: '20px',
              marginTop: '15px',
              border: '1px solid #ddd',
              borderRadius: '12px'
            }}
          >
            {editingId === user._id ? (
              <form onSubmit={handleUpdate}>
                <h3>Edit User</h3>

                <label>
                  Full Name
                  <input
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    required
                  />
                </label>

                <button
                  type="submit"
                  className="primary-button"
                >
                  Save Changes
                </button>

                <button
                  type="button"
                  className="primary-button"
                  style={{ marginLeft: '10px' }}
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>
              </form>
            ) : (
              <>
                <h3>{user.name}</h3>

                <p>
                  <strong>Email:</strong> {user.email}
                </p>

                <p>
                  <strong>Role:</strong> {user.role}
                </p>

                <div style={{ marginTop: '15px' }}>
                  <button
                    className="primary-button"
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>

                  {user._id !== auth.user._id && (
                    <button
                      className="primary-button"
                      style={{
                        marginLeft: '10px',
                        background: '#dc2626',
                        color: 'white'
                      }}
                      onClick={() => handleDelete(user._id)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </section>
    </main>
  )
}

export default Users