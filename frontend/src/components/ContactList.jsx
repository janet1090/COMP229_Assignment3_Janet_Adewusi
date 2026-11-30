import { useState, useEffect } from 'react'
import { list, update, remove } from '../api/api-contact'

function ContactList() {
  const [contacts, setContacts] = useState([])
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
    const loadContacts = async () => {
      if (!token) {
        setError('Please sign in to view saved contacts.')
        setLoading(false)
        return
      }

      try {
        const data = await list(token)
        setContacts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadContacts()
  }, [token])

  const handleEdit = (contact) => {
    setError('')
    setSuccess('')
    setEditingId(contact._id)

    setValues({
      firstname: contact.firstname,
      lastname: contact.lastname,
      contactNumber: contact.contactNumber,
      email: contact.email,
      message: contact.message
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

      setContacts(await list(token))
      setEditingId(null)
      setSuccess('Contact updated successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!isAdmin) return

    if (!window.confirm('Delete this contact?')) {
      return
    }

    setError('')
    setSuccess('')

    try {
      await remove(id, token)

      setContacts((previous) =>
        previous.filter((item) => item._id !== id)
      )

      if (editingId === id) {
        setEditingId(null)
      }

      setSuccess('Contact deleted successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section className="contact-form">
      <h2>Saved Contacts</h2>

      {loading && <p>Loading contacts...</p>}

      {error && (
        <p className="form-error">{error}</p>
      )}

      {success && (
        <p className="form-success">{success}</p>
      )}

      {!loading && !error && contacts.length === 0 && (
        <p>No contacts found.</p>
      )}

      {contacts.map((contact) => (
        <div
          key={contact._id}
          style={{
            padding: '20px',
            marginTop: '15px',
            border: '1px solid #ddd',
            borderRadius: '12px'
          }}
        >
          {editingId === contact._id && isAdmin ? (
            <form onSubmit={handleUpdate}>
              <h3>Edit Contact</h3>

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
                Contact Number
                <input
                  type="tel"
                  name="contactNumber"
                  value={values.contactNumber}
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

              <label>
                Message
                <textarea
                  name="message"
                  value={values.message}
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
              <h3>
                {contact.firstname} {contact.lastname}
              </h3>

              <p>
                <strong>Contact Number:</strong>{' '}
                {contact.contactNumber}
              </p>

              <p>
                <strong>Email:</strong> {contact.email}
              </p>

              <p>
                <strong>Message:</strong> {contact.message}
              </p>

              {isAdmin && (
                <div style={{ marginTop: '15px' }}>
                  <button
                    className="primary-button"
                    onClick={() => handleEdit(contact)}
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
                    onClick={() => handleDelete(contact._id)}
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

export default ContactList