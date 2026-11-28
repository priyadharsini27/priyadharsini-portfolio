
import {
  ArrowUpRight,
  Code2,
  Sparkles
} from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow"></div>
      <div className="hero-grid"></div>

      <div className="hero-content">

        <div className="availability">
          <span className="status-dot"></span>
          Available for freelance projects
        </div>

        <p className="hero-intro">
          HELLO, I'M
        </p>

        <h1>
          Priyadharsini
          <span className="gradient-text"> VJ.</span>
        </h1>

        <h2>
          Full Stack Developer
          <span className="typing-cursor">|</span>
        </h2>

        <p className="hero-description">
          I build modern, responsive and user-friendly
          web applications. I enjoy transforming ideas
          into meaningful digital experiences using
          frontend technologies and Python.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work
            <ArrowUpRight size={19} />
          </a>

          <a href="#contact" className="secondary-btn">
            Let's Connect
          </a>
        </div>

       <div className="social-links">

  <a
    href="https://github.com/YOUR_USERNAME"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
  >
    GH
  </a>

  <a
    href="https://linkedin.com/in/YOUR_USERNAME"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    IN
  </a>

  <a href="#about" aria-label="About me">
    <Code2 size={21} />
  </a>

</div>

      </div>

      <div className="hero-visual">

        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="code-card">

          <div className="code-header">
            <div className="window-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span>developer.js</span>
          </div>

          <div className="code-content">
            <p><span className="code-purple">const</span> developer = {"{"}</p>
            <p className="indent">
              name: <span className="code-green">"Priyadharsini"</span>,
            </p>
            <p className="indent">
              role: <span className="code-green">"Full Stack Developer"</span>,
            </p>
            <p className="indent">
              frontend: <span className="code-blue">["React", "JS", "CSS"]</span>,
            </p>
            <p className="indent">
              backend: <span className="code-blue">["Python", "Flask"]</span>,
            </p>
            <p className="indent">
              database: <span className="code-green">"MySQL"</span>,
            </p>
            <p className="indent">
              passion: <span className="code-green">"Building ideas"</span>
            </p>
            <p>{"};"}</p>
          </div>

          <div className="code-footer">
            <Sparkles size={16} />
            Turning ideas into reality
          </div>

        </div>

        <div className="floating-icon icon-one">
          <Code2 size={25} />
        </div>

        <div className="floating-icon icon-two">
          <Sparkles size={24} />
        </div>

      </div>

      <div className="scroll-indicator">
        <span></span>
        Scroll to explore
      </div>

    </section>
  );
}

export default Hero;
