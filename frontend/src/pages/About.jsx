import heroImage from '../assets/profile.jpeg'

function About() {
  return (
    <main className="page-section about-page">
      <p className="section-label">ABOUT ME</p>
      <h1 className="page-heading">Meet Adetoun Janet Adewusi.</h1>

      <div className="about-grid">
        <img
          src={heroImage}
          className="about-image"
          alt="Adetoun Janet Adewusi"
        />

        <div className="about-content">
          <p className="page-description">
            I am an Advanced Diploma co-op student in Software Engineering
            Technology - Artificial Intelligence at Centennial College, with a
            3.9/4.5 GPA. My work brings together web development, AI systems,
            databases and technical communication.
          </p>

          <p className="page-description">
            Alongside school, I work as an Omni-Channel Specialist at Best Buy.
            That experience has strengthened the way I listen, explain technology
            clearly and solve problems for people with different needs. I value
            curiosity, continuous learning and organized, user-focused solutions.
          </p>

          <div className="skill-tags">
            <span>React</span>
            <span>Java</span>
            <span>Python</span>
            <span>HTML & CSS</span>
            <span>Git & GitHub</span>
            <span>Artificial Intelligence</span>
            <span>SQL & Databases</span>
            <span>Technical Documentation</span>
          </div>

          <a
            className="primary-button resume-button"
            href={`${import.meta.env.BASE_URL}Adetoun-Janet-Adewusi-Resume.pdf`}
            target="_blank"
            rel="noreferrer"
          >
            Download My Résumé (PDF)
          </a>
        </div>
      </div>
    </main>
  )
}

export default About
