import React from 'react';
import ProjectCard from '../components/ProjectCard';
import '../styles/Projects.css';

const Projects = () => {
    const projectList = [
        {
            title: "Task Manager App",
            description: "A streamlined task management tool helping users organize their daily workflow efficiently.",
            tech: ["React", "LocalStorage", "Framer Motion"],
            github: "https://github.com/yuvarajBalasubramani",
            live: "https://vercel.com"
        },
        {
            title: "Weather Dashboard",
            description: "Real-time weather application using OpenWeatherMap API with location detection.",
            tech: ["JavaScript", "API Integration", "CSS3"],
            github: "https://github.com/yuvarajBalasubramani",
            live: "https://vercel.com"
        },
        {
            title: "Portfolio 2.0",
            description: "A complete redesign of my personal portfolio using modern web technologies and minimalist principles.",
            tech: ["React", "Components", "Responsive"],
            github: "https://github.com/yuvarajBalasubramani/personal_protfolio",
            live: "https://vercel.com"
        },
        {
            title: "E-commerce UI",
            description: "Concept landing page for a modern lifestyle brand with cart functionality.",
            tech: ["React", "Context API", "Styled"],
            github: "https://github.com/yuvarajBalasubramani/Full-Stack",
            live: "https://full-stack-tbq9.vercel.app/"
        }
    ];

    return (
        <div className="projects-page section">
            <div className="container">
                <h1 className="section-title">Featured Projects</h1>
                <div className="projects-grid">
                    {projectList.map((project, index) => (
                        <ProjectCard key={index} {...project} delay={index * 0.1} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
