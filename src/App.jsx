import React, { useState } from 'react';
import Dashboard from './components/Dashboard';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing', 'dashboard'

  return (
    <div className="app-root celestial-theme">
      {/* Stars Background Overlay */}
      <div className="cosmic-bg">
        <div className="stars"></div>
        <div className="twinkling"></div>
        <div className="nebula"></div>
      </div>

      {view === 'landing' ? (
        /* Landing Page */
        <div className="landing-page animate-fade-in">
          {/* Main Hero Container */}
          <div className="hero-container">
            <nav className="landing-nav glass">
              <div className="nav-logo">
                <span className="logo-symbol">🌌</span>
                <span className="logo-text font-serif">VedaGem</span>
                <span className="brand-tag font-serif">by Humara Pandit</span>
              </div>
            </nav>

            <header className="hero-header text-center">
              <div className="badge-wrapper">
                <span className="hero-badge">✨ VEDIC ASTROLOGICAL ALIGNMENT</span>
              </div>
              <h1 className="hero-title font-serif">
                Discover the Gemstone That <br />
                <span className="gold-text-animate">Guides Your Destiny</span>
              </h1>
              <p className="hero-subtitle">
                Align your auric energy with the cosmos. VedaGem calculates your exact Vedic birth chart (Kundli) and recommends the life, luck, and intellect gems (Navaratna) tailored to unlock your full potential.
              </p>
              
              <div className="hero-actions-row">
                <button className="btn btn-primary btn-lg btn-pulse" onClick={() => setView('dashboard')}>
                  🔮 Calculate My Gemstone Recommendation
                </button>
                <a href="#features" className="btn btn-outline btn-lg">
                  Learn How It Works
                </a>
              </div>
            </header>

            {/* Glowing Gemstones Showcase Carousel/Animation */}
            <div className="floating-gemstones-display">
              <div className="cosmic-circle">
                <div className="orbiting-gem gem-ruby" style={{ '--angle': '0deg' }}>
                  <div className="gem-dot" style={{ background: '#E53E3E', boxShadow: '0 0 25px #FF4B4B' }}></div>
                  <span className="gem-lbl font-serif">Ruby</span>
                </div>
                <div className="orbiting-gem gem-emerald" style={{ '--angle': '40deg' }}>
                  <div className="gem-dot" style={{ background: '#48BB78', boxShadow: '0 0 25px #9AE6B4' }}></div>
                  <span className="gem-lbl font-serif">Emerald</span>
                </div>
                <div className="orbiting-gem gem-sapphire" style={{ '--angle': '80deg' }}>
                  <div className="gem-dot" style={{ background: '#3182CE', boxShadow: '0 0 25px #90CDF4' }}></div>
                  <span className="gem-lbl font-serif">Blue Sapphire</span>
                </div>
                <div className="orbiting-gem gem-yellow" style={{ '--angle': '120deg' }}>
                  <div className="gem-dot" style={{ background: '#ECC94B', boxShadow: '0 0 25px #FFF3C4' }}></div>
                  <span className="gem-lbl font-serif">Pukhraj</span>
                </div>
                <div className="orbiting-gem gem-pearl" style={{ '--angle': '160deg' }}>
                  <div className="gem-dot" style={{ background: '#EDF2F7', boxShadow: '0 0 25px #FFFFFF' }}></div>
                  <span className="gem-lbl font-serif">Pearl</span>
                </div>
                <div className="orbiting-gem gem-coral" style={{ '--angle': '200deg' }}>
                  <div className="gem-dot" style={{ background: '#E05624', boxShadow: '0 0 25px #FF6B4A' }}></div>
                  <span className="gem-lbl font-serif">Coral</span>
                </div>
                <div className="center-sun">
                  <span className="sun-icon">☀️</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <section id="features" className="features-section">
            <div className="section-header text-center">
              <h2 className="section-title gold-text font-serif">Scientific & Vedic Precision</h2>
              <p className="section-subtitle">Why astrological gemstones require careful mathematical and planetary evaluation</p>
            </div>

            <div className="features-grid">
              <div className="feature-card glass">
                <span className="feature-icon">📊</span>
                <h3 className="font-serif">North Indian Kundli Generator</h3>
                <p>Calculates the Ascendant (Lagna) and planetary placements in 12 houses to map out dominant and weak planets in your horoscope.</p>
              </div>

              <div className="feature-card glass">
                <span className="feature-icon">⚖️</span>
                <h3 className="font-serif">Planetary Compatibility</h3>
                <p>Ensures that gemstones of opposing planetary lords (e.g. Venus and Sun) are not worn together, preventing energetic disharmony.</p>
              </div>

              <div className="feature-card glass">
                <span className="feature-icon">📿</span>
                <h3 className="font-serif">Energization Protocols</h3>
                <p>Step-by-step interactive guidance detailing the purifying Gangajal wash, Beeja Mantra chant timer, and specific finger/metal requirements.</p>
              </div>

              <div className="feature-card glass">
                <span className="feature-icon">🕉️</span>
                <h3 className="font-serif">Humara Pandit Integration</h3>
                <p>Instantly book a certified Pandit to perform gemstone consecration (Prana Pratishtha) pujas over video calls or consult in-depth.</p>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="landing-footer text-center glass">
            <p>&copy; 2026 VedaGem by Humara Pandit. Developed for Chitkara University Career Advancement Services.</p>
            <p className="footer-links">
              <span>Candidate: Aaryan Jindal</span> | 
              <span> Submission Date: June 13, 2026</span>
            </p>
          </footer>
        </div>
      ) : (
        /* Dashboard View */
        <Dashboard onBackToLanding={() => setView('landing')} />
      )}
    </div>
  );
}
