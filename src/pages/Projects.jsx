import React from 'react';
import './Projects.css';

const Projects = () => {
    const handleCardClick = (message) => {
        alert(message);
    };

    return (
        <div className="projects-container">
            <div className="projects-grid">
                <div className="project-card" onClick={() => handleCardClick('This is my project')}>
                    <div className="project-icon">💻</div>
                    <h3 className="project-title">My Projects</h3>
                    <p>A collection of my recent work and personal projects.</p>
                    <button>View</button>
                </div>
                <div className="project-card" onClick={() => handleCardClick('This is my resume')}>
                    <div className="project-icon">📄</div>
                    <h3 className="project-title">My Resume</h3>
                    <p>A summary of my professional experience and skills.</p>
                    <button>View</button>
                </div>
                <div className="project-card" onClick={() => handleCardClick('This is my CV')}>
                    <div className="project-icon">📜</div>
                    <h3 className="project-title">My CV</h3>
                    <p>A detailed document of my academic and professional background.</p>
                    <button>View</button>
                </div>
            </div>
        </div>
    );
};

export default Projects;