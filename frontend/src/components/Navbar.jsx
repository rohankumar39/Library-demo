import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Library, Menu, X, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''} glass`}>
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <Library size={32} className="logo-icon" />
                    <span>Athenaeum</span>
                </Link>

                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                    <Link to="/books" className={location.pathname === '/books' ? 'active' : ''}>Books</Link>
                    <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>About</Link>
                    <Link to="/membership" className={location.pathname === '/membership' ? 'active' : ''}>Membership</Link>
                    <Link to="/events" className={location.pathname === '/events' ? 'active' : ''}>Events</Link>
                    <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
                </div>

                <div className="nav-actions">
                    <button className="search-btn"><Search size={20} /></button>
                    <button className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
