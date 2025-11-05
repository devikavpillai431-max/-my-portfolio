import React from 'react';
import './About.css';

const About = () => {
  return (
    

    <section className="about">
    
        <div className="about-container">
            <div className="about-pic">
          <img src="/portfolio\public\gold logo mee.png" alt="Devika V Pillai" />
            </div>
            <div className="about-text">
          <h2>About Me</h2>
          <p className='para'>
            Hi, I’m <b>Devika V Pillai</b>, a passionate <b>MERN Stack Developer</b> with a strong interest 
            in <b>Artificial Intelligence, Machine Learning, and Robotics and designing</b>. 
            I recently completed my  graduation, and I enjoy building 
            modern web applications that  solve real-world problems.
          </p>
          <p>
            I have hands-on experience with <b>React, Node.js, Express, and MongoDB</b>. 
            I’m also skilled in developing full-stack web applications. 
            My goal is to combine creativity with technology to build impactful digital solutions.
          </p>
          <p>
            When I’m not coding, I love exploring new technologies, working on personal projects, 
            and sharing knowledge with others. 
          </p>

          {/* <a href="portfolio\public\gold logo mee.png" download className="btn1">Download CV</a> */}
            </div>
        </div>
    </section>

    
  )
}

export default About