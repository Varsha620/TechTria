import React, { useEffect, useRef } from 'react';
import './HeroSection.css';

const HeroSection = () => {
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

  return (
    <section id="home" className="section hero-section" ref={sectionRef}>
      <div className="cyber-grid"></div>
      
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-subtitle">
            <span className="bracket">[</span>
            WELCOME TO THE FUTURE
            <span className="bracket">]</span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-line">CYBER</span>
            <span className="title-line glow-text">TECH</span>
            <span className="title-line">FEST</span>
          </h1>
          
          <p className="hero-description">
            Experience the next generation of digital innovation where 
            cutting-edge technology meets futuristic design. Enter a world 
            of limitless possibilities.
          </p>
          
          <div className="hero-buttons">
            <button className="btn-primary glow-hover">
              <span>EXPLORE</span>
              <div className="btn-glow"></div>
            </button>
            <button className="btn-secondary glow-hover">
              <span>LEARN MORE</span>
              <div className="btn-glow"></div>
            </button>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="hologram-container">
            <div className="hologram-ring ring-1"></div>
            <div className="hologram-ring ring-2"></div>
            <div className="hologram-ring ring-3"></div>
            <div className="hologram-core">
              <div className="core-symbol">◆</div>
            </div>
          </div>
          
          <div className="data-streams">
            <div className="stream stream-1"></div>
            <div className="stream stream-2"></div>
            <div className="stream stream-3"></div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow">
          <span>↓</span>
        </div>
        <div className="scroll-text">SCROLL TO EXPLORE</div>
      </div>
    </section>
  );
};

export default HeroSection;