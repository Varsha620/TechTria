import React, { useEffect, useRef } from 'react';
import './ServicesSection.css';

const ServicesSection = () => {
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

  const services = [
    {
      title: 'Web Development',
      description: 'Cutting-edge web applications built with the latest technologies',
      features: ['React & Next.js', 'Node.js Backend', 'Cloud Deployment', 'Performance Optimization'],
      icon: '🌐'
    },
    {
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications',
      features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Optimization'],
      icon: '📱'
    },
    {
      title: 'AI Integration',
      description: 'Intelligent solutions powered by machine learning',
      features: ['Machine Learning', 'Natural Language Processing', 'Computer Vision', 'Predictive Analytics'],
      icon: '🤖'
    },
    {
      title: 'Blockchain',
      description: 'Decentralized applications and smart contracts',
      features: ['Smart Contracts', 'DeFi Solutions', 'NFT Platforms', 'Web3 Integration'],
      icon: '⛓️'
    }
  ];

  return (
    <section id="services" className="section services-section" ref={sectionRef}>
      <div className="services-content">
        <div className="services-header">
          <div className="section-label">
            <span className="bracket">[</span>
            SERVICES
            <span className="bracket">]</span>
          </div>
          <h2 className="section-title">
            DIGITAL
            <span className="glow-text">SOLUTIONS</span>
          </h2>
          <p className="section-description">
            From concept to deployment, we deliver comprehensive digital solutions 
            that transform ideas into reality using the most advanced technologies available.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card glass-strong glow-hover">
              <div className="service-header">
                <div className="service-icon">
                  <span>{service.icon}</span>
                  <div className="icon-orbit">
                    <div className="orbit-ring"></div>
                  </div>
                </div>
                <h3 className="service-title">{service.title}</h3>
              </div>
              
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="feature-item">
                    <span className="feature-bullet">◆</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className="service-btn">
                <span>LEARN MORE</span>
                <div className="btn-arrow">→</div>
              </button>
              
              <div className="card-glow"></div>
            </div>
          ))}
        </div>

        <div className="cta-section">
          <div className="cta-content glass">
            <h3 className="cta-title">Ready to Build the Future?</h3>
            <p className="cta-description">
              Let's collaborate to create something extraordinary that pushes the boundaries of technology.
            </p>
            <button className="cta-btn glow-hover">
              <span>START PROJECT</span>
              <div className="btn-glow"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;