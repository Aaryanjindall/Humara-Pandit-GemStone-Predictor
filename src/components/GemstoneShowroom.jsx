import React, { useState } from 'react';
import { gemstonesData } from '../data/gemstones';

export default function GemstoneShowroom({ onSelectGemstone, onBookPandit }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRashi, setFilterRashi] = useState('');
  const [selectedGemDetail, setSelectedGemDetail] = useState(null);

  // Get list of all rashis for the dropdown filter
  const allRashis = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
  ];

  const filteredGems = gemstonesData.filter(gem => {
    const matchesSearch = gem.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          gem.sanskritName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          gem.planet.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRashi = filterRashi === '' || gem.rashi.some(r => r.startsWith(filterRashi));
    
    return matchesSearch && matchesRashi;
  });

  return (
    <div className="showroom-section">
      <div className="section-header text-center">
        <h2 className="section-title gold-text font-serif">The Navaratna Gallery</h2>
        <p className="section-subtitle">Browse the nine primary cosmic gemstones of Vedic Astrology</p>
      </div>

      {/* Filter Controls */}
      <div className="filter-bar glass">
        <div className="search-box">
          <svg className="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input 
            type="text" 
            placeholder="Search by gem name, planet..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="select-box">
          <label htmlFor="rashi-filter">Filter by Rashi:</label>
          <select 
            id="rashi-filter"
            value={filterRashi}
            onChange={(e) => setFilterRashi(e.target.value)}
          >
            <option value="">All Signs</option>
            {allRashis.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Gemstones */}
      <div className="gem-grid">
        {filteredGems.map(gem => (
          <div 
            key={gem.id} 
            className="gem-card glass"
            style={{ '--gem-glow': gem.glowColor }}
            onClick={() => setSelectedGemDetail(gem)}
          >
            <div className="gem-visual-wrapper" style={{ background: gem.bgGradient }}>
              {/* Custom SVG Gemstone Representation */}
              <svg viewBox="0 0 100 100" className="gem-svg">
                {gem.id === 'ruby' && (
                  <polygon points="50,15 80,40 50,85 20,40" fill="#E53E3E" stroke="#FF8A8A" strokeWidth="1.5" />
                )}
                {gem.id === 'pearl' && (
                  <circle cx="50" cy="50" r="30" fill="url(#pearl-grad)" stroke="#FFFFFF" strokeWidth="1" />
                )}
                {gem.id === 'red_coral' && (
                  <path d="M50,15 C65,15 75,30 75,50 C75,70 65,85 50,85 C35,85 25,70 25,50 C25,30 35,15 50,15 Z" fill="#E05624" stroke="#FFA382" strokeWidth="1.5" />
                )}
                {gem.id === 'emerald' && (
                  <polygon points="50,15 80,30 80,70 50,85 20,70 20,30" fill="#38A169" stroke="#9AE6B4" strokeWidth="1.5" />
                )}
                {gem.id === 'yellow_sapphire' && (
                  <polygon points="50,15 85,50 50,85 15,50" fill="#ECC94B" stroke="#FFF3C4" strokeWidth="1.5" />
                )}
                {gem.id === 'diamond' && (
                  <polygon points="50,10 85,35 85,65 50,90 15,65 15,35" fill="rgba(255,255,255,0.85)" stroke="#FFFFFF" strokeWidth="1.5" />
                )}
                {gem.id === 'blue_sapphire' && (
                  <polygon points="50,15 80,35 80,65 50,85 20,65 20,35" fill="#3182CE" stroke="#90CDF4" strokeWidth="1.5" />
                )}
                {gem.id === 'hessonite' && (
                  <polygon points="30,20 70,20 85,50 70,80 30,80 15,50" fill="#BD681E" stroke="#FFC08A" strokeWidth="1.5" />
                )}
                {gem.id === 'cats_eye' && (
                  <g>
                    <ellipse cx="50" cy="50" rx="35" ry="25" fill="#718096" stroke="#E2E8F0" strokeWidth="1.5" />
                    <line x1="50" y1="25" x2="50" y2="75" stroke="#FFF" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
                  </g>
                )}
                
                {/* Fallback definitions inside the local SVGs */}
                <defs>
                  <radialGradient id="pearl-grad" cx="40%" cy="40%" r="60%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="70%" stopColor="#EDF2F7" />
                    <stop offset="100%" stopColor="#CBD5E0" />
                  </radialGradient>
                </defs>
              </svg>
              <div className="gem-glow-effect"></div>
            </div>

            <div className="gem-info text-center">
              <h4 className="gem-name font-serif">{gem.name}</h4>
              <span className="gem-sanskrit">{gem.sanskritName}</span>
              <div className="gem-meta">
                <span className="badge-planet">{gem.planet}</span>
              </div>
              <p className="gem-short-desc">{gem.benefits[0]}</p>
              <span className="click-hint">Click to explore details &rarr;</span>
            </div>
          </div>
        ))}
      </div>

      {filteredGems.length === 0 && (
        <div className="no-results text-center glass">
          <p>No cosmic gemstones match your current filters. Try searching for something else!</p>
        </div>
      )}

      {/* Gemstone Detail Modal */}
      {selectedGemDetail && (
        <div className="modal-overlay" onClick={() => setSelectedGemDetail(null)}>
          <div className="modal-content glass detail-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedGemDetail(null)}>&times;</button>
            
            <div className="detail-layout">
              {/* Left Side: Visual & Basic Astro Specs */}
              <div className="detail-visual-panel" style={{ background: selectedGemDetail.bgGradient }}>
                <svg viewBox="0 0 100 100" className="detail-gem-svg">
                  {selectedGemDetail.id === 'ruby' && <polygon points="50,15 80,40 50,85 20,40" fill="#E53E3E" stroke="#FF8A8A" strokeWidth="1" />}
                  {selectedGemDetail.id === 'pearl' && <circle cx="50" cy="50" r="30" fill="url(#pearl-grad-detail)" stroke="#FFFFFF" strokeWidth="0.5" />}
                  {selectedGemDetail.id === 'red_coral' && <path d="M50,15 C65,15 75,30 75,50 C75,70 65,85 50,85 C35,85 25,70 25,50 C25,30 35,15 50,15 Z" fill="#E05624" stroke="#FFA382" strokeWidth="1" />}
                  {selectedGemDetail.id === 'emerald' && <polygon points="50,15 80,30 80,70 50,85 20,70 20,30" fill="#38A169" stroke="#9AE6B4" strokeWidth="1" />}
                  {selectedGemDetail.id === 'yellow_sapphire' && <polygon points="50,15 85,50 50,85 15,50" fill="#ECC94B" stroke="#FFF3C4" strokeWidth="1" />}
                  {selectedGemDetail.id === 'diamond' && <polygon points="50,10 85,35 85,65 50,90 15,65 15,35" fill="rgba(255,255,255,0.85)" stroke="#FFFFFF" strokeWidth="1" />}
                  {selectedGemDetail.id === 'blue_sapphire' && <polygon points="50,15 80,35 80,65 50,85 20,65 20,35" fill="#3182CE" stroke="#90CDF4" strokeWidth="1" />}
                  {selectedGemDetail.id === 'hessonite' && <polygon points="30,20 70,20 85,50 70,80 30,80 15,50" fill="#BD681E" stroke="#FFC08A" strokeWidth="1" />}
                  {selectedGemDetail.id === 'cats_eye' && (
                    <g>
                      <ellipse cx="50" cy="50" rx="35" ry="25" fill="#718096" stroke="#E2E8F0" strokeWidth="1" />
                      <line x1="50" y1="25" x2="50" y2="75" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                    </g>
                  )}
                  <defs>
                    <radialGradient id="pearl-grad-detail" cx="40%" cy="40%" r="60%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="70%" stopColor="#EDF2F7" />
                      <stop offset="100%" stopColor="#CBD5E0" />
                    </radialGradient>
                  </defs>
                </svg>
                <h3 className="detail-gem-title font-serif">{selectedGemDetail.name}</h3>
                <p className="detail-sanskrit">{selectedGemDetail.sanskritName}</p>
                <div className="spec-table">
                  <div className="spec-row"><span>Planet</span><strong>{selectedGemDetail.planet}</strong></div>
                  <div className="spec-row"><span>Rashi</span><strong>{selectedGemDetail.rashi.join(", ")}</strong></div>
                  <div className="spec-row"><span>Metal</span><strong>{selectedGemDetail.metal}</strong></div>
                  <div className="spec-row"><span>Weight</span><strong>{selectedGemDetail.recommendedCarat}</strong></div>
                </div>
              </div>

              {/* Right Side: Astro Details, Warnings, Rituals */}
              <div className="detail-info-panel">
                <h4 className="gold-text font-serif">Astrological Benefits</h4>
                <ul className="benefits-list">
                  {selectedGemDetail.benefits.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>

                <h4 className="gold-text font-serif mt-4">Wearing Instructions</h4>
                <div className="instructions-grid">
                  <div><span>Day:</span> <strong>{selectedGemDetail.day}</strong></div>
                  <div><span>Finger:</span> <strong>{selectedGemDetail.finger}</strong></div>
                  <div><span>Time:</span> <strong>{selectedGemDetail.time}</strong></div>
                  <div className="full-width">
                    <span>Mantra:</span> 
                    <blockquote className="mantra-block">"{selectedGemDetail.mantra}"</blockquote>
                  </div>
                </div>

                <div className="precaution-block warning-outline">
                  <strong className="warning-text">Precautions & Compatibility:</strong>
                  <p>{selectedGemDetail.precautions}</p>
                </div>

                <div className="action-buttons-row">
                  <button 
                    className="btn btn-primary btn-full-width" 
                    onClick={() => {
                      onBookPandit(selectedGemDetail.name);
                      setSelectedGemDetail(null);
                    }}
                  >
                    ⚡ Consecrate Ring (Book Pandit Consultation)
                  </button>
                  <button 
                    className="btn btn-outline"
                    onClick={() => {
                      onSelectGemstone(selectedGemDetail.id);
                      setSelectedGemDetail(null);
                    }}
                  >
                    Check Compatibility
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
