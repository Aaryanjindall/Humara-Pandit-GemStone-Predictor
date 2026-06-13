import React, { useState, useEffect } from 'react';
import { gemstonesData } from '../data/gemstones';
import { checkPlanetaryCompatibility } from '../utils/astroEngine';

export default function CompatibilityChecker({ initialGemId }) {
  const [gem1, setGem1] = useState('ruby');
  const [gem2, setGem2] = useState('blue_sapphire');
  const [result, setResult] = useState(null);

  // Sync with prop from other sections (e.g. clicking "Check Compatibility" from Showroom)
  useEffect(() => {
    if (initialGemId) {
      setGem1(initialGemId);
    }
  }, [initialGemId]);

  useEffect(() => {
    const res = checkPlanetaryCompatibility(gem1, gem2);
    setResult(res);
  }, [gem1, gem2]);

  const gem1Data = gemstonesData.find(g => g.id === gem1);
  const gem2Data = gemstonesData.find(g => g.id === gem2);

  return (
    <div className="compatibility-section card glass">
      <div className="card-header text-center">
        <h3 className="gold-text font-serif">Planetary Compatibility Checker</h3>
        <p className="subtitle">Evaluate if two gemstones can be worn together without conflicting planetary energies</p>
      </div>

      <div className="compatibility-workspace">
        <div className="selection-row">
          {/* Gemstone 1 Selection */}
          <div className="gem-select-card glass">
            <label htmlFor="gem1-select">Primary Gemstone</label>
            <select 
              id="gem1-select"
              value={gem1} 
              onChange={e => setGem1(e.target.value)}
              className="gem-select"
            >
              {gemstonesData.map(g => (
                <option key={g.id} value={g.id}>{g.name} ({g.sanskritName})</option>
              ))}
            </select>
            {gem1Data && (
              <div className="gem-micro-detail text-center">
                <div className="gem-dot" style={{ background: gem1Data.colorHex, boxShadow: `0 0 15px ${gem1Data.colorHex}` }}></div>
                <h4>{gem1Data.name}</h4>
                <p className="subtext">Planet: {gem1Data.planet}</p>
              </div>
            )}
          </div>

          <div className="vs-divider font-serif">VS</div>

          {/* Gemstone 2 Selection */}
          <div className="gem-select-card glass">
            <label htmlFor="gem2-select">Secondary Gemstone</label>
            <select 
              id="gem2-select"
              value={gem2} 
              onChange={e => setGem2(e.target.value)}
              className="gem-select"
            >
              {gemstonesData.map(g => (
                <option key={g.id} value={g.id}>{g.name} ({g.sanskritName})</option>
              ))}
            </select>
            {gem2Data && (
              <div className="gem-micro-detail text-center">
                <div className="gem-dot" style={{ background: gem2Data.colorHex, boxShadow: `0 0 15px ${gem2Data.colorHex}` }}></div>
                <h4>{gem2Data.name}</h4>
                <p className="subtext">Planet: {gem2Data.planet}</p>
              </div>
            )}
          </div>
        </div>

        {/* Compatibility Result Display */}
        {result && (
          <div className={`compatibility-result-box ${result.status}-bg border-${result.status}`}>
            <div className="result-header">
              <span className={`status-badge status-${result.status}`}>
                {result.relationship}
              </span>
            </div>
            <p className="result-desc font-serif">{result.desc}</p>
            
            {/* Visual planetary mapping */}
            <div className="planetary-relationship-line">
              <span className="planet-label">{gem1Data?.planet.split(" ")[0]}</span>
              <div className={`relation-connector ${result.status}-line`}>
                <span className="relation-status-label">{result.relationship.split(" ")[0]}</span>
              </div>
              <span className="planet-label">{gem2Data?.planet.split(" ")[0]}</span>
            </div>
          </div>
        )}
      </div>

      <div className="compatibility-tips">
        <h4 className="gold-text font-serif">Important Vedic Rules</h4>
        <ul>
          <li><strong>Sun vs. Saturn:</strong> Ruby and Blue Sapphire should NEVER be worn together. Sun and Saturn are astrological father and son, but sworn enemies.</li>
          <li><strong>Mars vs. Mercury:</strong> Red Coral and Emerald cancel each other's effects out, creating inner blockages.</li>
          <li><strong>Rahu/Ketu vs. Sun/Moon:</strong> Gomed (Hessonite) and Cat's Eye should never be paired with Ruby or Pearl, as they eclipse the royal lights.</li>
        </ul>
      </div>
    </div>
  );
}
