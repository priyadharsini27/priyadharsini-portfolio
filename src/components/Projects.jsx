
const projects = [
  {
    number: "01",
    category: "Web Development",
    title: "Business Website",
    description:
      "A responsive business website designed to showcase services, company information and contact details.",
    technologies: ["React JS", "CSS3", "JavaScript"],
    type: "Frontend"
  },
  {
    number: "02",
    category: "Full Stack Development",
    title: "Student Management System",
    description:
      "A web application to manage student information with features for adding, viewing, updating and deleting records.",
    technologies: ["Python", "Flask", "MySQL"],
    type: "Full Stack"
  },
  {
    number: "03",
    category: "Data Science",
    title: "Student Performance Analysis",
    description:
      "A data analysis project to explore student performance, identify patterns and generate meaningful insights.",
    technologies: ["Python", "Pandas", "Matplotlib"],
    type: "Data Science"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">MY RECENT WORK</span>

          <h2>
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <p>
            A selection of projects that demonstrate
            my development and problem-solving skills.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>

              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-type">
                  {project.type}
                </span>
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>
              </div>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>Project Details</span>
                <span className="project-arrow">↗</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
