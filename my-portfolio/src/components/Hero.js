import React from 'react';
// Import your image
import heroBackground from './images/hero-background.jpg';

const Hero = () => {
  const heroStyle = {
    background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroBackground})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    textAlign: 'center',
    padding: '0 2rem'
  };

  return (
    <section id="hero" className="hero" style={heroStyle}>
      <div className="hero-content">
        <h1>OMOROWANGE ISAAC</h1>
        <h2>Frontend Software Engineer</h2>
        <p>I build web applications that are not only functional but also <strong>crafted with pride</strong>, ensuring a high-quality user experience.</p>
        <a href="#projects" className="cta-button">View My Work</a>
      </div>
    </section>
  );
};

export default Hero;