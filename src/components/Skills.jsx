
const skillGroups = [
  {
    category: "Frontend Development",
    subtitle: "Building modern user interfaces",
    skills: [
      { name: "HTML5", symbol: "H5" },
      { name: "CSS3", symbol: "C3" },
      { name: "JavaScript", symbol: "JS" },
      { name: "React JS", symbol: "RE" }
    ]
  },
  {
    category: "Backend Development",
    subtitle: "Developing application logic",
    skills: [
      { name: "Python", symbol: "PY" },
      { name: "Flask", symbol: "FL" },
      { name: "Django", symbol: "DJ" }
    ]
  },
  {
    category: "Database",
    subtitle: "Managing and querying data",
    skills: [
      { name: "MySQL", symbol: "MY" },
      { name: "SQL", symbol: "SQ" }
    ]
  },
  {
    category: "Data Science",
    subtitle: "Working with data and insights",
    skills: [
      { name: "NumPy", symbol: "NP" },
      { name: "Pandas", symbol: "PD" },
      { name: "Matplotlib", symbol: "MP" },
      { name: "Scikit-learn", symbol: "SK" }
    ]
  }
];

function Skills() {
  return (
    <section className="skills-section" id="skills">

      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">
            MY TECHNICAL EXPERTISE
          </span>

          <h2>
            Skills & <span className="gradient-text">Technologies</span>
          </h2>

          <p>
            Technologies I use to build applications
            and solve real-world problems.
          </p>
        </div>

        <div className="skills-grid">

          {skillGroups.map((group, index) => (
            <div
              className="skill-category"
              key={group.category}
              style={{ animationDelay: `${index * 0.15}s` }}
            >

              <div className="skill-category-heading">
                <h3>{group.category}</h3>
                <p>{group.subtitle}</p>
              </div>

              <div className="skill-items">

                {group.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>

                    <div className="skill-symbol">
                      {skill.symbol}
                    </div>

                    <span>{skill.name}</span>

                  </div>
                ))}

              </div>

            </div>
          ))}

        </div>

        <div className="skills-note">
          <span className="skills-note-dot"></span>
          Continuously learning and exploring new technologies.
        </div>

      </div>

    </section>
  );
}

export default Skills;
