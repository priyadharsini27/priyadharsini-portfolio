
import {
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Lightbulb,
  ArrowUpRight
} from "lucide-react";

function About() {

  const highlights = [
    {
      icon: <Code2 size={24} />,
      title: "Frontend Development",
      description:
        "Building responsive and user-friendly web interfaces."
    },
    {
      icon: <BriefcaseBusiness size={24} />,
      title: "Professional Experience",
      description:
        "Experience in frontend development and technical training."
    },
    {
      icon: <GraduationCap size={24} />,
      title: "Technical Training",
      description:
        "Explaining programming concepts and guiding learners through practical projects."
    },
    {
      icon: <Lightbulb size={24} />,
      title: "Problem Solving",
      description:
        "Turning business requirements into practical digital solutions."
    }
  ];

  return (
    <section className="about-section" id="about">

      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">GET TO KNOW ME</span>

          <h2>
            About <span className="gradient-text">Me</span>
          </h2>

          <p>
            A developer passionate about building meaningful
            digital experiences.
          </p>
        </div>

        <div className="about-content">

          <div className="about-left">

            <div className="about-image-card">
              <div className="about-image-placeholder">
                <Code2 size={75} />
                <span>Developer & Creator</span>
              </div>

              <div className="about-image-glow"></div>
            </div>

            <div className="about-tag">
              <span className="status-dot"></span>
              Open to freelance opportunities
            </div>

          </div>

          <div className="about-right">

            <h3>
              Hi, I'm Priyadharsini VJ
            </h3>

            <h4>
              Frontend Developer & Python Developer
            </h4>

            <p>
              I have professional experience in frontend development
              and currently work as a Technical Trainer.
              My technical background includes frontend technologies,
              Python Full Stack development, SQL and Data Science.
            </p>

            <p>
              I enjoy developing responsive web applications,
              creating practical solutions and continuously
              exploring new technologies. I believe in combining
              clean code with meaningful user experiences.
            </p>

            <div className="about-details">

              <div>
                <span>Experience</span>
                <strong>Frontend Development</strong>
              </div>

              <div>
                <span>Current Role</span>
                <strong>Technical Trainer</strong>
              </div>

              <div>
                <span>Primary Language</span>
                <strong>Python & JavaScript</strong>
              </div>

              <div>
                <span>Interest</span>
                <strong>Full Stack Development</strong>
              </div>

            </div>

            <a href="#contact" className="about-btn">
              Let's Work Together
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

        <div className="highlight-grid">

          {highlights.map((item, index) => (
            <div className="highlight-card" key={index}>

              <div className="highlight-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default About;
