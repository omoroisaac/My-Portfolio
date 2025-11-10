import React from 'react';
import Skills from './Skills';

const About = () => {
  return (
    <>
      <section id="about" className="about">
        <div className="about-content">
          <h2>About Me</h2>
          <h3>My Story</h3>          
          <p>
            As an electrical engineer, I've always been fascinated by the power of technology to transform lives. However, as I delved deeper into my career, I found myself drawn to the world of software engineering. I discovered a passion for coding and a desire to leverage technology to tackle some of the world's most pressing challenges.

            From Hardware to Software
            My background in electrical engineering has given me a unique perspective on the interconnectedness of hardware and software. I've worked on various projects, from designing circuits to developing embedded systems. However, I've come to realize that software is where the real magic happens. It's where I can combine my technical skills with my creativity to build innovative solutions that can impact millions of people.

            Driving Change through Code
            My goal is to utilize my skills to drive positive change in the world. I'm excited about the prospect of working on projects that can improve people's lives, whether it's through developing assistive technologies, creating platforms for social impact, or solving complex problems in areas like healthcare, education, or environmental sustainability.

            Why Software Engineering?
            For me, software engineering represents the perfect blend of technical challenge, creative expression, and social impact. I'm drawn to the constant evolution of technology, the collaborative nature of the field, and the opportunity to work on projects that can scale to make a real difference.

            What's Next?
            As I continue on this journey, I'm excited to learn from others, share my own experiences, and contribute to the development of innovative solutions that can drive positive change. I'm looking forward to collaborating with like-minded individuals, exploring new technologies, and pushing the boundaries of what's possible.
          </p>
          <p>
            When I'm not coding, you can find me on other electrical installations, Solar systems, power backups, solar water pumping, solar water heating projects.
          </p>

          {/* Pitch Video Section */}
          <div className="pitch-video-section">
            <h3>My 60-Second Pitch</h3>
            <div className="video-container">
              {/* Option 1: Upload video to your project */}
              <video controls className="pitch-video">
                <source src="/videos/my-pitch-video.mp4" type="video/mp4" />
                <source src="/videos/my-pitch-video.webm" type="video/webm" />
                Your browser does not support the video tag.
              </video>
              
              {/* Option 2: Embed YouTube/Vimeo Video */}
              {/* <div className="video-wrapper">
                <iframe 
                  src="https://www.youtube.com/embed/YOUR_VIDEO_ID" 
                  title="My Professional Pitch" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div> */}
              
              {/* Option 3: Placeholder with upload instructions */}
              {/* <div className="video-placeholder">
                <div className="upload-instructions">
                  <h4>Ready to Add Your Pitch Video?</h4>
                  <p>1. Record a 60-90 second professional pitch</p>
                  <p>2. Upload to YouTube or your project's public folder</p>
                  <p>3. Replace this placeholder with your video</p>
                  <div className="video-tips">
                    <strong>Tips:</strong> 
                    <ul>
                      <li>Introduce yourself and your passion</li>
                      <li>Highlight your unique electrical engineering background</li>
                      <li>Showcase your projects briefly</li>
                      <li>Explain why you're transitioning to software</li>
                      <li>End with a call to action</li>
                    </ul>
                  </div>
                </div>
              </div> */}
            </div>
            <p className="video-caption">
              A brief introduction to who I am, what I'm passionate about, and why I'm excited about software engineering.
            </p>
          </div>
        </div>
      </section>
      <Skills />
    </>
  );
};

export default About;