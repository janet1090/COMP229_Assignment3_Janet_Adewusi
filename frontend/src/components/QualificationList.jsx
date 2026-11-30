import { useState, useEffect } from 'react'
import { list, update, remove } from '../api/api-qualification'

function QualificationList() {
  const [qualifications, setQualifications] = useState([])
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [values, setValues] = useState({})

  const auth = JSON.parse(
    sessionStorage.getItem('jwt') || 'null'
  )

  const isAdmin = auth?.user?.role === 'admin'
  const token = auth?.token

  useEffect(() => {
    const loadQualifications = async () => {
      if (!token) {
        setError('Please sign in to view qualifications.')
        setLoading(false)
        return
      }

      try {
        const data = await list(token)
        setQualifications(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadQualifications()
  }, [token])

  const handleEdit = (qualification) => {
    setError('')
    setSuccess('')
    setEditingId(qualification._id)

    setValues({
      title: qualification.title,
      firstname: qualification.firstname,
      lastname: qualification.lastname,
      email: qualification.email,
      completion: qualification.completion?.slice(0, 10),
      description: qualification.description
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

      setQualifications(await list(token))
      setEditingId(null)
      setSuccess('Qualification updated successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!isAdmin) return

    if (!window.confirm('Delete this qualification?')) {
      return
    }

    setError('')
    setSuccess('')

    try {
      await remove(id, token)

      setQualifications((previous) =>
        previous.filter((item) => item._id !== id)
      )

      if (editingId === id) {
        setEditingId(null)
      }

      setSuccess('Qualification deleted successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="contact-form">
      <h2>Saved Qualifications</h2>

      {loading && <p>Loading qualifications...</p>}

      {error && (
        <p className="form-error">{error}</p>
      )}

      {success && (
        <p className="form-success">{success}</p>
      )}

      {!loading && !error && qualifications.length === 0 && (
        <p>No qualifications found.</p>
      )}

      {qualifications.map((qualification) => (
        <div
          key={qualification._id}
          style={{
            padding: '20px',
            marginTop: '15px',
            border: '1px solid #ddd',
            borderRadius: '12px'
          }}
        >
          {editingId === qualification._id && isAdmin ? (
            <form onSubmit={handleUpdate}>
              <h3>Edit Qualification</h3>

              <label>
                Qualification Title
                <input
                  name="title"
                  value={values.title}
                  onChange={handleChange}
                  required
                />
              </label>

              <div className="form-row">
                <label>
                  First Name
                  <input
                    name="firstname"
                    value={values.firstname}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Last Name
                  <input
                    name="lastname"
                    value={values.lastname}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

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

              <label>
                Completion Date
                <input
                  type="date"
                  name="completion"
                  value={values.completion}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={values.description}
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
              <h3>{qualification.title}</h3>

              <p>
                <strong>Name:</strong>{' '}
                {qualification.firstname} {qualification.lastname}
              </p>

              <p>
                <strong>Email:</strong> {qualification.email}
              </p>

              <p>
                <strong>Completion Date:</strong>{' '}
                {qualification.completion?.slice(0, 10)}
              </p>

              <p>
                <strong>Description:</strong>{' '}
                {qualification.description}
              </p>

              {isAdmin && (
                <div style={{ marginTop: '15px' }}>
                  <button
                    className="primary-button"
                    onClick={() => handleEdit(qualification)}
                  >
                    Edit
                  </button>

                  <button
                    className="primary-button"
                    style={{
                      marginLeft: '10px',
                      background: '#dc2626',
                      color: 'white'
                    }}
                    onClick={() => handleDelete(qualification._id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      ))}
    </section>
  )
}

export default QualificationList