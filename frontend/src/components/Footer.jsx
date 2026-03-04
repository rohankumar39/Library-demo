import React from 'react';
import { Link } from 'react-router-dom';
import { Library, Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <Link to="/" className="logo">
                        <Library size={32} className="logo-icon" />
                        <span>Athenaeum</span>
                    </Link>
                    <p>Preserving the past, exploring the future. Your gateway to knowledge and community since 1920.</p>
                    <div className="social-links">
                        <a href="#"><Facebook size={20} /></a>
                        <a href="#"><Twitter size={20} /></a>
                        <a href="#"><Instagram size={20} /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/books">Books</Link></li>
                        <li><Link to="/membership">Membership</Link></li>
                        <li><Link to="/events">Events</Link></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h3>Support</h3>
                    <ul>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                    </ul>
                </div>

                <div className="footer-newsletter">
                    <h3>Newsletter</h3>
                    <p>Get the latest news and event updates.</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Email Address" />
                        <button><Mail size={20} /></button>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; 2024 Athenaeum Public Library. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
