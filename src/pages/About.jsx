import React from 'react';
import { Library, Target, ShieldCheck, Heart, Globe, Users } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Pioneering Knowledge for Everyone</h1>
          <p>LibrePro is more than just a library; it's a digital gateway to infinite possibilities.</p>
        </div>
      </div>

      <div className="mission-grid">
        <div className="mission-item card">
           <Target className="text-primary" size={32} />
           <h3>Our Mission</h3>
           <p>To provide accessible, high-quality resources to students, teachers, and readers globally, fostering a culture of continuous learning.</p>
        </div>
        <div className="mission-item card">
           <ShieldCheck className="text-accent" size={32} />
           <h3>Our Vision</h3>
           <p>Creating a world where information is free, verified, and organized for the benefit of all knowledge seekers.</p>
        </div>
      </div>

      <section className="features-section">
        <div className="section-header">
           <h2>Why Choose LibrePro?</h2>
           <p>Experience a modern library system designed for the digital age.</p>
        </div>
        <div className="features-grid">
           <div className="feature-card">
              <Globe size={40} className="text-secondary" />
              <h4>Global Collection</h4>
              <p>Access thousands of books across different languages and subjects.</p>
           </div>
           <div className="feature-card">
              <Users size={40} className="text-primary" />
              <h4>Community Driven</h4>
              <p>Teachers and students collaborating to share the best resources.</p>
           </div>
           <div className="feature-card">
              <Heart size={40} className="text-danger" />
              <h4>Modern Interface</h4>
              <p>A clean, responsive, and user-friendly experience on all devices.</p>
           </div>
        </div>
      </section>

      <div className="contact-footer card">
        <div className="footer-content">
          <Library size={48} className="text-primary" />
          <h2>LibrePro Systems</h2>
          <p>123 Knowledge Park, Silicon Valley, CA</p>
          <p>Email: contact@librepro.com | Tel: +1 (555) 123-4567</p>
        </div>
      </div>
    </div>
  );
};

export default About;
