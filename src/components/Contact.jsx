
import { useState } from "react";
import {
  Mail,
  MapPin,
  MessageCircle,
  Send,
  ArrowUpRight
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = "YOUR_EMAIL@gmail.com";

    const mailSubject = encodeURIComponent(formData.subject);
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href =
      `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            Let's Work <span className="gradient-text">Together</span>
          </h2>

          <p>
            Have an idea or project in mind?
            Let's discuss how I can help.
          </p>
        </div>

        <div className="contact-wrapper">

          <div className="contact-info">
            <h3>Let's start a conversation</h3>

            <p>
              I'm open to discussing freelance projects,
              website development and collaboration opportunities.
            </p>

            <div className="contact-detail">
              <div className="contact-icon">
                <Mail />
              </div>
              <div>
                <span>Email</span>
                <a href="mailto:YOUR_EMAIL@gmail.com">
                  YOUR_EMAIL@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <MessageCircle />
              </div>
              <div>
                <span>WhatsApp</span>
                <a
                  href="https://wa.me/YOUR_PHONE_NUMBER"
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <MapPin />
              </div>
              <div>
                <span>Location</span>
                <p>Coimbatore, Tamil Nadu</p>
              </div>
            </div>

          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Project enquiry"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Tell me about your project..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Message <Send size={17} />
            </button>

            <p className="form-note">
              Your email app will open with your message ready to send.
            </p>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
