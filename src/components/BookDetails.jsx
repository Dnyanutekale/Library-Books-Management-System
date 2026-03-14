import React from 'react';
import { X, Star, Book as BookIcon, User, Building, Tag, CheckCircle, Share2, Heart } from 'lucide-react';
import './BookDetails.css';

const BookDetails = ({ isOpen, onClose, book }) => {
  if (!isOpen || !book) return null;

  return (
    <div className="modal-overlay">
      <div className="details-card card">
        <button className="details-close" onClick={onClose}><X size={24} /></button>
        
        <div className="details-layout">
          <div className="details-image">
            <img src={book.image} alt={book.title} />
            <div className="details-actions-overlay">
              <button className="btn-circle"><Heart size={20} /></button>
              <button className="btn-circle"><Share2 size={20} /></button>
            </div>
          </div>

          <div className="details-content">
            <div className="details-header-info">
              <span className="details-category">{book.category}</span>
              <h1>{book.title}</h1>
              <p className="details-author">By <span>{book.author}</span></p>
              
              <div className="details-meta">
                 <div className="meta-item">
                    <Star size={16} fill="var(--secondary)" color="var(--secondary)" />
                    <span>{book.rating} Rating</span>
                 </div>
                 <div className="meta-divider"></div>
                 <div className="meta-item">
                    <span className={`status-pill ${book.status.toLowerCase()}`}>{book.status}</span>
                 </div>
              </div>
            </div>

            <div className="details-body">
               <h3>Short Summary</h3>
               <p>{book.summary || "No summary available for this book."}</p>
               
               <div className="details-specs">
                  <div className="spec">
                    <Building size={16} />
                    <div>
                      <span>Publication</span>
                      <p>{book.publication}</p>
                    </div>
                  </div>
                  <div className="spec">
                    <Tag size={16} />
                    <div>
                      <span>Book ID</span>
                      <p>#LIB-{book.id}00{book.id}</p>
                    </div>
                  </div>
               </div>
            </div>

            <div className="details-footer">
               <div className="price-section">
                 <span>Member Price</span>
                 <p>₹{book.price}</p>
               </div>
               <button className="btn-primary reserve-btn">
                 <CheckCircle size={20} /> Reserve Book
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
