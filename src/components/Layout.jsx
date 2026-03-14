import React from 'react';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <TopNav />
        <div className="content-area">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
