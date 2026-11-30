import ProjectForm from '../components/ProjectForm'
import ProjectList from '../components/ProjectList'
const projects = [
  {
    category: 'AI SYSTEM DESIGN',
    title: 'ReqMind RAG Requirements Assistant',
    description: 'A retrieval-augmented generation prototype that processes requirements PDFs, creates embeddings, retrieves relevant context and supports grounded question answering.',
    stack: ['Python', 'LangChain', 'ChromaDB', 'Groq API'],
    github: 'https://github.com/janet1090/reqmind-rag-requirements-assistant',
    video: 'https://youtu.be/GPDaD_-hPpw',
    accent: 'violet',
  },
  {
    category: 'DATA ENGINEERING',
    title: 'Joe Weather Data Pipeline',
    description: 'An ETL pipeline that combines ECCC historical weather observations with Open-Meteo forecasts, standardizes daily records and validates the output dataset.',
    stack: ['Python', 'Pandas', 'REST APIs', 'CSV'],
    github: 'https://github.com/janet1090/Joe-Weather-Data-Pipeline',
    accent: 'blue',
  },
  {
    category: 'JAVA AND DATABASES',
    title: 'Hospital Patient Records Application',
    description: 'A JavaFX CRUD application with input validation, JDBC database connectivity and MySQL operations for creating, retrieving, updating and deleting patient records.',
    stack: ['Java', 'JavaFX', 'JDBC', 'MySQL'],
    github: 'https://github.com/janet1090/PatientRecordsApp2026',
    accent: 'coral',
  },
  {
    category: 'INTRODUCTION TO AI',
    title: 'AI Search Algorithms',
    description: 'Graph-search exercises that implement and test traversal paths, visited nodes and search behaviour, supported by a walkthrough video.',
    stack: ['Python', 'BFS', 'DFS', 'Graph Search'],
    github: 'https://github.com/janet1090/comp237-ai-search-algorithms',
    video: 'https://youtu.be/0HL7erydKus',
    accent: 'green',
  },
  {
    category: 'FULL-STACK BACK END',
    title: 'MERN Portfolio Backend',
    description: 'A Node and Express REST API with MongoDB models, JWT authentication and endpoints for portfolio education, projects and contact data.',
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/janet1090/COMP229_Assignment2_Janet_Adewusi',
    accent: 'gold',
  },
  {
    category: 'DATABASE DESIGN',
    title: 'Oracle SQL Database Projects',
    description: 'Practical database systems using tables, constraints, sample data and SQL queries for hotel, insurance and e-commerce scenarios.',
    stack: ['Oracle SQL', 'Data Modelling', 'Constraints'],
    github: 'https://github.com/janet1090/sql-database-projects',
    accent: 'pink',
  },
]

function Projects() {
  return (
    <main className="page-section projects-page">
      <p className="section-label">FEATURED WORK</p>
      <h1 className="page-heading">Projects with evidence behind them.</h1>
      <p className="page-description">
        Selected work across AI, data, databases, Java and full-stack development.
        Each project links to its source code, documentation or walkthrough.
      </p>

      <section className="projects-grid">
        {projects.map((project, index) => (
          <article className={`project-card project-${project.accent}`} key={project.title}>
            <div className="project-visual" aria-hidden="true">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div className="project-shape project-shape-one" />
              <div className="project-shape project-shape-two" />
            </div>
            <div className="project-card-content">
              <p className="project-number">{project.category}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">View GitHub</a>
                {project.video && <a href={project.video} target="_blank" rel="noreferrer">Watch walkthrough</a>}
              </div>
            </div>
          </article>
        ))}
            </section>

      <section style={{ marginTop: '40px' }}>
  {JSON.parse(sessionStorage.getItem('jwt') || 'null')?.user?.role === 'admin' && (
  <ProjectForm />
)}
</section>

<section style={{ marginTop: '40px' }}>
  <ProjectList />
</section>
    </main>
  )
}

export default Projects