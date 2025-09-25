import React, { useEffect, useRef } from 'react';
import './AboutSection.css';

const AboutSection = () => {
  const sectionRef = useRef(null);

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

  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized performance with cutting-edge technology stack'
    },
    {
      icon: '🔒',
      title: 'Secure',
      description: 'Enterprise-grade security with advanced encryption'
    },
    {
      icon: '🚀',
      title: 'Scalable',
      description: 'Built to grow with your needs and handle any load'
    },
    {
      icon: '🎯',
      title: 'Precise',
      description: 'Pixel-perfect design with attention to every detail'
    }
  ];

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="about-content">
        <div className="about-header">
          <div className="section-label">
            <span className="bracket">[</span>
            ABOUT
            <span className="bracket">]</span>
          </div>
          <h2 className="section-title">
            NEXT-GEN
            <span className="glow-text">TECHNOLOGY</span>
          </h2>
          <p className="section-description">
            We push the boundaries of what's possible, creating digital experiences 
            that blur the line between reality and imagination. Our mission is to 
            build the future, one line of code at a time.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card glass glow-hover">
              <div className="feature-icon">
                <span>{feature.icon}</span>
                <div className="icon-glow"></div>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="card-border"></div>
            </div>
          ))}
        </div>

        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number glow-text">99.9%</div>
            <div className="stat-label">Uptime</div>
          </div>
          <div className="stat-item">
            <div className="stat-number glow-text">1000+</div>
            <div className="stat-label">Projects</div>
          </div>
          <div className="stat-item">
            <div className="stat-number glow-text">24/7</div>
            <div className="stat-label">Support</div>
          </div>
          <div className="stat-item">
            <div className="stat-number glow-text">∞</div>
            <div className="stat-label">Possibilities</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;