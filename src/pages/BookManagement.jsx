import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Edit2, Trash2, MoreVertical, 
  ChevronLeft, ChevronRight, BookOpen, User, Tag, 
  ArrowUpDown, ExternalLink 
} from 'lucide-react';
import { BOOKS_DATA, CATEGORIES } from '../data/mockData';
import BookModal from '../components/BookModal';
import BookDetails from '../components/BookDetails';
import './BookManagement.css';

const BookManagement = () => {
  const [books, setBooks] = useState(BOOKS_DATA);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const [editingBook, setEditingBook] = useState(null);
  const [viewingBook, setViewingBook] = useState(null);

  const handleSave = () => {
    setShowAddModal(false);
    setEditingBook(null);
    // Logic for saving (localStorage) could go here
  };

  return (
    <div className="management-container">
      <div className="management-header">
        <div className="title-area">
          <h1>Book Cabinet</h1>
          <p>Manage and organize your library collection</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditingBook(null); setShowAddModal(true); }}>
          <Plus size={20} /> Add New Book
        </button>
      </div>

      <div className="filter-bar card">
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search by title or author..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <div className="filter-select">
            <Filter size={18} />
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <button className="btn-secondary">
            <ArrowUpDown size={18} /> Sort
          </button>
        </div>
      </div>

      <div className="books-table-container card">
        <table className="books-table">
          <thead>
            <tr>
              <th>Book Detail</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Rating</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.id} className="clickable-row" onClick={() => setViewingBook(book)}>
                <td>
                  <div className="book-cell">
                    <img src={book.image} alt={book.title} />
                    <div className="book-info">
                      <span className="book-title">{book.title}</span>
                      <span className="book-author">{book.author}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="category-tag">{book.category}</span>
                </td>
                <td>
                  <span className="price-tag">₹{book.price}</span>
                </td>
                <td>
                  <span className={`status-pill ${book.status.toLowerCase()}`}>
                    {book.status}
                  </span>
                </td>
                <td>
                   <div className="rating-pill">
                     <span>{book.rating}</span>
                   </div>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="icon-btn edit" title="Edit Book" onClick={() => { setEditingBook(book); setShowAddModal(true); }}><Edit2 size={16} /></button>
                    <button className="icon-btn delete" title="Delete Book"><Trash2 size={16} /></button>
                    <button className="icon-btn more"><MoreVertical size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredBooks.length === 0 && (
          <div className="no-results">
            <BookOpen size={48} />
            <h3>No books found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}

        <div className="table-footer">
          <p>Showing {filteredBooks.length} of {books.length} books</p>
          <div className="pagination">
            <button className="page-btn"><ChevronLeft size={18} /></button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>

      <BookModal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)} 
        book={editingBook}
        onSave={handleSave}
      />

      <BookDetails 
        isOpen={!!viewingBook} 
        onClose={() => setViewingBook(null)} 
        book={viewingBook}
      />
    </div>
  );
};

export default BookManagement;
