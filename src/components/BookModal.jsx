import React from 'react';
import { X, Book, User, Building, Tag, CreditCard, Image as ImageIcon, FileText } from 'lucide-react';
import './BookModal.css';

const BookModal = ({ isOpen, onClose, book, onSave }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content card">
        <div className="modal-header">
          <h2>{book ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="close-btn" onClick={onClose}><X size={24} /></button>
        </div>
        
        <form className="modal-form" onSubmit={(e) => { e.preventDefault(); onSave(); }}>
          <div className="form-grid">
            <div className="form-group">
              <label><Book size={16} /> Book Name</label>
              <input type="text" placeholder="Enter book title" defaultValue={book?.title} required />
            </div>
            <div className="form-group">
              <label><User size={16} /> Author Name</label>
              <input type="text" placeholder="Enter author name" defaultValue={book?.author} required />
            </div>
            <div className="form-group">
              <label><Building size={16} /> Publication</label>
              <input type="text" placeholder="Enter publication name" defaultValue={book?.publication} required />
            </div>
            <div className="form-group">
              <label><CreditCard size={16} /> Price (₹)</label>
              <input type="number" placeholder="Enter price" defaultValue={book?.price} required />
            </div>
            <div className="form-group">
              <label><Tag size={16} /> Category</label>
              <select defaultValue={book?.category || "Computer Science Books"}>
                <option>Computer Science Books</option>
                <option>Physics Books</option>
                <option>Science Books</option>
                <option>Psychology Books</option>
                <option>Kids Books</option>
              </select>
            </div>
            <div className="form-group">
              <label><ImageIcon size={16} /> Cover Image URL</label>
              <input type="text" placeholder="https://..." defaultValue={book?.image} required />
            </div>
          </div>

          <div className="form-group full-width">
            <label><FileText size={16} /> Short Summary</label>
            <textarea rows="4" placeholder="Brief description of the book..." defaultValue={book?.summary} required></textarea>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookModal;
