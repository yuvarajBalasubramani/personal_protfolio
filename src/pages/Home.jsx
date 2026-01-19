import React from 'react';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import developerImg from '../assets/profile.png';
import '../styles/Home.css';

const Home = () => {
    return (
        <section className="home-section" id="home">
            <div className="container home-content">
                <motion.div
                    className="home-header"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="greeting">
                        Hi There! <span className="wave" role="img" aria-labelledby="wave">👋🏻</span>
                    </h2>

                    <h1 className="heading-name">
                        I'M <strong className="main-name">YUVARAJ</strong>
                    </h1>

                    <div style={{ padding: 50, textAlign: "left" }}>
                        <Typewriter
                            options={{
                                strings: [
                                    "Software Developer",
                                    "Freelancer",
                                    "MERN Stack Developer",
                                    "Open Source Contributor",
                                ],
                                autoStart: true,
                                loop: true,
                                deleteSpeed: 50,
                            }}
                        />
                    </div>
                </motion.div>

                <motion.div
                    className="home-img"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src={developerImg}
                        alt="home pic"
                        className="hero-avatar"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Home;
