
import { ArrowUp, Heart } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-top">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Priya<span>.</span>
            </a>

            <p>
              Building meaningful digital experiences
              through development and technology.
            </p>
          </div>

          <div className="footer-socials">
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
          </div>

        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">

          <p>
            © {currentYear} Priyadharsini VJ. All rights reserved.
          </p>

          <p className="footer-made">
            Made with <Heart size={14} /> and React JS
          </p>

          <a href="#home" className="back-to-top">
            Back to top <ArrowUp size={15} />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
