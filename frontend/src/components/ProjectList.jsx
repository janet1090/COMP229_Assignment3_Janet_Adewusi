import { useState, useEffect } from 'react'
import { list, update, remove } from '../api/api-project'

function ProjectList() {
  const [projects, setProjects] = useState([])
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
    const loadProjects = async () => {
      if (!token) {
        setError('Please sign in to view saved projects.')
        setLoading(false)
        return
      }

      try {
        const data = await list(token)
        setProjects(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [token])

  const handleEdit = (project) => {
    setError('')
    setSuccess('')
    setEditingId(project._id)

    setValues({
      title: project.title,
      firstname: project.firstname,
      lastname: project.lastname,
      email: project.email,
      completion: project.completion?.slice(0, 10),
      description: project.description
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

      setProjects(await list(token))
      setEditingId(null)
      setSuccess('Project updated successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!isAdmin) return

    if (!window.confirm('Delete this project?')) {
      return
    }

    setError('')
    setSuccess('')

    try {
      await remove(id, token)

      setProjects((previous) =>
        previous.filter((item) => item._id !== id)
      )

      if (editingId === id) {
        setEditingId(null)
      }

      setSuccess('Project deleted successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="contact-form">
      <h2>Saved Projects</h2>

      {loading && <p>Loading projects...</p>}

      {error && (
        <p className="form-error">{error}</p>
      )}

      {success && (
        <p className="form-success">{success}</p>
      )}

      {!loading && !error && projects.length === 0 && (
        <p>No projects found.</p>
      )}

      {projects.map((project) => (
        <div
          key={project._id}
          style={{
            padding: '20px',
            marginTop: '15px',
            border: '1px solid #ddd',
            borderRadius: '12px'
          }}
        >
          {editingId === project._id && isAdmin ? (
            <form onSubmit={handleUpdate}>
              <h3>Edit Project</h3>

              <label>
                Project Title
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
              <h3>{project.title}</h3>

              <p>
                <strong>Name:</strong>{' '}
                {project.firstname} {project.lastname}
              </p>

              <p>
                <strong>Email:</strong> {project.email}
              </p>

              <p>
                <strong>Completion Date:</strong>{' '}
                {project.completion?.slice(0, 10)}
              </p>

              <p>
                <strong>Description:</strong>{' '}
                {project.description}
              </p>

              {isAdmin && (
                <div style={{ marginTop: '15px' }}>
                  <button
                    className="primary-button"
                    onClick={() => handleEdit(project)}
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
                    onClick={() => handleDelete(project._id)}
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

export default ProjectList