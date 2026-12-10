import { Link } from 'react-router-dom'
import profileImage from '../assets/profile.jpeg'

function Home() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">SOFTWARE ENGINEERING TECHNOLOGY - AI STUDENT</p>

          <h1>
            Building practical software with
            <span> curiosity and care.</span>
          </h1>

          <p className="hero-introduction">
            I am Adetoun Janet Adewusi, a Centennial College co-op student who
            builds web, database and AI projects. I enjoy turning early ideas
            into clear, useful experiences people can understand and use.
          </p>

          <div className="hero-buttons">
            <Link className="primary-button" to="/projects">
              Explore My Projects
            </Link>

            <Link className="secondary-button" to="/contact">
              Let’s Connect
            </Link>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img
            src={profileImage}
            className="profile-image"
            alt="Adetoun Janet Adewusi"
          />
          <div className="image-accent-card">
            <span>Based in Scarborough, Ontario</span>
            <strong>Web, AI & data projects</strong>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <p className="section-label">MY MISSION</p>
        <h2>Technology should be useful, clear and built for people.</h2>
        <p>
          I am developing strong technical and problem-solving skills through
          software projects, customer-facing technology work and continuous
          learning. My interests include accessible web development, artificial
          intelligence, data workflows and reliable digital experiences. This Assignment 4 release is unit tested with Vitest, end-to-end tested with Cypress, and automatically deployed through GitHub and Vercel.
        </p>
      </section>

      <section className="quick-links-section">
        <article className="quick-link-card">
          <span>FEATURED WORK</span>
          <h3>Projects with proof</h3>
          <p>Explore AI, web, Java, database and data-pipeline work with GitHub links.</p>
          <Link to="/projects">View projects</Link>
        </article>

        <article className="quick-link-card">
          <span>EDUCATION</span>
          <h3>Learning in progress</h3>
          <p>See my 3.9/4.5 GPA, relevant courses, achievement and certifications.</p>
          <Link to="/education">View education</Link>
        </article>

        <article className="quick-link-card">
          <span>CONTACT</span>
          <h3>Let’s connect</h3>
          <p>For co-op opportunities, junior technology roles and collaboration.</p>
          <Link to="/contact">Contact me</Link>
        </article>
      </section>
    </main>
  )
}

export default Home
