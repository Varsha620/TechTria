import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import ShutterAnimation from './components/ShutterAnimation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for shutter animation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      {isLoading && <ShutterAnimation onComplete={() => setIsLoading(false)} />}
      
      <div className={`main-content ${isLoading ? 'hidden' : 'visible'}`}>
        <Navbar />
        
        <main className="content">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}

export default App;