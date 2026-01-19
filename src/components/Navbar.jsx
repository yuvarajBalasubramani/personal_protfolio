import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiCode, FiFileText, FiHome } from 'react-icons/fi';
import resume from "../assets/resume_personal.pdf";

import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', path: '/', icon: <FiHome /> },
    { title: 'About', path: '/about', icon: <FiUser /> },
    { title: 'Projects', path: '/projects', icon: <FiCode /> },
    // { title: 'Resume', path: '/resume_personal.pdf', icon: <FiFileText /> },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="logo">Yuvaraj</Link>

        {/* Desktop Menu */}
        <ul className="nav-links desktop">
          {navLinks.map((link) => (
            <li key={link.title}>
              <Link to={link.path} className={location.pathname === link.path ? 'active' : ''}>
                <span className="nav-icon">{link.icon}</span> {link.title}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={resume}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              <FiFileText /> Resume
            </a>
          </li>
          <li>

            <a
              href="https://github.com/yuvarajBalasubramani"
              target="_blank"
              rel="noreferrer"
              className="btn-github"
            >
              ★ GitHub
            </a>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FiX /> : <FiMenu />}
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.title}>
                <Link to={link.path} onClick={toggleMenu}>
                  {link.icon} {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
