import React from 'react';
import { FiGithub, FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi';
import '../styles/Footer.css';

const Footer = () => {
    return (
        <section className="footer-section">
            <div className="container">
                <div className="footer-content">
                    <h3>FIND ME ON</h3>
                    <p>Feel free to <span className="text-purple">connect</span> with me</p>

                    <ul className="social-icons">
                        <li className="social-icon-item">
                            <a href="https://github.com/yuvarajBalasubramani" target="_blank" rel="noreferrer" className="social-icon">
                                <FiGithub />
                            </a>
                        </li>
                        {/* <li className="social-icon-item">
                            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon">
                                <FiTwitter />
                            </a>
                        </li> */}
                        <li className="social-icon-item">
                            <a href="https://www.linkedin.com/in/yuvaraj-balasubramani-a30640296/" target="_blank" rel="noreferrer" className="social-icon">
                                <FiLinkedin />
                            </a>
                        </li>
                        <li className="social-icon-item">
                            <a href="https://www.instagram.com/yuvaraj_25_/?__pwa=1" target="_blank" rel="noreferrer" className="social-icon">
                                <FiInstagram />
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="footer-copy">
                    <p>© {new Date().getFullYear()} Designed and Developed by <b>Yuvaraj</b>.</p>
                </div>
            </div>
        </section>
    );
};

export default Footer;
