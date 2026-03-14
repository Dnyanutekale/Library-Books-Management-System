import React from 'react';
import { Sparkles, Gamepad2, Ghost, Rocket, Star, Heart } from 'lucide-react';
import { BOOKS_DATA } from '../data/mockData';
import './Kids.css';

const Kids = () => {
  const kidsBooks = BOOKS_DATA.filter(b => b.category === "Kids Books" || b.category === "Story Books");
  // If no kids books in mock data, use first few
  const displayBooks = kidsBooks.length > 0 ? kidsBooks : BOOKS_DATA.slice(0, 4);

  return (
    <div className="kids-page">
      <div className="kids-hero">
        <div className="hero-content">
          <h1>Magic Story World! <span>✨</span></h1>
          <p>Discover amazing stories, funny characters, and wonderful adventures!</p>
          <div className="hero-btns">
            <button className="btn-kids primary">Start Reading</button>
            <button className="btn-kids secondary">Fun Games</button>
          </div>
        </div>
        <div className="hero-mascot">
          <Rocket size={120} className="mascot-icon" />
        </div>
      </div>

      <div className="kids-categories">
        <div className="k-cat card color-1">
          <Ghost size={40} />
          <h3>Funny Stories</h3>
        </div>
        <div className="k-cat card color-2">
           <Rocket size={40} />
           <h3>Space Tales</h3>
        </div>
        <div className="k-cat card color-3">
           <Gamepad2 size={40} />
           <h3>Adventure</h3>
        </div>
      </div>

      <section className="kids-section">
        <div className="k-section-title">
          <Star fill="#ffcc00" color="#ffcc00" />
          <h2>Super Choice Books</h2>
        </div>
        <div className="kids-book-grid">
           {displayBooks.map(book => (
             <div key={book.id} className="k-book-card">
               <div className="k-card-inner">
                 <img src={book.image} alt={book.title} />
                 <div className="k-card-overlay">
                    <button className="btn-play">Read Now!</button>
                 </div>
               </div>
               <h3>{book.title}</h3>
               <div className="k-rating">
                 <Star size={14} fill="#ffcc00" color="#ffcc00" />
                 <Star size={14} fill="#ffcc00" color="#ffcc00" />
                 <Star size={14} fill="#ffcc00" color="#ffcc00" />
                 <Star size={14} fill="#ffcc00" color="#ffcc00" />
               </div>
             </div>
           ))}
        </div>
      </section>

      <div className="kids-footer card">
         <Sparkles size={32} className="text-secondary" />
         <h2>Ready for a new adventure?</h2>
         <p>Join the Little Readers Club and win cool badges!</p>
         <button className="btn-join">Join Now!</button>
      </div>
    </div>
  );
};

export default Kids;
