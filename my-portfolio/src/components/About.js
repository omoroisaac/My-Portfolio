import React from 'react';
import Skills from './Skills';

const About = () => {
  return (
    <>
      <section id="about" className="about">
        <div className="about-content">
          <h2>About Me</h2>
          <p>
            I am a passionate Frontend Developer dedicated to building 
            applications that not only work flawlessly but also deliver 
            exceptional user experiences. I believe in writing clean, 
            maintainable code and take pride in every project I build.
          </p>
          <p>
            When I'm not coding, you can find me [add your interests here, 
            e.g., exploring new technologies, contributing to open source, 
            or hiking].
          </p>
        </div>
      </section>
      <Skills />
    </>
  );
};

export default About;