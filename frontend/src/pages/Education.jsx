import QualificationForm from '../components/QualificationForm'
import QualificationList from '../components/QualificationList'
const documentUrl = (filename) => `${import.meta.env.BASE_URL}${encodeURIComponent(filename)}`

function Education() {
  return (
    <main className="page-section education-page">
      <p className="section-label">EDUCATION & DEVELOPMENT</p>
      <h1 className="page-heading">Learning with intention.</h1>

      <section className="education-highlight">
        <p className="project-number">2025 - PRESENT</p>
        <h2>Software Engineering Technology - Artificial Intelligence</h2>
        <h3>Centennial College, Toronto, Ontario</h3>
        <p>
          Advanced Diploma Co-op program | GPA: 3.9/4.5. Focused on programming,
          web application development, software engineering practices,
          artificial intelligence, databases and systems development.
        </p>
      </section>

      <section className="education-columns">
        <div>
          <h2>Relevant Coursework</h2>

          <div className="course-list">
            <span>Web Application Development</span>
            <span>Java Programming</span>
            <span>Introduction to Artificial Intelligence</span>
            <span>AI Systems Design</span>
            <span>Linux, Unix & Virtualization</span>
            <span>Database Concepts</span>
            <span>College Communications 2</span>
            <span>Software Architecture</span>
          </div>
        </div>

        <div>
          <h2>Professional Certifications</h2>

          <p className="achievement-note">
            <strong>Academic achievement:</strong> Top Performers recognition in COMP 237 - Introduction to Artificial Intelligence (2026).
          </p>

          <div className="certificate-list">
            <article>
              <strong>Smart Serve Ontario</strong>
              <span>Completed June 2026 · Valid until June 2031</span>
              <a
                className="certificate-button"
                href={documentUrl('SmartServeOntario_eCertificate_2031_06_11.pdf')}
                target="_blank"
                rel="noreferrer"
              >
                View Certificate
              </a>
            </article>

            <article>
              <strong>Food Handler Certificate</strong>
              <span>Completed September 2026</span>
              <a
                className="certificate-button"
                href={documentUrl('Food Handler wall english certificate (1).pdf')}
                target="_blank"
                rel="noreferrer"
              >
                View Certificate
              </a>
            </article>

            <article>
              <strong>WHMIS 2025 - GHS</strong>
              <span>Completed June 2026 · Valid until June 2029</span>
              <a
                className="certificate-button"
                href={documentUrl('5713252.pdf')}
                target="_blank"
                rel="noreferrer"
              >
                View Certificate
              </a>
            </article>

            <article>
              <strong>AODA Workplace Wellbeing</strong>
              <span>Completed September 2026</span>
              <a
                className="certificate-button"
                href={documentUrl('certificate.pdf')}
                target="_blank"
                rel="noreferrer"
              >
                View Certificate
              </a>
            </article>
          </div>
        </div>
           </section>

      <section style={{ marginTop: '40px' }}>
  {JSON.parse(sessionStorage.getItem('jwt') || 'null')?.user?.role === 'admin' && (
  <QualificationForm />
)}
</section>

<section style={{ marginTop: '40px' }}>
  <QualificationList />
</section>

    </main>
  )
}

export default Education
