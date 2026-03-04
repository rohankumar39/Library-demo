import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Calendar, ArrowRight } from 'lucide-react';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    const heroRef = useRef(null);
    const featureRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.hero-content > *', {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: 'power3.out'
            });

            gsap.from('.feature-card', {
                scrollTrigger: {
                    trigger: '.features-grid',
                    start: 'top 80%',
                },
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out'
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="home-page" ref={heroRef}>
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <h1>Discover Your Next <span className="highlight">Great Adventure</span></h1>
                    <p>Welcome to Athenaeum, where history meets modern learning. Explore our vast collection of books and join a community of lifelong learners.</p>
                    <div className="hero-btns">
                        <button className="btn-primary">Browse Collection</button>
                        <button className="btn-secondary">Join Library</button>
                    </div>
                </div>
            </section>

            {/* Features/Stats */}
            <section className="section bg-alt" ref={featureRef}>
                <div className="container">
                    <div className="features-grid">
                        <div className="feature-card">
                            <BookOpen size={40} className="feature-icon" />
                            <h3>50,000+ Books</h3>
                            <p>From classics to the latest bestsellers across all genres.</p>
                        </div>
                        <div className="feature-card">
                            <Users size={40} className="feature-icon" />
                            <h3>Community First</h3>
                            <p>Rich history with a modern approach to community learning.</p>
                        </div>
                        <div className="feature-card">
                            <Calendar size={40} className="feature-icon" />
                            <h3>Events & Talks</h3>
                            <p>Weekly workshops, author talks, and reading clubs.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Books teaser */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2>Featured Books</h2>
                        <Link to="/books" className="view-all">View All <ArrowRight size={16} /></Link>
                    </div>
                    <div className="books-preview-grid">
                        {/* Mock books for now */}
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="book-teaser-card">
                                <div className="book-cover-placeholder"></div>
                                <div className="book-info">
                                    <h4>The Great Beyond</h4>
                                    <p>Adeline Miller</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Membership CTA */}
            <section className="section membership-cta">
                <div className="container cta-content">
                    <h2>Become a Member Today</h2>
                    <p>Get unlimited access to our physical and digital collection, exclusive events, and more.</p>
                    <button className="btn-primary">Sign Up Online</button>
                </div>
            </section>
        </div>
    );
};

export default Home;
