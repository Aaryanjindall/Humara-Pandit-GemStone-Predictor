import React, { useState, useEffect } from 'react';
import { gemstonesData } from '../data/gemstones';

export default function RitualsGuide({ initialGemId }) {
  const [selectedGemId, setSelectedGemId] = useState('ruby');
  const [activeStep, setActiveStep] = useState(1);
  
  // Mantra timer state
  const [isChanting, setIsChanting] = useState(false);
  const [chantCount, setChantCount] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    if (initialGemId) {
      setSelectedGemId(initialGemId);
      setActiveStep(1);
    }
  }, [initialGemId]);

  // Handle mantra counting simulation
  useEffect(() => {
    let interval = null;
    if (isChanting) {
      interval = setInterval(() => {
        setChantCount(prev => {
          if (prev >= 108) {
            setIsChanting(false);
            clearInterval(interval);
            return 108;
          }
          return prev + 1;
        });
      }, 800); // 800ms per chant
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isChanting]);

  useEffect(() => {
    setProgressPercent((chantCount / 108) * 100);
  }, [chantCount]);

  const gem = gemstonesData.find(g => g.id === selectedGemId) || gemstonesData[0];

  const steps = [
    {
      id: 1,
      title: "1. Cleanse & Purify",
      desc: "Remove negative vibrations and physical residue from transit."
    },
    {
      id: 2,
      title: "2. Chant & Energize",
      desc: "Chant the planet's Vedic beeja mantra to align the gem with your energy."
    },
    {
      id: 3,
      title: "3. Consecrate & Wear",
      desc: "Wear the gem during the auspicious Muhurta window."
    }
  ];

  const resetChant = () => {
    setIsChanting(false);
    setChantCount(0);
  };

  return (
    <div className="rituals-section card glass">
      <div className="card-header text-center">
        <h3 className="gold-text font-serif">Gemstone Energization Rituals</h3>
        <p className="subtitle">Learn how to cleanse (Shuddhi) and activate (Prana Pratishtha) your gemstone ring</p>
      </div>

      <div className="rituals-wrapper">
        {/* Gemstone selector */}
        <div className="gem-selector-bar">
          <label htmlFor="ritual-gem-select">Select Gemstone to Prepare:</label>
          <select 
            id="ritual-gem-select"
            value={selectedGemId} 
            onChange={(e) => {
              setSelectedGemId(e.target.value);
              resetChant();
              setActiveStep(1);
            }}
            className="gem-select"
          >
            {gemstonesData.map(g => (
              <option key={g.id} value={g.id}>{g.name} ({g.sanskritName})</option>
            ))}
          </select>
        </div>

        {/* Steps Tracker */}
        <div className="steps-tracker">
          {steps.map(step => (
            <div 
              key={step.id} 
              className={`step-track-item ${activeStep === step.id ? 'active' : ''} ${activeStep > step.id ? 'completed' : ''}`}
              onClick={() => setActiveStep(step.id)}
            >
              <div className="step-num">{step.id}</div>
              <div className="step-label-group">
                <span className="step-title">{step.title}</span>
                <span className="step-desc">{step.desc}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Active Step Panel */}
        <div className="step-content-panel glass">
          {activeStep === 1 && (
            <div className="step-panel-details">
              <h4 className="gold-text font-serif">Step 1: Purification of {gem.name} ({gem.sanskritName})</h4>
              <p>Before wearing, the stone must be cleansed of external energies. Prepare a clean metal bowl (preferably copper for Red Coral/Ruby, silver for Pearl/Diamond, or brass for others) and place the gemstone ring inside.</p>
              
              <div className="ritual-items-grid">
                <div className="item-card glass">
                  <span className="item-icon">🥛</span>
                  <strong>Raw Cow Milk</strong>
                  <p>Purifies negative physical impressions</p>
                </div>
                <div className="item-card glass">
                  <span className="item-icon">🍯</span>
                  <strong>Honey & Ghee</strong>
                  <p>Strengthens the stone's cosmic receptivity</p>
                </div>
                <div className="item-card glass">
                  <span className="item-icon">💧</span>
                  <strong>Holy Water (Gangajal)</strong>
                  <p>Imparts divine, spiritual vibrations</p>
                </div>
              </div>

              <div className="action-guide-block">
                <h5>Instructions:</h5>
                <ol>
                  <li>Submerge the ring in raw milk for 10-15 minutes.</li>
                  <li>Rinse with pure water, then apply a drop of honey.</li>
                  <li>Finally, wash it under running Gangajal (or clean natural spring water) while visualizing white light cleaning the gemstone.</li>
                  <li>Pat dry with a clean, unused red or yellow silk cloth.</li>
                </ol>
              </div>

              <button className="btn btn-primary" onClick={() => setActiveStep(2)}>
                Next Step: Energization &rarr;
              </button>
            </div>
          )}

          {activeStep === 2 && (
            <div className="step-panel-details">
              <h4 className="gold-text font-serif">Step 2: Beeja Mantra Energization</h4>
              <p>To align the gemstone's crystal structure with its planetary deity, you must chant the corresponding Vedic Beeja Mantra 108 times. Face the direction of the planet (East for Ruby/Mars, North-East for Jupiter, West for Saturn) on a <strong>{gem.day}</strong> morning.</p>

              <div className="mantra-display-card text-center glass">
                <p className="chant-deity">DEITY: {gem.planet}</p>
                <h3 className="mantra-text font-serif">"{gem.mantra}"</h3>
                <span className="mantra-translation">"I bow to the planetary lord of {gem.name}"</span>
              </div>

              {/* Mantra Counter Widget */}
              <div className="chant-counter-widget glass">
                <div className="counter-circle-wrapper">
                  <svg className="counter-svg" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" className="progress-bg" />
                    <circle 
                      cx="50" 
                      cy="50" 
                      r="45" 
                      className="progress-bar" 
                      style={{
                        strokeDasharray: 283,
                        strokeDashoffset: 283 - (283 * progressPercent) / 100,
                        stroke: gem.colorHex
                      }}
                    />
                  </svg>
                  <div className="counter-text">
                    <span className="bead-count font-serif">{chantCount}</span>
                    <span className="max-beads">/ 108</span>
                  </div>
                </div>

                <div className="chant-controls">
                  {!isChanting && chantCount < 108 && (
                    <button className="btn btn-primary btn-pulse" onClick={() => setIsChanting(true)}>
                      {chantCount === 0 ? "▶ Start Mantra Timer" : "▶ Resume Chanting"}
                    </button>
                  )}
                  {isChanting && (
                    <button className="btn btn-warning" onClick={() => setIsChanting(false)}>
                      ⏸ Pause Timer
                    </button>
                  )}
                  {chantCount > 0 && (
                    <button className="btn btn-outline ml-2" onClick={resetChant}>
                      Reset
                    </button>
                  )}
                </div>

                {isChanting && (
                  <p className="pulsating-text text-center">📿 Chanting... Focus on the cosmic sound vibrations</p>
                )}
                {chantCount === 108 && (
                  <div className="chant-complete-badge success-bg">
                    🎉 Sadhana Complete! Your gemstone is now fully charged and activated.
                  </div>
                )}
              </div>

              <div className="action-buttons-row">
                <button className="btn btn-outline" onClick={() => setActiveStep(1)}>
                  &larr; Back
                </button>
                <button className="btn btn-primary" onClick={() => setActiveStep(3)}>
                  Next Step: Wear Gemstone &rarr;
                </button>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div className="step-panel-details">
              <h4 className="gold-text font-serif">Step 3: Consecrate & Wear</h4>
              <p>The final step is wearing the gemstone during the correct planetary hour (Hora) to ensure maximum benefits.</p>

              <div className="ritual-specs-grid">
                <div className="spec-card glass">
                  <span>Auspicious Day</span>
                  <strong>Every {gem.day}</strong>
                </div>
                <div className="spec-card glass">
                  <span>Auspicious Hour</span>
                  <strong>{gem.time}</strong>
                </div>
                <div className="spec-card glass">
                  <span>Target Finger</span>
                  <strong>{gem.finger} ({gem.hand})</strong>
                </div>
                <div className="spec-card glass">
                  <span>Metal Ring</span>
                  <strong>{gem.metal}</strong>
                </div>
              </div>

              <div className="action-guide-block warning-outline">
                <h5 className="warning-text">Crucial Final Rules:</h5>
                <ul>
                  <li>Ensure the bottom of the gemstone touches your skin directly. This allows the cosmic light rays filtered by the gem to enter your auric field.</li>
                  <li>Touch the feet of elders or visit a temple immediately after wearing to invoke blessings.</li>
                  <li>Do not let others touch or wear your energized ring. It absorbs and channels your specific energy frequencies.</li>
                </ul>
              </div>

              <div className="action-buttons-row">
                <button className="btn btn-outline" onClick={() => setActiveStep(2)}>
                  &larr; Back
                </button>
                <button 
                  className="btn btn-success" 
                  onClick={() => {
                    alert(`Congratulations! You have completed the energization ritual for your ${gem.name}. May the planetary lord bless you with success, health, and prosperity!`);
                    setActiveStep(1);
                    resetChant();
                  }}
                >
                  ✓ Finish Ritual
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
