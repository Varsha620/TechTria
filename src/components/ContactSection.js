import React, { useEffect, useRef, useState } from 'react';
import './ContactSection.css';

const ContactSection = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'hello@techfest.com',
      link: 'mailto:hello@techfest.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'San Francisco, CA',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="section contact-section" ref={sectionRef}>
      <div className="contact-content">
        <div className="contact-header">
          <div className="section-label">
            <span className="bracket">[</span>
            CONTACT
            <span className="bracket">]</span>
          </div>
          <h2 className="section-title">
            GET IN
            <span className="glow-text">TOUCH</span>
          </h2>
          <p className="section-description">
            Ready to start your next project? Let's connect and build something amazing together.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-form-container">
            <form className="contact-form glass-strong" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
                <div className="input-glow"></div>
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
                <div className="input-glow"></div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                  rows="5"
                  required
                ></textarea>
                <div className="input-glow"></div>
              </div>

              <button type="submit" className="submit-btn glow-hover">
                <span>SEND MESSAGE</span>
                <div className="btn-glow"></div>
              </button>
            </form>
          </div>

          <div className="contact-info">
            <div className="info-cards">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  className="info-card glass glow-hover"
                >
                  <div className="info-icon">
                    <span>{info.icon}</span>
                  </div>
                  <div className="info-content">
                    <h4 className="info-title">{info.title}</h4>
                    <p className="info-value">{info.value}</p>
                  </div>
                  <div className="card-arrow">→</div>
                </a>
              ))}
            </div>

            <div className="contact-visual">
              <div className="connection-hub">
                <div className="hub-center">
                  <div className="hub-core">◆</div>
                </div>
                <div className="connection-lines">
                  <div className="line line-1"></div>
                  <div className="line line-2"></div>
                  <div className="line line-3"></div>
                  <div className="line line-4"></div>
                </div>
                <div className="connection-nodes">
                  <div className="node node-1">◉</div>
                  <div className="node node-2">◉</div>
                  <div className="node node-3">◉</div>
                  <div className="node node-4">◉</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-section">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="logo-text">TECHFEST</span>
              <div className="logo-line"></div>
            </div>
            <p className="footer-text">
              Building the future, one line of code at a time.
            </p>
            <div className="footer-links">
              <a href="#" className="footer-link">Privacy</a>
              <a href="#" className="footer-link">Terms</a>
              <a href="#" className="footer-link">Support</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;