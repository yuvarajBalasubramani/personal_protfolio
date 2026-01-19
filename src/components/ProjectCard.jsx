import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import '../styles/ProjectCard.css';

const ProjectCard = ({ title, description, tech, github, live, delay }) => {
    return (
        <motion.div
            className="project-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -8 }}
        >
            <div className="card-header">
                <div className="folder-icon">
                    <FiFolder size={40} strokeWidth={1.5} />
                </div>
                <div className="project-links">
                    {github && (
                        <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repo">
                            <FiGithub size={20} />
                        </a>
                    )}
                    {live && (
                        <a href={live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                            <FiExternalLink size={20} />
                        </a>
                    )}
                </div>
            </div>

            <h3 className="project-title">{title}</h3>
            <p className="project-desc">{description}</p>

            <div className="project-tech">
                {tech.map((t, index) => (
                    <span key={index}>{t}</span>
                ))}
            </div>
        </motion.div>
    );
};

export default ProjectCard;
