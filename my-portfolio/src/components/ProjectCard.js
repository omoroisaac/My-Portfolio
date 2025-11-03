import React, { useState } from 'react';

const ProjectCard = ({ project }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="project-card" onClick={() => setIsFlipped(!isFlipped)}>
      <div className={`project-card-inner ${isFlipped ? 'flipped' : ''}`}>
        {/* Front of Card */}
        <div className="project-card-front">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <p><strong>Tech:</strong> {project.tech}</p>
          <button className="flip-button">Click for Details</button>
        </div>
        {/* Back of Card */}
        <div className="project-card-back">
          <p><strong>The Challenge:</strong> {project.problem}</p>
          <p><strong>My Solution:</strong> {project.solution}</p>
          <div className="project-links">
            <a href={project.demoLink} target="_blank" rel="noopener noreferrer">Live Demo</a>
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <button className="flip-button">Back to Overview</button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;