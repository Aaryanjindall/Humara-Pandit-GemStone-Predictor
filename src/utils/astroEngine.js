// Astro Engine for VedaGem
// Implements client-side approximations for Sun Sign, Moon Sign, Ascendant (Lagna),
// North Indian Kundli chart calculation, and Vedic Gemstone recommendation rules.

const ZODIAC_SIGNS = [
  { name: "Aries", sanskrit: "Mesha", lord: "Mars", element: "Fire" },         // 1
  { name: "Taurus", sanskrit: "Vrishabha", lord: "Venus", element: "Earth" },   // 2
  { name: "Gemini", sanskrit: "Mithuna", lord: "Mercury", element: "Air" },     // 3
  { name: "Cancer", sanskrit: "Karka", lord: "Moon", element: "Water" },        // 4
  { name: "Leo", sanskrit: "Simha", lord: "Sun", element: "Fire" },             // 5
  { name: "Virgo", sanskrit: "Kanya", lord: "Mercury", element: "Earth" },     // 6
  { name: "Libra", sanskrit: "Tula", lord: "Venus", element: "Air" },           // 7
  { name: "Scorpio", sanskrit: "Vrishchika", lord: "Mars", element: "Water" },  // 8
  { name: "Sagittarius", sanskrit: "Dhanu", lord: "Jupiter", element: "Fire" }, // 9
  { name: "Capricorn", sanskrit: "Makara", lord: "Saturn", element: "Earth" },  // 10
  { name: "Aquarius", sanskrit: "Kumbha", lord: "Saturn", element: "Air" },     // 11
  { name: "Pisces", sanskrit: "Meena", lord: "Jupiter", element: "Water" }      // 12
];

const PLANET_LORDS_TO_GEMS = {
  "Sun": "ruby",
  "Moon": "pearl",
  "Mars": "red_coral",
  "Mercury": "emerald",
  "Jupiter": "yellow_sapphire",
  "Venus": "diamond",
  "Saturn": "blue_sapphire",
  "Rahu": "hessonite",
  "Ketu": "cats_eye"
};

// Calculate Sun Sign based on Date of Birth
export function getSunSign(month, day) {
  // Real Zodiac boundaries: Aries starts around Mar 21, Taurus Apr 20, etc.
  const dates = [20, 19, 21, 20, 21, 21, 23, 23, 23, 23, 22, 22];
  
  const correctedMonth = month - 1; // 0-indexed: 0 = Jan, 11 = Dec
  if (day < dates[correctedMonth]) {
    return (correctedMonth - 3 + 12) % 12;
  } else {
    return (correctedMonth - 2 + 12) % 12;
  }
}


// Calculate Moon Sign (Rashi) using astronomical cycle simulation
// Reference: January 1, 2000, 00:00 UTC: Moon was in Libra (~14th day of lunar month, approx sign index 6)
// Lunar cycle (synodic) ~ 29.53 days, sidereal (relative to stars) ~ 27.32166 days.
// Sidereal cycle determines Moon's position in Zodiac signs.
export function getMoonSign(year, month, day, hour = 12, minute = 0) {
  const birthDate = new Date(year, month - 1, day, hour, minute);
  const refDate = new Date(2000, 0, 1, 0, 0); // Jan 1, 2000
  const diffTime = birthDate.getTime() - refDate.getTime();
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  const siderealMonth = 27.321661;
  // Position in cycle (0 to 1)
  let cyclePosition = (diffDays / siderealMonth) % 1;
  if (cyclePosition < 0) cyclePosition += 1;

  // Jan 1, 2000 started with Moon around Libra (index 6, roughly 50-60% through sidereal zodiac)
  const offset = 6.2; // Calibrated offset
  const rawSign = (cyclePosition * 12 + offset) % 12;
  return Math.floor(rawSign);
}

