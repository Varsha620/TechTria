import React, { useEffect, useState } from 'react';
import './ShutterAnimation.css';

const ShutterAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase('opening'), 1000);
    const timer2 = setTimeout(() => {
      setPhase('complete');
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <div className={`shutter-container ${phase}`}>
      <div className="cyber-grid-bg"></div>
      
      <div className="shutter-panels">
        <div className="shutter-panel left">
          <div className="panel-content">
            <div className="tech-lines"></div>
          </div>
        </div>
        <div className="shutter-panel right">
          <div className="panel-content">
            <div className="tech-lines"></div>
          </div>
        </div>
      </div>

      <div className="loading-content">
        <div className="logo-container">
          <div className="cyber-logo">
            <span className="logo-text">TECHFEST</span>
            <div className="logo-underline"></div>
          </div>
        </div>
        
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
        
        <div className="loading-text">INITIALIZING SYSTEM...</div>
      </div>
    </div>
  );
};

export default ShutterAnimation;