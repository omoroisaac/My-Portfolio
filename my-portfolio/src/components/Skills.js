import React from 'react';

const Skills = () => {
  const proficientSkills = ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React'];
  const familiarSkills = ['Vue', 'Python', 'C++'];
  
  return (
    <section id="skills" className="skills">
      <h2>Skills & Technologies</h2>
      <div className="skills-container">
        <div className="skills-category">
          <h3>Proficient</h3>
          <ul>
            {proficientSkills.map((skill, index) => <li key={index}>{skill}</li>)}
          </ul>
        </div>
        <div className="skills-category">
          <h3>Familiar</h3>
          <ul>
            {familiarSkills.map((skill, index) => <li key={index}>{skill}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;