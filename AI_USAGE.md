# AI Usage Declaration — VedaGem

This document provides a transparent disclosure of artificial intelligence tools and assistants used in the conception, design, and implementation of the **VedaGem Gemstone Recommendation App** project, in compliance with the placement criteria for **Humara Pandit**.

---

## 1. AI Tools Utilized
- **AI Coding Companion:** Antigravity (powered by Google DeepMind's Gemini models)
- **Role in Project:** Pair programming, boilerplate generation, styling design tokens consultation, astronomical logic calibration, and documentation drafting.

---

## 2. Division of Labor & Collaborative Workflow

### AI-Generated Assets & Code
The AI assistant was leveraged to construct:
1. **Mathematical Approximations (`src/utils/astroEngine.js`):** Drafted astronomical calculations mapping local birth times to Ascendants (Lagna) and sidereal moon positions (Rashi) relative to a calibrated astronomical reference epoch.
2. **Visual Components (`src/components/KundliChart.jsx`):** Programmed the responsive geometric coordinates for drawing the North Indian style Kundli using inline SVGs.
3. **Showroom Details (`src/data/gemstones.js` & `src/components/GemstoneShowroom.jsx`):** Generated the comprehensive data structure for the 9 primary Vedic gemstones (Navaratna) and the responsive showroom gallery filter system.
4. **CSS Styling Tokens (`src/index.css`):** Engineered the core glassmorphism classes, deep galactic indigo background templates, and orbital animation keyframes.

### Human Engineering & Auditing
The candidate (Aaryan Jindal) led the engineering process through:
1. **Conceptual Design:** Selected the project type (Gemstone Recommendation) and defined the specific requirements (e.g. including zodiac fallbacks for users without exact birth times).
2. **Astrological Validation:** Reviewed the planetary lordships, gemstones relationships, and houses significance to ensure they map accurately to traditional Vedic Jyotish guidelines.
3. **User Flow Integration:** Coordinated the integration of company details for **Humara Pandit**, creating mock booking portals and utilizing the official WhatsApp support links.
4. **Testing and Verification:** Conducted integration testing of the calculation engine on sample birthdays to ensure correct Lagna shifts (every 2 hours since sunrise).

---

## 3. Prompts & Interaction Rationale
- **Architectural Prompting:** "Let's build a Vite + React application. I want a custom, glowing celestial dark-mode theme. We must use Vanilla CSS for styling to keep things lightweight, and structure our calculations cleanly so that it is robust."
- **SVG Math Request:** "How do we draw a North Indian Kundli chart using SVG? Please supply the diamond and triangular coordinates of a 400x400 viewBox and calculate where the house numbers and planet labels should be centered."
- **Refactoring for Usability:** "Provide a fallback in case the user does not know their exact birth time, so they can still receive recommendations based on their Zodiac sign."

---

## 4. Verification Check
To run the automated verification suite checking core calculations:
```bash
node src/utils/testEngine.js
```
This script confirms that Sun Signs, Moon Signs, and Ascendant lordships align with expected parameters.
