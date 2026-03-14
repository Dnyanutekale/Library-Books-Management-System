import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  UserSquare, 
  Bookmark, 
  HelpCircle, 
  Info, 
  MessageSquare,
  Library,
  ChevronRight
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
    { icon: <BookOpen size={20} />, label: 'Books Cabinet', path: '/books' },
    { icon: <Library size={20} />, label: 'Categories', path: '/categories' },
    { icon: <Bookmark size={20} />, label: 'Favorites', path: '/favorites' },
    { icon: <Users size={20} />, label: 'Student Section', path: '/students' },
    { icon: <UserSquare size={20} />, label: 'Teacher Section', path: '/teachers' },
    { icon: <MessageSquare size={20} />, label: 'Feedback', path: '/feedback' },
    { icon: <Info size={20} />, label: 'About Us', path: '/about' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo-container">
          <Library size={32} className="logo-icon" />
          <span className="logo-text">Libre<span>Pro</span></span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink 
            key={item.label} 
            to={item.path} 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            <ChevronRight size={14} className="nav-arrow" />
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="help-card">
          <HelpCircle size={24} />
          <p>Need assistance?</p>
          <button className="btn-help">Contact Admin</button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
