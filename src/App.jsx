import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BookManagement from './pages/BookManagement';
import Categories from './pages/Categories';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Kids from './pages/Kids';
import Feedback from './pages/Feedback';
import About from './pages/About';

// Simple Favorites component since it's just a specialized list
import { BOOKS_DATA } from './data/mockData';
const Favorites = () => {
  const favBooks = BOOKS_DATA.filter(b => b.type === "Favorite Books");
  return (
    <div className="favorites-page">
      <div className="management-header" style={{marginBottom: '2rem'}}>
        <div className="title-area">
          <h1>My Favorites</h1>
          <p>Your personal collection of must-reads.</p>
        </div>
      </div>
      <div className="book-grid">
         {favBooks.map(book => (
           <div key={book.id} className="book-card card">
             <div className="card-image" style={{height: '300px', overflow: 'hidden', borderRadius: '12px', marginBottom: '1rem'}}>
               <img src={book.image} alt={book.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
             </div>
             <div className="card-info">
               <span className="category-label" style={{fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)'}}>{book.category}</span>
               <h3 style={{margin: '0.5rem 0'}}>{book.title}</h3>
               <p style={{color: 'var(--text-secondary)', fontSize: '0.875rem'}}>{book.author}</p>
             </div>
           </div>
         ))}
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/books" element={<BookManagement />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/students" element={<Students />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