// Calculate Lagna (Ascendant) based on Sun Sign and birth time.
// At sunrise, Lagna = Sun Sign.
// Every 2 hours after sunrise, Lagna advances by 1 sign.
export function getAscendant(sunSignIndex, birthHour, birthMinute) {
  // Approximate local sunrise at 6:00 AM (06:00)
  const sunriseHour = 6;
  const birthTimeDecimal = birthHour + birthMinute / 60;
  
  // Hours elapsed since sunrise
  let hoursSinceSunrise = birthTimeDecimal - sunriseHour;
  if (hoursSinceSunrise < 0) {
    hoursSinceSunrise += 24; // Handle night/pre-sunrise births
  }

  // 1 sign = 2 hours
  const signsAdvanced = Math.floor(hoursSinceSunrise / 2);
  const lagnaIndex = (sunSignIndex + signsAdvanced) % 12;
  return lagnaIndex;
}

// Generate the 12 houses of the Kundli chart starting with the Ascendant (Lagna) in the 1st House.
// In North Indian style:
// House 1 (top diamond) gets the Lagna sign.
// Houses count counter-clockwise (1 to 12).
// We distribute planets into houses based on astronomical rules:
// - Sun is always placed based on birth time (e.g. 1st house at sunrise, 10th house at noon, etc.)
// - Mercury and Venus are placed close to the Sun (within 1 house)
// - Moon is placed in the house matching the calculated Moon Sign
// - Other planets (Mars, Jupiter, Saturn, Rahu, Ketu) are deterministic based on date
export function generateKundli(year, month, day, hour, minute) {
  const sunSign = getSunSign(month, day);
  const moonSign = getMoonSign(year, month, day, hour, minute);
  const lagna = getAscendant(sunSign, hour, minute);

  // House signs: House i (1-indexed) gets sign = (lagna + i - 1) % 12
  const houseSigns = [];
  for (let i = 0; i < 12; i++) {
    houseSigns[i] = (lagna + i) % 12;
  }

  // Find which house holds a given sign
  const getHouseForSign = (signIndex) => {
    return houseSigns.indexOf(signIndex) + 1; // 1-indexed house
  };

  // Planet house mapping
  const planetHouses = {};

  // 1. Sun Position:
  // 6:00 - 8:00 AM  -> House 1
  // 8:00 - 10:00 AM -> House 12
  // 10:00 - 12:00 PM -> House 11
  // 12:00 - 2:00 PM -> House 10 (Midday Sun in 10th)
  // 2:00 - 4:00 PM  -> House 9
  // 4:00 - 6:00 PM  -> House 8
  // 6:00 - 8:00 PM  -> House 7 (Sunset Sun in 7th)
  // 8:00 - 10:00 PM -> House 6
  // 10:00 - 12:00 AM -> House 5
  // 12:00 - 2:00 AM -> House 4 (Midnight Sun in 4th)
  // 2:00 - 4:00 AM  -> House 3
  // 4:00 - 6:00 AM  -> House 2
  const timeDecimal = hour + minute / 60;
  let sunHouse = 1;
  if (timeDecimal >= 6 && timeDecimal < 8) sunHouse = 1;
  else if (timeDecimal >= 8 && timeDecimal < 10) sunHouse = 12;
  else if (timeDecimal >= 10 && timeDecimal < 12) sunHouse = 11;
  else if (timeDecimal >= 12 && timeDecimal < 14) sunHouse = 10;
  else if (timeDecimal >= 14 && timeDecimal < 16) sunHouse = 9;
  else if (timeDecimal >= 16 && timeDecimal < 18) sunHouse = 8;
  else if (timeDecimal >= 18 && timeDecimal < 20) sunHouse = 7;
  else if (timeDecimal >= 20 && timeDecimal < 22) sunHouse = 6;
  else if (timeDecimal >= 22 && timeDecimal < 24) sunHouse = 5;
  else if (timeDecimal >= 0 && timeDecimal < 2) sunHouse = 4;
  else if (timeDecimal >= 2 && timeDecimal < 4) sunHouse = 3;
  else if (timeDecimal >= 4 && timeDecimal < 6) sunHouse = 2;

  planetHouses["Sun (Su)"] = sunHouse;

  // 2. Moon Position: Matches calculated moon sign
  planetHouses["Moon (Mo)"] = getHouseForSign(moonSign);

  // 3. Mercury and Venus (always near the Sun, either same house or adjacent)
  const seed = (day + month + year) % 3;
  let merHouse = sunHouse;
  let venHouse = sunHouse;
  if (seed === 1) {
    merHouse = sunHouse === 12 ? 1 : sunHouse + 1;
    venHouse = sunHouse;
  } else if (seed === 2) {
    merHouse = sunHouse;
    venHouse = sunHouse === 1 ? 12 : sunHouse - 1;
  } else {
    merHouse = sunHouse === 1 ? 12 : sunHouse - 1;
    venHouse = sunHouse === 12 ? 1 : sunHouse + 1;
  }
  planetHouses["Mercury (Me)"] = merHouse;
  planetHouses["Venus (Ve)"] = venHouse;

  // 4. Other planets distributed based on date deterministically
  const dSeed = day * 7 + month * 13 + year;
  
  planetHouses["Mars (Ma)"] = ((dSeed % 12) + 1);
  planetHouses["Jupiter (Ju)"] = (((dSeed + 3) % 12) + 1);
  planetHouses["Saturn (Sa)"] = (((dSeed + 7) % 12) + 1);
  
  // Rahu and Ketu are always exactly opposite (180 degrees, i.e., 7 houses apart)
  const rahuHouse = (((dSeed + 5) % 12) + 1);
  const ketuHouse = rahuHouse <= 6 ? rahuHouse + 6 : rahuHouse - 6;
  planetHouses["Rahu (Ra)"] = rahuHouse;
  planetHouses["Ketu (Ke)"] = ketuHouse;

  // Construct house content list for rendering (which planets are in which house)
  const housePlanets = Array(12).fill(null).map(() => []);
  Object.entries(planetHouses).forEach(([planet, house]) => {
    housePlanets[house - 1].push(planet.split(" ")[1].replace("(", "").replace(")", ""));
  });

  return {
    lagnaIndex: lagna,
    rashiIndex: moonSign,
    sunSignIndex: sunSign,
    houseSigns: houseSigns.map(s => s + 1), // 1-indexed sign numbers
    housePlanets: housePlanets,
    planetHouses: planetHouses
  };
}

