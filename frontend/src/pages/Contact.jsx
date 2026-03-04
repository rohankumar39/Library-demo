import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import api from '../utils/api';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await api.post('/contact/', formData);
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            console.error('Error sending message:', error);
            setStatus('error');
        }
    };

    return (
        <div className="contact-page">
            <section className="section page-header">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p>Have questions? We're here to help you.</p>
                </div>
            </section>

            <section className="section">
                <div className="container contact-grid">
                    <div className="contact-info">
                        <h2>Get In Touch</h2>
                        <p>Whether you're looking for a specific book, inquiring about membership, or planning a visit, our team is ready to assist you.</p>

                        <div className="contact-methods">
                            <div className="method">
                                <div className="icon-box"><Phone size={24} /></div>
                                <div>
                                    <h3>Phone</h3>
                                    <p>+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="method">
                                <div className="icon-box"><Mail size={24} /></div>
                                <div>
                                    <h3>Email</h3>
                                    <p>info@athenaeum-library.org</p>
                                </div>
                            </div>
                            <div className="method">
                                <div className="icon-box"><MapPin size={24} /></div>
                                <div>
                                    <h3>Location</h3>
                                    <p>123 Scholarly Way, Academic District, Metropolis</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container glass">
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="How can we help?"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Tell us what you're thinking..."
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-primary" disabled={status === 'sending'}>
                                {status === 'sending' ? 'Sending...' : 'Send Message'} <Send size={18} />
                            </button>

                            {status === 'success' && <p className="status-msg success">Message sent successfully!</p>}
                            {status === 'error' && <p className="status-msg error">Something went wrong. Please try again.</p>}
                        </form>
                    </div>
                </div>
            </section>

            <div className="full-width-map">
                <div className="map-placeholder">
                    <p>Interactive Map Integration</p>
                </div>
            </div>
        </div>
    );
};

export default Contact;
