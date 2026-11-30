function Services() {
  return (
    <main className="page-section services-page">
      <p className="section-label">TECHNICAL FOCUS</p>
      <h1 className="page-heading">Skills I bring to a team.</h1>
      <p className="page-description">
        I am growing as a developer through projects, coursework and customer-facing
        technology work. These are the areas I can contribute to while continuing to learn.
      </p>

      <section className="services-grid">
        <article className="service-card">
          <span className="service-icon">01</span>
          <h2>Front-End Web Development</h2>
          <p>
            Creating responsive, clean, and user-friendly web pages with React,
            HTML, CSS, and JavaScript.
          </p>
          <ul>
            <li>React component development</li>
            <li>Responsive page layouts</li>
            <li>Navigation and interactive forms</li>
          </ul>
        </article>

        <article className="service-card">
          <span className="service-icon">02</span>
          <h2>Java and Database Development</h2>
          <p>
            Building Java applications and relational-database projects with
            object-oriented programming, CRUD operations and SQL concepts.
          </p>
          <ul>
            <li>JavaFX and JDBC foundations</li>
            <li>SQL, MySQL and Oracle SQL</li>
            <li>Data validation and CRUD logic</li>
          </ul>
        </article>

        <article className="service-card">
          <span className="service-icon">03</span>
          <h2>AI and Python Development</h2>
          <p>
            Developing AI and Python projects through retrieval, search,
            data transformation, testing and clear documentation.
          </p>
          <ul>
            <li>Python programming</li>
            <li>RAG and AI search foundations</li>
            <li>Data pipelines and validation</li>
          </ul>
        </article>

        <article className="service-card">
          <span className="service-icon">04</span>
          <h2>Project Documentation</h2>
          <p>
            Organizing project explanations, testing notes, technical reports,
            and presentations so work is easy to understand and maintain.
          </p>
          <ul>
            <li>Project reports</li>
            <li>Testing summaries</li>
            <li>Clear technical communication</li>
          </ul>
        </article>
      </section>
    </main>
  )
}

export default Services
