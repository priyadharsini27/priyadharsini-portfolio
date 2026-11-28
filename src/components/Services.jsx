
import {
  Code2,
  Monitor,
  Database,
  Server,
  GraduationCap,
  Wrench
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    number: "01",
    title: "Website Development",
    description:
      "Responsive and modern websites designed to showcase your business and create a professional online presence.",
    tags: ["Responsive Design", "Modern UI"]
  },
  {
    icon: Code2,
    number: "02",
    title: "React Development",
    description:
      "Interactive frontend applications with reusable components and smooth user experiences.",
    tags: ["React JS", "JavaScript"]
  },
  {
    icon: Server,
    number: "03",
    title: "Python Development",
    description:
      "Backend development and web applications using Python and its popular frameworks.",
    tags: ["Python", "Flask", "Django"]
  },
  {
    icon: Database,
    number: "04",
    title: "Database Integration",
    description:
      "Database design, data storage and integration for web applications.",
    tags: ["MySQL", "SQL"]
  },
  {
    icon: Wrench,
    number: "05",
    title: "Website Maintenance",
    description:
      "Website updates, bug fixing, content changes and improvements to existing websites.",
    tags: ["Bug Fixing", "Updates"]
  },
  {
    icon: GraduationCap,
    number: "06",
    title: "Technical Training",
    description:
      "Practical training sessions covering Python, SQL, frontend development and Data Science fundamentals.",
    tags: ["Python", "SQL", "Data Science"]
  }
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">WHAT I CAN DO</span>

          <h2>
            My <span className="gradient-text">Services</span>
          </h2>

          <p>
            Practical development solutions to help
            individuals and businesses grow.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card" key={service.number}>

                <div className="service-top">
                  <div className="service-icon">
                    <Icon size={25} />
                  </div>

                  <span className="service-number">
                    {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

        <div className="services-bottom">
          <p>Have a project in mind?</p>
          <a href="#contact">
            Let's discuss your project <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Services;
