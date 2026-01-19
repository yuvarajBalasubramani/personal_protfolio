import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.png';
import '../styles/About.css';

const About = () => {
    return (
        <section className="about-section section" id="about">
            <div className="container">
                <div className="about-grid">
                    <motion.div
                        className="about-left"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h1 className="about-heading">
                            LET ME <span className="text-purple">INTRODUCE</span> MYSELF
                        </h1>

                        <div className="about-body">
                            <p>
                                I'm Yuvaraj, a passionate tech enthusiast with a strong foundation in programming, problem-solving, and web development.
                                Currently pursuing my <b className="text-purple">B.Tech in Information Technology</b>.
                            </p>

                            <p>
                                I am fluent in classics like
                                <i className="text-purple"> Java, JavaScript, and React JS. </i>
                            </p>

                            <p>
                                My field of interest is building new <b className="text-purple">Web Technologies</b>.
                            </p>

                            <p>
                                Whenever possible, I also apply my passion for developing products with <b className="text-purple">Node.js</b> and
                                <i> Modern JavaScript Libraries and Frameworks</i>  like
                                <b className="text-purple"> React.js</b>.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-right"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <img src={profileImg} className="img-fluid about-img" alt="avatar" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
