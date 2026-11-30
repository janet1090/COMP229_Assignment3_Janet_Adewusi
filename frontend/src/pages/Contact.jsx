import { useState } from 'react'
import { create } from '../api/api-contact'
import ContactList from '../components/ContactList'

function Contact() {
  const [details, setDetails] = useState({
    firstname: '',
    lastname: '',
    contactNumber: '',
    email: '',
    message: ''
  })

  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event) => {
    setDetails({
      ...details,
      [event.target.name]: event.target.value
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSuccess('')
    setError('')

    const auth = JSON.parse(
      sessionStorage.getItem('jwt') || 'null'
    )

    if (!auth) {
      setError('Please sign in first.')
      return
    }

    if (auth.user.role !== 'admin') {
      setError('Only administrators can add contacts.')
      return
    }

    try {
      await create(details, auth.token)

      setSuccess('Contact added successfully!')

      setDetails({
        firstname: '',
        lastname: '',
        contactNumber: '',
        email: '',
        message: ''
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="page-section contact-page">
      <p className="section-label">CONTACT</p>

      <h1 className="page-heading">
        Let's create something meaningful.
      </h1>

      <p>
        Feel free to connect with me for opportunities,
        collaborations or inquiries.
      </p>

      <div className="contact-layout">
        <aside className="contact-information contact-panel">
          <h2>Contact Information</h2>

          <div className="contact-details">
            <p>
              <strong>Location:</strong> Toronto, Ontario, Canada
            </p>

            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:aadewus7@my.centennialcollege.ca">
                aadewus7@my.centennialcollege.ca
              </a>
            </p>

            <p>
              <strong>LinkedIn:</strong>{' '}
              <a
                href="https://www.linkedin.com/in/janet-adewusi-b044763a0/"
                target="_blank"
                rel="noreferrer"
              >
                View LinkedIn Profile
              </a>
            </p>

            <p>
              <strong>GitHub:</strong>{' '}
              <a
                href="https://github.com/janet1090"
                target="_blank"
                rel="noreferrer"
              >
                View GitHub Profile
              </a>
            </p>
          </div>
        </aside>

        {JSON.parse(sessionStorage.getItem('jwt') || 'null')?.user?.role === 'admin' && (
  <section className="contact-form">
          <h2>Send a Message</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                First Name
                <input
                  type="text"
                  name="firstname"
                  value={details.firstname}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Last Name
                <input
                  type="text"
                  name="lastname"
                  value={details.lastname}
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
                value={details.contactNumber}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={details.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Message
              <textarea
                name="message"
                rows={5}
                value={details.message}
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
              Send Message
            </button>
          </form>
        </section>
        )}
      </div>
      <section style={{ marginTop: '40px' }}>
  <ContactList />
</section>
    </main>
  )
}

export default Contact