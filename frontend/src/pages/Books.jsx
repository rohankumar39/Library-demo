import React, { useState, useEffect } from 'react';
import { Search, Filter, Book as BookIcon } from 'lucide-react';
import api from '../utils/api';
import './Books.css';

const Books = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('');

    const categories = ['History', 'Science', 'Literature', 'Philosophy', 'Art', 'Technology'];

    useEffect(() => {
        fetchBooks();
    }, [category]);

    const fetchBooks = async () => {
        setLoading(true);
        try {
            const response = await api.get('/books', {
                params: { category, search: searchTerm }
            });
            setBooks(response.data);
        } catch (error) {
            console.error('Error fetching books:', error);
            // Fallback to mock data if backend not running
            setBooks([
                { id: '1', title: 'The Old Man and the Sea', author: 'Ernest Hemingway', category: 'Literature', status: 'Available', published_year: 1952 },
                { id: '2', title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', status: 'Borrowed', published_year: 1988 },
                { id: '3', title: 'The Republic', author: 'Plato', category: 'Philosophy', status: 'Available', published_year: -375 },
                { id: '4', title: 'Meditations', author: 'Marcus Aurelius', category: 'Philosophy', status: 'Available', published_year: 180 },
            ]);
        }
        setLoading(false);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchBooks();
    };

    return (
        <div className="books-page">
            <section className="section page-header">
                <div className="container">
                    <h1>Our Collection</h1>
                    <p>Explore thousands of books across various categories.</p>
                </div>
            </section>

            <section className="section bg-alt">
                <div className="container">
                    <div className="books-filter-bar glass">
                        <form onSubmit={handleSearch} className="search-form">
                            <input
                                type="text"
                                placeholder="Search by title, author, or ISBN..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <button type="submit" className="search-submit"><Search size={20} /></button>
                        </form>

                        <div className="filters">
                            <div className="filter-group">
                                <Filter size={18} />
                                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                    <option value="">All Categories</option>
                                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="books-grid">
                        {loading ? (
                            <div className="loading">Loading books...</div>
                        ) : books.length > 0 ? (
                            books.map(book => (
                                <div key={book.id} className="book-card">
                                    <div className="book-card-image">
                                        {book.cover_image ? (
                                            <img src={book.cover_image} alt={book.title} />
                                        ) : (
                                            <div className="book-placeholder"><BookIcon size={48} /></div>
                                        )}
                                        <span className={`status-badge ${book.status.toLowerCase()}`}>
                                            {book.status}
                                        </span>
                                    </div>
                                    <div className="book-card-info">
                                        <span className="book-category">{book.category}</span>
                                        <h3>{book.title}</h3>
                                        <p className="book-author">by {book.author}</p>
                                        <p className="book-year">Published: {book.published_year}</p>
                                        <button className="view-details">View Details</button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="no-results">No books found matching your criteria.</div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Books;