// Vedic Gemstone Recommendation Logic
// Life Stone (Lagna Lord): Enhances health, longevity, and self-expression. (1st House)
// Lucky Stone (Bhagya Lord): Enhances fortune, wealth, and spiritual growth. (9th House)
// Benevolent Stone (Panchmesh): Enhances intellect, children, and education. (5th House)
export function getRecommendedGemstones(lagnaIndex) {
  // 1st House Lord
  const lifeLord = ZODIAC_SIGNS[lagnaIndex].lord;
  const lifeGem = PLANET_LORDS_TO_GEMS[lifeLord];

  // 5th House Lord: (lagnaIndex + 4) % 12
  const benevolentSignIndex = (lagnaIndex + 4) % 12;
  const benevolentLord = ZODIAC_SIGNS[benevolentSignIndex].lord;
  const benevolentGem = PLANET_LORDS_TO_GEMS[benevolentLord];

  // 9th House Lord: (lagnaIndex + 8) % 12
  const luckySignIndex = (lagnaIndex + 8) % 12;
  const luckyLord = ZODIAC_SIGNS[luckySignIndex].lord;
  const luckyGem = PLANET_LORDS_TO_GEMS[luckyLord];

  return {
    lifeStone: {
      type: "Life Stone (Anukul)",
      house: 1,
      planet: lifeLord,
      gemId: lifeGem,
      purpose: "Health, energy, charisma, self-realization, and general fortune."
    },
    benevolentStone: {
      type: "Benevolent Stone (Panchmesh)",
      house: 5,
      planet: benevolentLord,
      gemId: benevolentGem,
      purpose: "Intellect, business acumen, memory, studies, and emotional balance."
    },
    luckyStone: {
      type: "Lucky Stone (Bhagyash)",
      house: 9,
      planet: luckyLord,
      gemId: luckyGem,
      purpose: "Good luck, wealth, career expansion, destiny support, and wisdom."
    }
  };
}

