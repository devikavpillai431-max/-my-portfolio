import React from "react";
import "./Skill.css";

function Skills() {
  const skills = [
    { name: "HTML", level: "90%" },
    { name: "CSS", level: "85%" },
    { name: "JavaScript", level: "75%" },
    { name: "React", level: "70%" },
    { name: "Node.js", level: "60%" },
    { name: "MongoDB", level: "55%" },
  ];

  return (
    <section className="skill">
    <div className="skills-container">
      <h1>My Skills</h1>
      
      <div className="skills-list">
        {skills.map((skill, index) => (
          <div key={index} className="skill">
            <span>{skill.name}</span>
            <div className="progress-bar">
              <div className="progress" style={{ width: skill.level }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}

export default Skills;
