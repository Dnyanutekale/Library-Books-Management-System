import React from 'react';
import { Search, Heart, BookOpen, GraduationCap, TrendingUp, Sparkles } from 'lucide-react';
import { BOOKS_DATA } from '../data/mockData';
import './Students.css';

const Students = () => {
  return (
    <div className="students-page">
      <div className="students-header">
        <div className="header-content">
          <h1>Student Learning Zone</h1>
          <p>Explore resources, find study materials, and track your favorites.</p>
        </div>
        <div className="student-stats">
          <div className="mini-stat">
            <BookOpen size={18} />
            <span>12 Books Read</span>
          </div>
          <div className="mini-stat">
            <Heart size={18} />
            <span>8 Favorites</span>
          </div>
        </div>
      </div>

      <div className="student-actions card">
         <div className="search-wrap">
           <Search size={20} />
           <input type="text" placeholder="What would you like to learn today?" />
         </div>
         <div className="quick-filters">
           <button className="q-filter active">All Books</button>
           <button className="q-filter">Study Material</button>
           <button className="q-filter">Reference</button>
           <button className="q-filter">Exam Prep</button>
         </div>
      </div>

      <section className="student-section">
        <div className="section-title">
          <TrendingUp className="text-primary" />
          <h2>Recommended for Your Grade</h2>
        </div>
        <div className="book-grid">
          {BOOKS_DATA.slice(0, 4).map(book => (
             <div key={book.id} className="book-card card">
               <div className="card-image">
                 <img src={book.image} alt={book.title} />
                 <button className="fav-badge"><Heart size={16} /></button>
               </div>
               <div className="card-info">
                 <span className="category-label">{book.category}</span>
                 <h3>{book.title}</h3>
                 <p>{book.author}</p>
                 <div className="card-footer">
                   <span className={`status ${book.status.toLowerCase()}`}>{book.status}</span>
                   <button className="btn-text">Read Summary</button>
                 </div>
               </div>
             </div>
          ))}
        </div>
      </section>

      <div className="student-bottom-grid">
        <div className="announcements card">
           <div className="section-title">
             <Sparkles className="text-secondary" />
             <h2>Latest Notices</h2>
           </div>
           <ul className="notice-list">
             <li>
               <span className="date">Mar 20</span>
               <p>New arrivals in the Computer Science section.</p>
             </li>
             <li>
               <span className="date">Mar 18</span>
               <p>Library session on Research Methodologies.</p>
             </li>
             <li>
               <span className="date">Mar 15</span>
               <p>Summer reading club registration starts now!</p>
             </li>
           </ul>
        </div>

        <div className="exam-resources card">
           <div className="section-title">
             <GraduationCap className="text-accent" />
             <h2>Exam Resources</h2>
           </div>
           <div className="resource-list">
              <div className="resource-item">
                <div className="r-icon">PDF</div>
                <p>Maths Previous Year Papers</p>
              </div>
              <div className="resource-item">
                <div className="r-icon">ZIP</div>
                <p>Physics Lab Manuals 2024</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Students;
