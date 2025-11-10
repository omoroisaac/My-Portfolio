import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2>Get In Touch</h2>
      <p>I'm always open to discussing new opportunities and interesting projects.</p>
      <div className="contact-links">
        <a href="Omorowange Isaac:aa.isaac26@gmail.com" className="contact-link">
          📧 Email Me
        </a>
        <a href="https://www.linkedin.com/in/omorowange-isaac-a5ba11272?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="contact-link">
          💼 LinkedIn
        </a>
        <a href="https://github.com/omoroisaac" target="_blank" rel="noopener noreferrer" className="contact-link">
          💻 GitHub
        </a>
      </div>
    </section>
  );
};

export default Contact;