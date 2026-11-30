import { useState } from 'react'
import { create } from '../api/api-qualification'

function QualificationForm() {
  const [values, setValues] = useState({
    title: '',
    firstname: '',
    lastname: '',
    email: '',
    completion: '',
    description: ''
  })

  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event) => {
    setValues({
      ...values,
      [event.target.name]: event.target.value
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setError('')
    setSuccess('')

    const auth = JSON.parse(
      sessionStorage.getItem('jwt') || 'null'
    )

    if (!auth) {
      setError('Please sign in first.')
      return
    }

    if (auth.user.role !== 'admin') {
      setError('Only administrators can add qualifications.')
      return
    }

    try {
      await create(values, auth.token)

      setSuccess('Qualification added successfully!')

      setValues({
        title: '',
        firstname: '',
        lastname: '',
        email: '',
        completion: '',
        description: ''
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="contact-form">
      <h2>Add Qualification</h2>

      <p>
        Enter the educational or professional qualification details.
      </p>

      <form onSubmit={handleSubmit}>
        <label>
          Qualification Title
          <input
            type="text"
            name="title"
            placeholder="Enter qualification title"
            value={values.title}
            onChange={handleChange}
            required
          />
        </label>

        <div className="form-row">
          <label>
            First Name
            <input
              type="text"
              name="firstname"
              value={values.firstname}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Last Name
            <input
              type="text"
              name="lastname"
              value={values.lastname}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <div className="form-row">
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
        </div>

        <label>
          Description
          <textarea
            name="description"
            rows={5}
            placeholder="Describe the qualification"
            value={values.description}
            onChange={handleChange}
            required
          />
        </label>

        {error && (
          <p className="form-error">{error}</p>
        )}

        {success && (
          <p className="form-success">{success}</p>
        )}

        <button
          className="primary-button submit-button"
          type="submit"
        >
          Add Qualification
        </button>
      </form>
    </section>
  )
}

export default QualificationForm