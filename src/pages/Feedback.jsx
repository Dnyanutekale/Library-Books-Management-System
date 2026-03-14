import React, { useState } from 'react';
import { MessageSquare, Star, Send, CheckCircle } from 'lucide-react';
import './Feedback.css';

const Feedback = () => {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="feedback-success card">
        <CheckCircle size={64} className="text-accent" />
        <h2>Thank You for Your Feedback!</h2>
        <p>Your suggestions help us make the library better for everyone.</p>
        <button className="btn-primary" onClick={() => setSubmitted(false)}>
          Submit Another Feedback
        </button>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <div className="feedback-header">
        <h1>Share Your Experience</h1>
        <p>We value your thoughts on our book collection and services.</p>
      </div>

      <div className="feedback-form-wrapper card">
        <form onSubmit={handleSubmit} className="feedback-form">
          <div className="form-group">
            <label>How would you rate our library system?</label>
            <div className="rating-selector">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`star-btn ${rating >= num ? 'active' : ''}`}
                  onClick={() => setRating(num)}
                >
                  <Star fill={rating >= num ? "var(--secondary)" : "none"} />
                </button>
              ))}
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" placeholder="Enter your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="Enter your email" required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="category">Feedback Category</label>
            <select id="category">
              <option>Book Quality</option>
              <option>Library Environment</option>
              <option>Staff Assistance</option>
              <option>App Performance</option>
              <option>Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea id="message" rows="5" placeholder="Tell us more about your experience..." required></textarea>
          </div>

          <button type="submit" className="btn-primary submit-btn">
            <Send size={18} /> Send Feedback
          </button>
        </form>
      </div>
    </div>
  );
};

export default Feedback;
