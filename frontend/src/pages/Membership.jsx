import React, { useState } from 'react';
import { Check } from 'lucide-react';
import './Membership.css';

const Membership = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        plan: 'standard',
        address: ''
    });

    const plans = [
        {
            id: 'student',
            name: 'Student',
            price: '$5/mo',
            features: ['2 Books at a time', '1 week loan period', 'Digital Access', 'Wifi Pass']
        },
        {
            id: 'standard',
            name: 'Standard',
            price: '$12/mo',
            features: ['5 Books at a time', '3 weeks loan period', 'Digital Access', 'Event Discounts', 'Workspace Access']
        },
        {
            id: 'premium',
            name: 'Premium',
            price: '$25/mo',
            features: ['Unlimited Books', '6 weeks loan period', 'Digital Archive Access', 'VIP Event Access', 'Private Study Room']
        }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Registration submitted! We will contact you soon.');
    };

    return (
        <div className="membership-page">
            <section className="section page-header">
                <div className="container">
                    <h1>Membership Plans</h1>
                    <p>Choose the plan that fits your reading journey.</p>
                </div>
            </section>

            <section className="section">
                <div className="container plans-grid">
                    {plans.map(plan => (
                        <div key={plan.id} className={`plan-card ${plan.id === 'standard' ? 'featured' : ''}`}>
                            {plan.id === 'standard' && <div className="popular-tag">Most Popular</div>}
                            <h3>{plan.name}</h3>
                            <div className="price">{plan.price}</div>
                            <ul>
                                {plan.features.map((feature, i) => (
                                    <li key={i}><Check size={18} className="check-icon" /> {feature}</li>
                                ))}
                            </ul>
                            <button className={`btn-${plan.id === 'standard' ? 'primary' : 'secondary'}`}>Select Plan</button>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section bg-alt">
                <div className="container registration-container">
                    <div className="registration-content">
                        <h2>Online Registration</h2>
                        <p>Fill out the form below to start your membership process. You will need to visit the library with a valid ID to finalize your card.</p>

                        <form className="registration-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" placeholder="John Doe" required />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" placeholder="john@example.com" required />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input type="tel" placeholder="+1 (555) 000-0000" />
                                </div>
                                <div className="form-group">
                                    <label>Selected Plan</label>
                                    <select>
                                        <option value="student">Student</option>
                                        <option value="standard">Standard</option>
                                        <option value="premium">Premium</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Home Address</label>
                                <textarea rows="3" placeholder="Enter your full address"></textarea>
                            </div>
                            <button type="submit" className="btn-primary">Submit Application</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Membership;
