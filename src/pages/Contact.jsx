import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiSend, FiMapPin, FiPhone } from 'react-icons/fi';
import '../styles/Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent! (Simulated)');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="contact-page section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="contact-wrapper"
                >
                    <div className="contact-info">
                        <h2>Let's Talk</h2>
                        <p>Have a project in mind or just want to say hi? I'm always open to discussing new ideas.</p>

                        <div className="info-item">
                            <FiMail className="icon" />
                            <span>hello@yuvaraj.dev</span>
                        </div>
                        <div className="info-item">
                            <FiMapPin className="icon" />
                            <span>India</span>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="John Doe"
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="john@example.com"
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="4"
                                placeholder="Tell me about your project..."
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-block">
                            Send Message <FiSend />
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