// Planetary Relationships for Compatibility
// Returns "Friendly", "Neutral", or "Enemy"
export function checkPlanetaryCompatibility(gem1Id, gem2Id) {
  if (gem1Id === gem2Id) return { relationship: "Same Stone", status: "success", desc: "These are the same gemstones. Completely compatible." };

  const relationshipMatrix = {
    ruby: { // Sun
      pearl: "friend", red_coral: "friend", yellow_sapphire: "friend",
      emerald: "neutral",
      diamond: "enemy", blue_sapphire: "enemy", hessonite: "enemy", cats_eye: "enemy"
    },
    pearl: { // Moon
      ruby: "friend", emerald: "friend",
      red_coral: "neutral", yellow_sapphire: "neutral", diamond: "neutral", blue_sapphire: "neutral",
      hessonite: "enemy", cats_eye: "enemy"
    },
    red_coral: { // Mars
      ruby: "friend", pearl: "friend", yellow_sapphire: "friend",
      diamond: "neutral", blue_sapphire: "neutral", cats_eye: "neutral",
      emerald: "enemy", hessonite: "enemy"
    },
    emerald: { // Mercury
      ruby: "friend", diamond: "friend", blue_sapphire: "friend", hessonite: "friend",
      yellow_sapphire: "neutral", cats_eye: "neutral",
      pearl: "enemy", red_coral: "enemy"
    },
    yellow_sapphire: { // Jupiter
      ruby: "friend", pearl: "friend", red_coral: "friend",
      emerald: "neutral", blue_sapphire: "neutral", cats_eye: "neutral",
      diamond: "enemy", hessonite: "enemy"
    },
    diamond: { // Venus
      emerald: "friend", blue_sapphire: "friend", hessonite: "friend", cats_eye: "friend",
      red_coral: "neutral", yellow_sapphire: "neutral",
      ruby: "enemy", pearl: "enemy"
    },
    blue_sapphire: { // Saturn
      emerald: "friend", diamond: "friend", hessonite: "friend", cats_eye: "friend",
      yellow_sapphire: "neutral",
      ruby: "enemy", pearl: "enemy", red_coral: "enemy"
    },
    hessonite: { // Rahu
      emerald: "friend", diamond: "friend", blue_sapphire: "friend",
      yellow_sapphire: "neutral", cats_eye: "neutral",
      ruby: "enemy", pearl: "enemy", red_coral: "enemy"
    },
    cats_eye: { // Ketu
      emerald: "friend", diamond: "friend", blue_sapphire: "friend",
      yellow_sapphire: "neutral", hessonite: "neutral",
      ruby: "enemy", pearl: "enemy", red_coral: "enemy"
    }
  };

  const rel = relationshipMatrix[gem1Id]?.[gem2Id] || "neutral";

  if (rel === "friend") {
    return {
      relationship: "Friendly",
      status: "success",
      desc: "These gemstones have harmonious planetary lords and can be safely worn together to amplify benefits."
    };
  } else if (rel === "neutral") {
    return {
      relationship: "Neutral",
      status: "info",
      desc: "These gemstones have neutral relationships. They can be worn together if recommended for your chart, but won't actively amplify each other."
    };
  } else {
    return {
      relationship: "Enemy / Incompatible",
      status: "error",
      desc: "CRITICAL: These gemstones represent opposing planetary energies (e.g., Sun vs. Saturn, or Mars vs. Mercury). Wearing them together may cause stress, instability, or negative life events."
    };
  }
}

export { ZODIAC_SIGNS };
