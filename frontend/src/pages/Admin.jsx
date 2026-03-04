import React, { useState } from 'react';
import { LayoutDashboard, Book, Calendar, MessageSquare, LogOut } from 'lucide-react';
import './Admin.css';

const Admin = () => {
    const [activeTab, setActiveTab] = useState('books');

    return (
        <div className="admin-page section">
            <div className="container admin-container">
                <aside className="admin-sidebar glass">
                    <div className="admin-user">
                        <div className="admin-avatar">A</div>
                        <h3>Library Admin</h3>
                    </div>
                    <nav className="admin-nav">
                        <button
                            className={activeTab === 'books' ? 'active' : ''}
                            onClick={() => setActiveTab('books')}
                        >
                            <Book size={20} /> Manage Books
                        </button>
                        <button
                            className={activeTab === 'events' ? 'active' : ''}
                            onClick={() => setActiveTab('events')}
                        >
                            <Calendar size={20} /> Manage Events
                        </button>
                        <button
                            className={activeTab === 'messages' ? 'active' : ''}
                            onClick={() => setActiveTab('messages')}
                        >
                            <MessageSquare size={20} /> Messages
                        </button>
                    </nav>
                    <button className="logout-btn"><LogOut size={20} /> Logout</button>
                </aside>

                <main className="admin-main glass">
                    <div className="admin-header">
                        <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Dashboard</h2>
                        <button className="btn-primary">+ Add New {activeTab.slice(0, -1)}</button>
                    </div>

                    <div className="admin-content">
                        <div className="table-placeholder">
                            <p>Table of {activeTab} will appear here.</p>
                            <div className="mock-row"></div>
                            <div className="mock-row"></div>
                            <div className="mock-row"></div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Admin;
