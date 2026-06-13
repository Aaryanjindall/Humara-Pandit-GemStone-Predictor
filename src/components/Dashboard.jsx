import React, { useState } from 'react';
import KundliChart from './KundliChart';
import GemstoneShowroom from './GemstoneShowroom';
import CompatibilityChecker from './CompatibilityChecker';
import RitualsGuide from './RitualsGuide';
import BookingModal from './BookingModal';
import { generateKundli, getRecommendedGemstones, ZODIAC_SIGNS } from '../utils/astroEngine';
import { gemstonesData } from '../data/gemstones';

export default function Dashboard({ onBackToLanding }) {
  // Navigation Tabs: 'astro', 'rituals', 'compat', 'showroom'
  const [activeTab, setActiveTab] = useState('astro');
  
  // Birth details state
  const [formData, setFormData] = useState({
    name: 'Aaryan Jindal',
    gender: 'Female',
    dob: '1998-04-12', // Sample DOB
    tob: '08:30',       // Sample TOB
    pob: 'Delhi, India',
    focusArea: 'career',
    useZodiacFallback: false,
    selectedZodiacSign: 0 // Aries default
  });

  // Astrology calculation state
  const [hasCalculated, setHasCalculated] = useState(false);
  const [chartData, setChartData] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  
  // Modal states
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingGemDefault, setBookingGemDefault] = useState('');
  
  // Inter-tab communication states
  const [selectedGemForRitual, setSelectedGemForRitual] = useState('');
  const [selectedGemForCompat, setSelectedGemForCompat] = useState('');

  const handleCalculate = (e) => {
    e.preventDefault();

    let lagnaIdx = 0;
    let rashiIdx = 0;
    let sunIdx = 0;
    let generatedChart = null;

    if (formData.useZodiacFallback) {
      // If using fallback, we simulate Lagna based on the selected zodiac sign (Rashi)
      rashiIdx = parseInt(formData.selectedZodiacSign);
      // Assume Sun Sign = Rashi for simplicity, Lagna is set as same
      lagnaIdx = rashiIdx; 
      sunIdx = rashiIdx;
      
      // Simulate simple chart data
      const houseSigns = [];
      for (let i = 0; i < 12; i++) {
        houseSigns[i] = (lagnaIdx + i) % 12;
      }
      const housePlanets = Array(12).fill(null).map(() => []);
      // Place key planets
      housePlanets[0].push("Asc");
      housePlanets[0].push("Mo");
      housePlanets[4].push("Ju");
      housePlanets[8].push("Ve");

      generatedChart = {
        lagnaIndex: lagnaIdx,
        rashiIndex: rashiIdx,
        sunSignIndex: sunIdx,
        houseSigns: houseSigns.map(s => s + 1),
        housePlanets: housePlanets,
        planetHouses: {}
      };
    } else {
      // Parse dates and times
      const [year, month, day] = formData.dob.split('-').map(Number);
      const [hour, minute] = formData.tob.split(':').map(Number);

      generatedChart = generateKundli(year, month, day, hour, minute);
      lagnaIdx = generatedChart.lagnaIndex;
    }

    const recs = getRecommendedGemstones(lagnaIdx);

    setChartData(generatedChart);
    setRecommendations(recs);
    setHasCalculated(true);
    setActiveTab('astro');
  };

  const handleSelectGemForRitual = (gemId) => {
    setSelectedGemForRitual(gemId);
    setActiveTab('rituals');
  };

  const handleSelectGemForCompat = (gemId) => {
    setSelectedGemForCompat(gemId);
    setActiveTab('compat');
  };

  const handleOpenBooking = (gemName) => {
    setBookingGemDefault(gemName);
    setIsBookingOpen(true);
  };

  return (
    <div className="dashboard-container">
      {/* Header Bar */}
      <header className="dashboard-header glass">
        <div className="logo-section" onClick={onBackToLanding}>
          <span className="logo-symbol">🌌</span>
          <span className="logo-text font-serif">VedaGem</span>
          <span className="brand-badge font-serif">by Humara Pandit</span>
        </div>

        {/* Tab Navigation */}
        {hasCalculated && (
          <nav className="header-nav">
            <button 
              className={`nav-link ${activeTab === 'astro' ? 'active' : ''}`}
              onClick={() => setActiveTab('astro')}
            >
              🌟 My Recommendation
            </button>
            <button 
              className={`nav-link ${activeTab === 'showroom' ? 'active' : ''}`}
              onClick={() => setActiveTab('showroom')}
            >
              🏛️ Gemstone Gallery
            </button>
            <button 
              className={`nav-link ${activeTab === 'rituals' ? 'active' : ''}`}
              onClick={() => setActiveTab('rituals')}
            >
              📿 Energization Rituals
            </button>
            <button 
              className={`nav-link ${activeTab === 'compat' ? 'active' : ''}`}
              onClick={() => setActiveTab('compat')}
            >
              ⚖️ Compatibility Tool
            </button>
          </nav>
        )}

        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => handleOpenBooking('')}>
            📅 Book Puja
          </button>
        </div>
      </header>

      {/* Main Area */}
      <main className="dashboard-main-content">
        {!hasCalculated ? (
          /* Questionnaire Form when not yet calculated */
          <div className="form-wrapper card glass animate-fade-in">
            <div className="text-center mb-6">
              <span className="logo-large">🌌</span>
              <h2 className="gold-text font-serif">Enter Birth Details</h2>
              <p className="subtitle">Let our Vedic Engine calculate your horoscope to identify your ideal cosmic gemstones.</p>
            </div>

            <form onSubmit={handleCalculate} className="astro-form">
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="user-fullname">Full Name</label>
                  <input 
                    type="text" 
                    id="user-fullname"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="user-gender">Gender</label>
                  <select 
                    id="user-gender"
                    value={formData.gender}
                    onChange={e => setFormData({ ...formData, gender: e.target.value })}
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group-full">
                  <div className="checkbox-wrapper">
                    <input 
                      type="checkbox" 
                      id="fallback-checkbox"
                      checked={formData.useZodiacFallback}
                      onChange={e => setFormData({ ...formData, useZodiacFallback: e.target.checked })}
                    />
                    <label htmlFor="fallback-checkbox">I do not know my birth time (Use Zodiac sign / Rashi instead)</label>
                  </div>
                </div>

                {!formData.useZodiacFallback ? (
                  <>
                    <div className="form-group">
                      <label htmlFor="dob-input">Date of Birth</label>
                      <input 
                        type="date" 
                        id="dob-input"
                        required={!formData.useZodiacFallback}
                        value={formData.dob}
                        onChange={e => setFormData({ ...formData, dob: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="tob-input">Time of Birth (Local Time)</label>
                      <input 
                        type="time" 
                        id="tob-input"
                        required={!formData.useZodiacFallback}
                        value={formData.tob}
                        onChange={e => setFormData({ ...formData, tob: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="pob-input">Place of Birth (City, State/Country)</label>
                      <input 
                        type="text" 
                        id="pob-input"
                        required={!formData.useZodiacFallback}
                        value={formData.pob}
                        onChange={e => setFormData({ ...formData, pob: e.target.value })}
                        placeholder="e.g. Punjab, India"
                      />
                    </div>
                  </>
                ) : (
                  <div className="form-group-full">
                    <label htmlFor="zodiac-select">Select Your Moon Sign (Rashi) / Zodiac Sign</label>
                    <select 
                      id="zodiac-select"
                      value={formData.selectedZodiacSign}
                      onChange={e => setFormData({ ...formData, selectedZodiacSign: parseInt(e.target.value) })}
                    >
                      {ZODIAC_SIGNS.map((sign, idx) => (
                        <option key={idx} value={idx}>{sign.name} ({sign.sanskrit})</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="form-group-full">
                  <label htmlFor="focus-area">Primary Life Focus (Remedy Target)</label>
                  <select 
                    id="focus-area"
                    value={formData.focusArea}
                    onChange={e => setFormData({ ...formData, focusArea: e.target.value })}
                  >
                    <option value="general">General Well-being & Luck (All-rounder)</option>
                    <option value="career">Career Progress, Fame & Leadership</option>
                    <option value="wealth">Financial Stability, Wealth Attraction & Business</option>
                    <option value="health">Mental Peace, Physical Health & Longevity</option>
                    <option value="marriage">Marriage, Love & Relationship Harmony</option>
                    <option value="education">Focus in Studies, Intellect & Memory</option>
                  </select>
                </div>
              </div>

              <div className="form-actions mt-6">
                <button type="submit" className="btn btn-primary btn-full-width">
                  🔮 Generate Horoscope & Recommendations
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Dashboard tabs view */
          <div className="tab-render-area animate-fade-in">
            {activeTab === 'astro' && (
              <div className="astro-dashboard-layout">
                {/* Left Side: Kundli & Horoscope Info */}
                <div className="dashboard-left-col">
                  <KundliChart chartData={chartData} />

                  <div className="card glass mt-4 welcome-back-card">
                    <h4 className="gold-text font-serif">Horoscope Summary for {formData.name}</h4>
                    <p>According to your Vedic birth configurations:</p>
                    <ul className="spec-bullet-list">
                      <li>Your rising sign (Lagna) is <strong>{ZODIAC_SIGNS[chartData.lagnaIndex].name}</strong>, representing your physical incarnation and core vitality.</li>
                      <li>Your lunar sign (Rashi) is <strong>{ZODIAC_SIGNS[chartData.rashiIndex].name}</strong>, representing your mental framework and emotional filter.</li>
                      <li>Based on your priority of <strong>{formData.focusArea.toUpperCase()}</strong> remedies, we have customized your gemstone activation instructions.</li>
                    </ul>
                  </div>
                </div>

                {/* Right Side: Recommendations List */}
                <div className="dashboard-right-col">
                  <div className="section-title-wrapper mb-4">
                    <h2 className="gold-text font-serif">Your Gemstone Recommendations</h2>
                    <p className="subtitle">The Anukul Graha (friendly planets) gemstones tailored for your lifetime success.</p>
                  </div>

                  <div className="recommendations-container">
                    {[recommendations.lifeStone, recommendations.benevolentStone, recommendations.luckyStone].map((rec, index) => {
                      const gem = gemstonesData.find(g => g.id === rec.gemId);
                      if (!gem) return null;

                      // Highlight if it matches focus area
                      // Sun/Ruby = Career/Fame
                      // Jupiter/Yellow Sapphire = Wisdom/Wealth
                      // Mercury/Emerald = Studies/Business
                      // Moon/Pearl = Health/Peace
                      // Venus/Diamond = Marriage/Luxury
                      // Mars/Red Coral = Courage/Manglik
                      let isPrimaryRemedy = false;
                      if (formData.focusArea === 'career' && gem.id === 'ruby') isPrimaryRemedy = true;
                      if (formData.focusArea === 'wealth' && gem.id === 'yellow_sapphire') isPrimaryRemedy = true;
                      if (formData.focusArea === 'education' && gem.id === 'emerald') isPrimaryRemedy = true;
                      if (formData.focusArea === 'health' && gem.id === 'pearl') isPrimaryRemedy = true;
                      if (formData.focusArea === 'marriage' && gem.id === 'diamond') isPrimaryRemedy = true;
                      if (formData.focusArea === 'general' && index === 0) isPrimaryRemedy = true;

                      return (
                        <div key={index} className={`rec-card glass ${isPrimaryRemedy ? 'highlight-rec' : ''}`}>
                          {isPrimaryRemedy && <span className="rec-flag">⭐ Primary Remedy Focus</span>}
                          
                          <div className="rec-header">
                            <div className="rec-badge-type">{rec.type}</div>
                            <h3 className="gem-name font-serif">{gem.name}</h3>
                            <span className="gem-sanskrit">({gem.sanskritName})</span>
                          </div>

                          <div className="rec-body">
                            <p className="rec-purpose"><strong>Purpose:</strong> {rec.purpose}</p>
                            
                            <div className="rec-astro-meta">
                              <div>Planet: <strong>{rec.planet}</strong></div>
                              <div>Wear Day: <strong>{gem.day}</strong></div>
                              <div>Finger: <strong>{gem.finger}</strong></div>
                            </div>

                            <p className="rec-explanation font-serif">
                              As your {index === 0 ? "Lagna Lord" : index === 1 ? "5th Lord" : "9th Lord"}, 
                              wearing {gem.name} aligns your aura with the positive aspects of {rec.planet}.
                            </p>
                          </div>

                          <div className="rec-actions">
                            <button 
                              className="btn btn-outline btn-sm"
                              onClick={() => handleSelectGemForRitual(gem.id)}
                            >
                              📿 Energization Ritual
                            </button>
                            <button 
                              className="btn btn-outline btn-sm"
                              onClick={() => handleSelectGemForCompat(gem.id)}
                            >
                              ⚖️ Test Compatibility
                            </button>
                            <button 
                              className="btn btn-primary btn-sm"
                              onClick={() => handleOpenBooking(gem.name)}
                            >
                              ⚡ Consecrate Ring
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rec-footer-help glass text-center mt-4">
                    <p>Need custom modifications or have negative dreams? Consult our Pandits immediately.</p>
                    <button className="btn btn-warning mt-2" onClick={() => handleOpenBooking('Custom Consultation')}>
                      💬 Book 1-on-1 Horoscope Verification
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'showroom' && (
              <GemstoneShowroom 
                onSelectGemstone={handleSelectGemForCompat} 
                onBookPandit={handleOpenBooking} 
              />
            )}

            {activeTab === 'rituals' && (
              <RitualsGuide initialGemId={selectedGemForRitual} />
            )}

            {activeTab === 'compat' && (
              <CompatibilityChecker initialGemId={selectedGemForCompat} />
            )}
          </div>
        )}
      </main>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        defaultGemName={bookingGemDefault}
      />
    </div>
  );
}
