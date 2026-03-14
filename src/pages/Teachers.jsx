import React from 'react';
import { 
  Users, Award, BookOpen, PlusCircle, Share2, 
  Eye, FileText, CheckCircle, Lightbulb
} from 'lucide-react';
import { BOOKS_DATA } from '../data/mockData';
import './Teachers.css';

const Teachers = () => {
  return (
    <div className="teachers-page">
      <div className="teachers-header card">
        <div className="header-info">
          <h1>Educator's Dashboard</h1>
          <p>Guide your students with the best curated resources and recommendations.</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <PlusCircle size={18} /> Recommend a Book
          </button>
        </div>
      </div>

      <div className="teachers-stats">
        <div className="stat-box card">
          <Award className="text-secondary" />
          <div className="s-info">
            <h3>Top Recommender</h3>
            <p>You've suggested 15 books this month</p>
          </div>
        </div>
        <div className="stat-box card">
          <Users className="text-primary" />
          <div className="s-info">
            <h3>Student Impact</h3>
            <p>450 students followed your suggestions</p>
          </div>
        </div>
      </div>

      <div className="content-split">
        <div className="recommendations-section">
           <div className="section-head">
             <h2>Your Recent Recommendations</h2>
             <button className="btn-text">Manage All</button>
           </div>
           <div className="recommendation-list">
              {BOOKS_DATA.slice(0, 3).map(book => (
                <div key={book.id} className="rec-item card">
                  <img src={book.image} alt={book.title} />
                  <div className="rec-info">
                    <h4>{book.title}</h4>
                    <p>Recommended to: <strong>Grade 10 - Science</strong></p>
                    <div className="rec-meta">
                      <span><Eye size={14} /> 120 Views</span>
                      <span><Share2 size={14} /> 45 Shares</span>
                    </div>
                  </div>
                  <div className="rec-status">
                    <span className="active-pill">Active</span>
                  </div>
                </div>
              ))}
           </div>
        </div>

        <div className="right-panel">
          <div className="educational-resources card">
            <h2>Reference Material</h2>
            <div className="resource-stack">
               <div className="r-card">
                 <FileText className="text-danger" />
                 <div>
                   <h4>Curriculum 2024</h4>
                   <p>Comprehensive guide for all subjects</p>
                 </div>
               </div>
               <div className="r-card">
                 <Lightbulb className="text-secondary" />
                 <div>
                   <h4>Teaching Tips</h4>
                   <p>How to engage students with digital libraries</p>
                 </div>
               </div>
            </div>
          </div>

          <div className="pending-requests card">
            <h2>Book Requests</h2>
            <div className="request-pills">
               <div className="req-pill">
                 <p>History of Marathas (5 Students)</p>
                 <CheckCircle size={16} className="text-accent" />
               </div>
               <div className="req-pill">
                 <p>Advanced Java (12 Students)</p>
                 <CheckCircle size={16} className="text-accent" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teachers;
