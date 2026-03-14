import React from 'react';
import { 
  Monitor, Beaker, Atom, Calculator, Brain, Globe, 
  Map, FlaskConical, Baby, BookText, GraduationCap, 
  Sparkles, History, Heart, TrendingUp
} from 'lucide-react';
import { CATEGORIES } from '../data/mockData';
import './Categories.css';

const categoryIcons = {
  "New Books": <Sparkles size={32} />,
  "Old Books": <History size={32} />,
  "Popular Books": <TrendingUp size={32} />,
  "Favorite Books": <Heart size={32} />,
  "Computer Science Books": <Monitor size={32} />,
  "Chemistry Books": <FlaskConical size={32} />,
  "Physics Books": <Atom size={32} />,
  "Mathematics Books": <Calculator size={32} />,
  "Psychology Books": <Brain size={32} />,
  "General Knowledge Books": <Globe size={32} />,
  "Marathi Books": <Map size={32} />,
  "Science Books": <Beaker size={32} />,
  "Kids Books": <Baby size={32} />,
  "Story Books": <BookText size={32} />,
  "Study / Educational Books": <GraduationCap size={32} />
};

const Categories = () => {
  return (
    <div className="categories-container">
      <div className="categories-header">
        <h1>Book Categories</h1>
        <p>Explore our diverse collection of books by subject</p>
      </div>

      <div className="categories-grid">
        {CATEGORIES.map((category, index) => (
          <div key={index} className="category-card card">
            <div className="category-icon-wrapper">
              {categoryIcons[category] || <BookText size={32} />}
            </div>
            <div className="category-details">
              <h3>{category}</h3>
              <p>Explore titles in {category.replace(' Books', '')}</p>
              <button className="explore-btn">
                Browse Books
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
