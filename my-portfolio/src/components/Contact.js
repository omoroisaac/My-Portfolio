import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2>Get In Touch</h2>
      <p>I'm always open to discussing new opportunities and interesting projects.</p>
      <div className="contact-links">
        <a href="mailto:your.email@example.com" className="contact-link">
          📧 Email Me
        </a>
        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="contact-link">
          💼 LinkedIn
        </a>
        <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="contact-link">
          💻 GitHub
        </a>
      </div>
    </section>
  );
};

export default Contact;