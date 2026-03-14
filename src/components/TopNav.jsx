import React from 'react';
import { Search, Bell, Sun, Moon, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './TopNav.css';

const TopNav = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="top-nav">
      <div className="search-bar">
        <Search size={18} className="search-icon" />
        <input type="text" placeholder="Search for books, authors, or categories..." />
      </div>

      <div className="nav-actions">
        <button className="icon-btn" title="Toggle Theme" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <button className="icon-btn" title="Notifications">
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>

        <div className="profile-btn">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="profile-info">
            <span className="profile-name">Admin User</span>
            <span className="profile-role">Librarian</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNav;
