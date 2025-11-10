import React, { useState } from 'react';

const ProjectCard = ({ project }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleLinkClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`project-card ${isFlipped ? 'flipped' : ''}`}>
      <div className="project-card-inner">
        {/* Front of Card */}
        <div className="project-card-front">
          <div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="tech-stack"><strong>Tech:</strong> {project.tech}</p>
          </div>
          <button 
            className="flip-button"
            onClick={(e) => {
              e.stopPropagation();
              setIsFlipped(true);
            }}
          >
            Click for Details
          </button>
        </div>

        {/* Back of Card */}
        <div className="project-card-back">
          <div>
            <h3>{project.title}</h3>
            <p><strong>The Challenge:</strong> {project.problem}</p>
            <p><strong>My Solution:</strong> {project.solution}</p>
          </div>
          <div>
            <div className="project-links">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleLinkClick(project.demoLink);
                }}
              >
                Live Demo
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleLinkClick(project.githubLink);
                }}
              >
                GitHub
              </button>
            </div>
            <button 
              className="flip-button"
              onClick={(e) => {
                e.stopPropagation();
                setIsFlipped(false);
              }}
            >
              Back to Overview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;