import React from 'react';
import { ZODIAC_SIGNS } from '../utils/astroEngine';

export default function KundliChart({ chartData }) {
  if (!chartData) return null;

  const { houseSigns, housePlanets, lagnaIndex, rashiIndex } = chartData;

  // House coordinates for rendering texts in a 400x400 SVG box
  // Format: { id: houseNumber, signX, signY, planetsX, planetsY, label }
  const houseTextCoords = [
    { id: 1, signX: 200, signY: 90, planetsX: 200, planetsY: 135, label: "1st (Lagna)" },
    { id: 2, signX: 120, signY: 45, planetsX: 100, planetsY: 70, label: "2nd" },
    { id: 3, signX: 45, signY: 120, planetsX: 70, planetsY: 100, label: "3rd" },
    { id: 4, signX: 110, signY: 200, planetsX: 145, planetsY: 200, label: "4th" },
    { id: 5, signX: 45, signY: 280, planetsX: 70, planetsY: 300, label: "5th" },
    { id: 6, signX: 120, signY: 355, planetsX: 100, planetsY: 330, label: "6th" },
    { id: 7, signX: 200, signY: 310, planetsX: 200, planetsY: 265, label: "7th" },
    { id: 8, signX: 280, signY: 355, planetsX: 300, planetsY: 330, label: "8th" },
    { id: 9, signX: 355, signY: 280, planetsX: 330, planetsY: 300, label: "9th" },
    { id: 10, signX: 290, signY: 200, planetsX: 255, planetsY: 200, label: "10th" },
    { id: 11, signX: 355, signY: 120, planetsX: 330, planetsY: 100, label: "11th" },
    { id: 12, signX: 280, signY: 45, planetsX: 300, planetsY: 70, label: "12th" }
  ];

  const lagnaSign = ZODIAC_SIGNS[lagnaIndex];
  const rashiSign = ZODIAC_SIGNS[rashiIndex];

  return (
    <div className="kundli-container card glass">
      <div className="card-header text-center">
        <h3 className="gold-text font-serif">Vedic Kundli Chart</h3>
        <p className="subtitle">Lagna: {lagnaSign.name} ({lagnaSign.sanskrit}) | Rashi: {rashiSign.name} ({rashiSign.sanskrit})</p>
      </div>

      <div className="chart-wrapper">
        <svg viewBox="0 0 400 400" className="kundli-svg">
          {/* Definitions for gradients and glow filters */}
          <defs>
            <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DFBA73" />
              <stop offset="50%" stopColor="#C5A059" />
              <stop offset="100%" stopColor="#9E7A3F" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Outer Border Square */}
          <rect x="10" y="10" width="380" height="380" className="chart-border" />
          <rect x="15" y="15" width="370" height="370" className="chart-border-inner" />

          {/* Diagonals */}
          <line x1="15" y1="15" x2="385" y2="385" className="chart-line" />
          <line x1="15" y1="385" x2="385" y2="15" className="chart-line" />

          {/* Inner Diamond (connects midpoints of outer sides) */}
          <polygon points="200,15 15,200 200,385 385,200" className="chart-line" />

          {/* Render House Numbers (Zodiac Sign Indices) and Planets */}
          {houseTextCoords.map((house) => {
            const signNum = houseSigns[house.id - 1];
            const planets = housePlanets[house.id - 1] || [];
            
            // Highlight Houses 1, 5, 9 (Trikona houses - auspicious for gemstones)
            const isTrikona = house.id === 1 || house.id === 5 || house.id === 9;

            return (
              <g key={house.id} className={`house-group house-${house.id} ${isTrikona ? 'trikona' : ''}`}>
                {/* Zodiac Sign Number (representing the Rashi in that house) */}
                <text 
                  x={house.signX} 
                  y={house.signY} 
                  className={`sign-number ${isTrikona ? 'trikona-sign' : ''}`}
                  textAnchor="middle"
                >
                  {signNum}
                </text>

                {/* Planets residing in this house */}
                {planets.length > 0 ? (
                  <text 
                    x={house.planetsX} 
                    y={house.planetsY} 
                    className="planet-text"
                    textAnchor="middle"
                  >
                    {planets.join(", ")}
                  </text>
                ) : (
                  <text 
                    x={house.planetsX} 
                    y={house.planetsY} 
                    className="empty-house-text"
                    textAnchor="middle"
                  >
                    -
                  </text>
                )}
                
                {/* Hover indicator of house label */}
                <title>House {house.label} - Sign: {ZODIAC_SIGNS[signNum - 1].name} ({ZODIAC_SIGNS[signNum - 1].sanskrit})</title>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <span className="dot trikona-dot"></span>
          <span>Trikona Houses (1, 5, 9) - Auspicious Gemstone Sources</span>
        </div>
        <p className="chart-info text-center">
          * Houses 1, 5, and 9 govern your life force, intellect, and fortune. The planetary lords of these houses rule your recommended gemstones.
        </p>
      </div>
    </div>
  );
}
