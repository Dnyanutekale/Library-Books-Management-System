import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { Book, Users, UserCheck, TrendingUp, Clock, Star } from 'lucide-react';
import { BOOKS_DATA, STATS } from '../data/mockData';
import './Dashboard.css';

const Dashboard = () => {
  const categoryData = [
    { name: 'Computer Science', value: 400 },
    { name: 'Physics', value: 300 },
    { name: 'Mathematics', value: 300 },
    { name: 'Psychology', value: 200 },
    { name: 'Kids', value: 278 },
    { name: 'General', value: 189 },
  ];

  const trendData = [
    { name: 'Jan', books: 400 },
    { name: 'Feb', books: 300 },
    { name: 'Mar', books: 600 },
    { name: 'Apr', books: 800 },
    { name: 'May', books: 500 },
    { name: 'Jun', books: 900 },
  ];

  const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="dashboard-container">
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>Library Overview</h1>
          <p>Welcome back, Admin. Here's what's happening today.</p>
        </div>
        <div className="current-date">
          <Clock size={18} />
          <span>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
      </div>

      <div className="stats-grid">
        {STATS.map((stat, index) => (
          <div key={index} className="stat-card card">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
              {index === 0 && <Book size={24} />}
              {index === 1 && <UserCheck size={24} />}
              {index === 2 && <Users size={24} />}
              {index === 3 && <Star size={24} />}
            </div>
            <div className="stat-info">
              <h3>{stat.label}</h3>
              <p className="stat-value">{stat.value.toLocaleString()}</p>
              <span className="stat-trend">
                <TrendingUp size={14} /> +12% this month
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card card">
          <h3>Reading Trends</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorBooks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--primary)' }}
                />
                <Area type="monotone" dataKey="books" stroke="var(--primary)" fillOpacity={1} fill="url(#colorBooks)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card card">
          <h3>Book Categories</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="recent-sections">
        <div className="recent-books card">
          <div className="section-header">
            <h3>Recently Added Books</h3>
            <button className="text-btn">View All</button>
          </div>
          <div className="books-list">
            {BOOKS_DATA.slice(0, 4).map((book) => (
              <div key={book.id} className="book-item">
                <img src={book.image} alt={book.title} />
                <div className="book-details">
                  <h4>{book.title}</h4>
                  <p>{book.author}</p>
                </div>
                <span className={`status-badge ${book.status.toLowerCase()}`}>{book.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="popular-books card">
           <div className="section-header">
            <h3>Popular Reads</h3>
            <button className="text-btn">Explore</button>
          </div>
          <div className="books-grid-mini">
             {BOOKS_DATA.slice(0, 3).map((book) => (
              <div key={book.id} className="book-card-mini">
                <img src={book.image} alt={book.title} />
                <div className="mini-info">
                   <h4>{book.title}</h4>
                   <div className="rating">
                     <Star size={12} fill="var(--secondary)" color="var(--secondary)" />
                     <span>{book.rating}</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
