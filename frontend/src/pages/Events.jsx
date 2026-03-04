import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import api from '../utils/api';
import './Events.css';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await api.get('/events');
            setEvents(response.data);
        } catch (error) {
            console.error('Error fetching events:', error);
            // Mock data
            setEvents([
                {
                    id: '1',
                    title: 'Author Talk: The Magic of Realism',
                    date: '2024-03-15T18:30:00',
                    location: 'Grand Hall',
                    description: 'Join us for an evening with award-winning author Dr. Elena Vance as she discusses the evolution of magical realism in modern literature.',
                    image: null
                },
                {
                    id: '2',
                    title: 'Workshop: Digital Archiving for Beginners',
                    date: '2024-03-22T10:00:00',
                    location: 'Lab 201',
                    description: 'Learn how to preserve your family history using modern digital tools. This hands-on workshop covers scanning, metadata, and cloud storage.',
                    image: null
                },
                {
                    id: '3',
                    title: 'Children\'s Storytelling Saturday',
                    date: '2024-03-25T11:00:00',
                    location: 'Reading Corner',
                    description: 'A magical morning of storytelling and interactive puppets for children aged 5-10. This week: Legends of the High Seas.',
                    image: null
                }
            ]);
        }
        setLoading(false);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return {
            day: date.getDate(),
            month: date.toLocaleString('default', { month: 'short' }),
            time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
    };

    return (
        <div className="events-page">
            <section className="section page-header">
                <div className="container">
                    <h1>Events & Workshops</h1>
                    <p>Join us for talks, workshops, and community gatherings.</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="events-list">
                        {events.map(event => {
                            const { day, month, time } = formatDate(event.date);
                            return (
                                <div key={event.id} className="event-item glass">
                                    <div className="event-date-box">
                                        <span className="ev-day">{day}</span>
                                        <span className="ev-month">{month}</span>
                                    </div>
                                    <div className="event-content">
                                        <div className="event-meta">
                                            <span><Clock size={16} /> {time}</span>
                                            <span><MapPin size={16} /> {event.location}</span>
                                        </div>
                                        <h2>{event.title}</h2>
                                        <p>{event.description}</p>
                                        <button className="event-btn">Register <ArrowRight size={16} /></button>
                                    </div>
                                    <div className="event-image-placeholder"></div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="section bg-alt">
                <div className="container">
                    <div className="section-header">
                        <h2>Past Events Gallery</h2>
                    </div>
                    <div className="gallery-grid">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="gallery-item">
                                <div className="gallery-overlay">
                                    <span>Workshop {i} - 2023</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Events;
