import { Link, useNavigate, useLocation } from 'react-router-dom'
import janetLogo from '../assets/janet-logo.svg'
import { signout } from '../api/api-auth'

function Layout() {
  const navigate = useNavigate()
  useLocation()

  const auth = JSON.parse(
    sessionStorage.getItem('jwt') || 'null'
  )

  const handleSignout = async () => {
    try {
      await signout()
    } catch (error) {
      console.error('Signout API error:', error.message)
    } finally {
      sessionStorage.removeItem('jwt')
      navigate('/signin')
    }
  }

  return (
    <header className="site-header">
      <nav className="navigation-bar">

        <Link
          to="/"
          className="logo-link"
          aria-label="Go to Janet's home page"
        >
          <img
            src={janetLogo}
            className="site-logo"
            alt="Janet Adewusi logo"
          />
        </Link>

        <div className="site-name">
          <p>Adetoun Janet Adewusi</p>
          <span>Software Engineering Technology - AI</span>
        </div>

        <div className="nav-links">

          <Link to="/">Home</Link>
          <Link to="/about">About Me</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/education">Education</Link>
          <Link to="/services">Skills</Link>
          <Link to="/contact">Contact</Link>
          {auth?.user?.role === 'admin' && (
  <Link to="/users">Manage Users</Link>
)}

          {!auth && (
            <>
              <Link to="/signup">Sign Up</Link>
              <Link to="/signin">Sign In</Link>
            </>
          )}

          {auth && (
            <>
              <span className="auth-user">
                {auth.user.name} ({auth.user.role})
              </span>

              <button
                type="button"
                className="primary-button signout-button"
                onClick={handleSignout}
              >
                Sign Out
              </button>
            </>
          )}

        </div>
      </nav>
    </header>
  )
}

export default Layout
