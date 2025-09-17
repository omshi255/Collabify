import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Lottie from "lottie-react";
import { Zap, LogIn, CheckCircle, Users, Lightbulb, Settings, Github, Slack, FileText } from "lucide-react";

import aiAnimation from "./assets/Business team.json";   // ✅ rename files (no spaces)
import teamworkAnimation from "./assets/Teamwork Gears (1).json";

import "./Homepage.css";

export default function HomePage() {
  const [showPopup, setShowPopup] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGoNow = () => {
    if (user) {
      window.location.href = "http://localhost:5173/";
    } else {
      navigate("/login");
    }
    setShowPopup(false);
  };

  return (
    <div className="homepage">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo"><Zap size={28} color="#4f46e5" /> CollabFlow</div>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how">How It Works</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#integrations">Integrations</a>
          {user ? (
            <span className="welcome">Hello, {user.name}</span>
          ) : (
            <Link to="/login" className="btn-login"><LogIn size={18}/> Login</Link>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Collaborate Smarter, <span className="highlight">Build Faster</span>
          </h1>
          <p>
            A modern workspace where teams brainstorm, plan, and create together. 
            From interactive whiteboards to <b>AI-driven idea generation</b> – everything in one place.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn-primary"><Zap size={18}/> Get Started</Link>
            <Link to="/login" className="btn-outline">Learn More</Link>
          </div>
        </div>
        <div className="hero-animation">
          <Lottie animationData={teamworkAnimation} loop autoplay />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features">
        <h2>Powerful Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <Users size={32} color="#4f46e5"/>
            <h4>Team Whiteboard</h4>
            <p>Sketch, plan, and brainstorm ideas visually with your team in real-time.</p>
          </div>
          <div className="feature-card">
            <CheckCircle size={32} color="#4f46e5"/>
            <h4>Task & To-Do</h4>
            <p>Organize projects with tasks, deadlines, and progress tracking.</p>
          </div>
          <div className="feature-card">
            <Lightbulb size={32} color="#4f46e5"/>
            <h4>AI Idea Generator</h4>
            <p>Boost creativity with AI-powered suggestions and smart planning tools.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <span className="step-number">1</span>
            <h4>Sign Up</h4>
            <p>Create your free account in minutes.</p>
          </div>
          <div className="step">
            <span className="step-number">2</span>
            <h4>Create Projects</h4>
            <p>Invite your team, assign tasks, and brainstorm ideas.</p>
          </div>
          <div className="step">
            <span className="step-number">3</span>
            <h4>Collaborate Smarter</h4>
            <p>Use AI tools, whiteboards, and task tracking seamlessly.</p>
          </div>
        </div>
      </section>

      {/* AI Highlight */}
      <section className="ai-highlight">
        <div className="ai-text">
          <h2>Unleash Creativity with AI</h2>
          <p>
            Don’t let brainstorming block your team. Our <b>AI Idea Generator</b> 
            helps you discover innovative solutions, faster.
          </p>
          <button className="btn-primary" onClick={() => setShowPopup(true)}>
            <Lightbulb size={18}/> Try AI Generator
          </button>
        </div>
        <div className="ai-animation">
          <Lottie animationData={aiAnimation} loop autoplay />
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials">
        <h2>Loved by Teams Worldwide</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>“CollabFlow transformed the way we collaborate. The AI Idea Generator is a game-changer!”</p>
            <span>- Sarah K, Product Manager</span>
          </div>
          <div className="testimonial-card">
            <p>“Our projects are now organized and efficient. The team loves the whiteboard feature.”</p>
            <span>- Rajiv S, Tech Lead</span>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="integrations">
  <h2>Works With Your Favorite Tools</h2>
  <p className="integration-subtitle">Seamlessly connect with tools your team already loves</p>
  
  <div className="integration-logos">
    <Slack size={36} color="#611f69"/>
    <Github size={36} color="#000"/>
    <FileText size={36} color="#0b74de"/>
    <img src="https://cdn-icons-png.flaticon.com/512/5968/5968705.png" alt="Figma" />
    <img src="https://cdn-icons-png.flaticon.com/512/906/906324.png" alt="Notion" />
    <img src="https://cdn-icons-png.flaticon.com/512/906/906343.png" alt="Trello" />
    <img src="https://cdn-icons-png.flaticon.com/512/281/281769.png" alt="Google Drive" />
    <img src="https://cdn-icons-png.flaticon.com/512/906/906361.png" alt="Zoom" />
    <img src="https://cdn-icons-png.flaticon.com/512/906/906334.png" alt="Jira" />
  </div>
</section>


      {/* CTA */}
      <section className="cta">
        <h2>Ready to collaborate smarter?</h2>
        <p>Join thousands of teams building together with CollabFlow.</p>
        <Link to="/register" className="btn-light"><Zap size={18}/> Get Started Free</Link>
      </section>

    

      {/* Floating AI Button */}
      <div
        className="ai-popup-btn animated"
        onClick={() => setShowPopup(true)}
        title="Try AI Idea Generator"
      >
        <Lightbulb size={28}/>
      </div>

      {/* Popup Notification */}
      {showPopup && (
        <div className="popup-notification">
          <p>Try our AI Idea Generator for smarter brainstorming!</p>
          <div className="popup-actions">
            <button onClick={handleGoNow} className="btn-primary">Go Now</button>
            <button onClick={() => setShowPopup(false)} className="btn-secondary">Later</button>
          </div>
        </div>
      )}
    </div>
  );
}
