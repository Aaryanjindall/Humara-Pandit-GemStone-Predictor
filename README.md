# VedaGem — Astrological Gemstone Recommendation Engine

VedaGem is a premium, interactive, and visually stunning web application designed to recommend Vedic gemstones (Navaratna) based on birth charts (Kundli) or Moon signs (Rashi). Developed as a placement assignment for **Humara Pandit**, it combines Vedic Jyotish logic with a premium celestial dark-theme user experience.

---

## 🌟 Core Features

1. **Vedic Horoscope (Kundli) Generator:** Input name, date, time, and place of birth to calculate your rising sign (Lagna), moon sign (Rashi), and Sun sign. Generates an interactive North Indian style Kundli SVG chart.
2. **Usability Fallback:** Don't know your exact birth time? Switch to the "Zodiac Sign / Rashi Selector" mode to get immediate, general planetary gemstone analysis.
3. **Planetary Recommendation Engine:** Automatically calculates:
   - **Life Stone (Lagna Lord):** Enhances vitality, health, and self-confidence.
   - **Lucky Stone (9th Lord):** Brings fortune, prosperity, and spiritual growth.
   - **Benevolent Stone (5th Lord):** Strengthens intelligence, studies, and creativity.
4. **Interactive Gemstone Showroom:** Explore details of all 9 Navaratna gemstones. Details include Sanskrit names, wearing mantras, metals, fingers, precautions, and full spiritual benefits.
5. **Planetary Compatibility Checker:** Select any two gemstones to verify if they can be worn together. Opposing planetary energies (e.g. Ruby [Sun] and Blue Sapphire [Saturn]) will trigger high-risk warnings.
6. **Purification & Energization Wizard:** Walk through an interactive, step-by-step ritual (Cleanse in Milk/Gangajal, chant Beeja Mantra with a built-in count timer to 108, and Wear during the auspicious planetary Hora).
7. **Humara Pandit Integration:** Seamlessly book a video call puja with a certified Pandit to consecrate your gemstone ring or schedule a detailed 1-on-1 horoscope analysis.

---

## 🛠️ Tech Stack & Design Justifications

- **Core Framework:** React 18 & Vite (For lightning-fast bundling, components state management, and smooth DOM updates).
- **Styling:** Vanilla CSS 3 (Written from scratch with custom variables, grid structures, glassmorphism templates, glowing buttons, and orbital keyframe animations. Avoids bulky utility CSS frameworks to optimize page load speeds).
- **Vector Graphics:** Custom Math SVGs (The North Indian Kundli chart is drawn completely client-side using responsive SVG coordinate polygons, preventing layout breakages).
- **Testing:** Node.js CLI script (For testing calculations and rule mapping without adding heavy test runners).

---

## 📐 Architecture & Engine Logic

```
G:/gemstone-recommendation-app/
├── public/
├── src/
│   ├── components/
│   │   ├── BookingModal.jsx       (Puja & Astrologer booking form)
│   │   ├── CompatibilityChecker.jsx (Friendship matrix checking)
│   │   ├── Dashboard.jsx          (Calculations, results & tabs)
│   │   ├── GemstoneShowroom.jsx   (Detailed catalog & details modal)
│   │   ├── KundliChart.jsx        (North Indian SVG grid drawing)
│   │   └── RitualsGuide.jsx       (Chant counter & wearing hours)
│   ├── data/
│   │   └── gemstones.js           (Navaratna database)
│   ├── utils/
│   │   ├── astroEngine.js         (Sunrise-relative Lagna calculations)
│   │   └── testEngine.js          (Validation script)
│   ├── App.jsx                    (Entry layout and views switcher)
│   ├── index.css                  (Theme variables, glass & glow effects)
│   └── main.jsx                   (React initialization)
├── package.json
└── vite.config.js
```

### Astrological Logic Formula
- **Sun Sign:** Approximated using boundaries (e.g. Aries starts March 21, Taurus April 20, etc.).
- **Moon Sign (Rashi):** Calculated by computing elapsed days since a calibrated lunar epoch (January 1, 2000, 00:00 UTC, when Moon was in Libra at ~200 degrees) relative to the sidereal lunar orbital period of `27.32166` days.
- **Ascendant (Lagna):** At sunrise, the Lagna equals the Sun Sign. Every 2 hours after sunrise, the Lagna advances by 1 zodiac sign.

---

## ⚠️ Assumptions Made

1. **Sunrise Timing:** Approximated at a constant 6:00 AM local time for simplified client-side relative time calculations.
2. **Coordinates:** Longitude and latitude changes are abstracted into the timezone offsets and place selections to keep the frontend client-side calculation fast and lightweight.
3. **Friendship Matrix:** Standard Vedic *Graha Maitri* (planetary relationship chart) is used for gemstone compatibility checks.

---

## 🚀 Future Improvements

1. **Live Astrological API Integration:** Connect to a microservice like Swiss Ephemeris or astro-APIs to retrieve exact planet coordinates to the arc-second for specific cities.
2. **Dynamic Muhurta Clock:** Add a countdown timer showing the active planetary Hora (hour) of the day based on local GPS coordinates, indicating the exact minute to wear the gemstone.
3. **Gemstone AR Trial:** Build a WebXR/AR ring fitting tool, letting users try on consecrated gold or silver gemstone rings virtually using their webcams.

---

## 💻 Quick Start

### 1. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Verify Calculations (Test Suite)
Run the engine verification cases directly with Node.js:
```bash
node src/utils/testEngine.js
```
