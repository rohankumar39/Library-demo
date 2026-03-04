import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <section className="section page-header">
                <div className="container">
                    <h1>About Our Library</h1>
                    <p>Preserving knowledge and inspiring minds since 1920.</p>
                </div>
            </section>

            <section className="section">
                <div className="container about-grid">
                    <div className="about-text">
                        <h2>Our Mission</h2>
                        <p>Athenaeum Library is committed to providing a sanctuary for learning, research, and community growth. We believe that access to information is a fundamental right and aim to bridge the gap between tradition and technology.</p>
                        <p>Our collection spans from rare manuscripts to the latest digital journals, curated to serve scholars, students, and avid readers alike.</p>

                        <div className="facilities">
                            <h3>Our Facilities</h3>
                            <ul>
                                <li>Quiet Study Zones</li>
                                <li>Digital Resource Center</li>
                                <li>Rare Book Archive</li>
                                <li>Children's Reading Room</li>
                                <li>Conference & Workshop Rooms</li>
                            </ul>
                        </div>
                    </div>
                    <div className="about-image-grid">
                        <div className="about-img-item large"></div>
                        <div className="about-img-item small"></div>
                    </div>
                </div>
            </section>

            <section className="section bg-alt">
                <div className="container info-cards">
                    <div className="info-card">
                        <Clock className="info-icon" />
                        <h3>Opening Hours</h3>
                        <p>Monday - Friday: 8:00 AM - 10:00 PM</p>
                        <p>Saturday: 9:00 AM - 8:00 PM</p>
                        <p>Sunday: 10:00 AM - 6:00 PM</p>
                    </div>
                    <div className="info-card">
                        <MapPin className="info-icon" />
                        <h3>Location</h3>
                        <p>123 Scholarly Way, Academic District</p>
                        <p>Library Square, Metropolitan City</p>
                        <p>ZIP: 560001</p>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="container map-section">
                    <h2>Find Us</h2>
                    <div className="map-placeholder glass">
                        <div className="map-overlay">
                            <MapPin size={48} />
                            <p>Google Maps Integration Placeholder</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
