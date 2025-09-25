import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', icon: '⌂', label: 'Home' },
    { id: 'about', icon: '◉', label: 'About' },
    { id: 'services', icon: '⚡', label: 'Services' },
    { id: 'contact', icon: '◈', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.section');
      const scrollPos = window.scrollY + 200;

      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-background"></div>
      
      <div className="nav-content">
        <div className="nav-logo">
          <div className="logo-symbol">◆</div>
          <div className="logo-line"></div>
        </div>

        <ul className="nav-items">
          {navItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollToSection(item.id)}
                title={item.label}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                <div className="nav-indicator"></div>
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-footer">
          <div className="social-links">
            <a href="#" className="social-link" title="GitHub">
              <span>⚡</span>
            </a>
            <a href="#" className="social-link" title="LinkedIn">
              <span>◉</span>
            </a>
            <a href="#" className="social-link" title="Twitter">
              <span>◈</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;