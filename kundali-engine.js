/**
 * CELESTIAL DIVYANSH — OFFLINE VEDIC ASTRONOMY ENGINE (Sidereal / Lahiri)
 * Zero external dependencies. Separated from UI for independent testing.
 */
(function (global) {
  'use strict';

  const DEG2RAD = Math.PI / 180;
  const RAD2DEG = 180 / Math.PI;

  const SIGNS = [
    { id: 1, name: 'Aries', sanskrit: 'Mesha', lord: 'Mars', element: 'Fire' },
    { id: 2, name: 'Taurus', sanskrit: 'Vrishabha', lord: 'Venus', element: 'Earth' },
    { id: 3, name: 'Gemini', sanskrit: 'Mithuna', lord: 'Mercury', element: 'Air' },
    { id: 4, name: 'Cancer', sanskrit: 'Karka', lord: 'Moon', element: 'Water' },
    { id: 5, name: 'Leo', sanskrit: 'Simha', lord: 'Sun', element: 'Fire' },
    { id: 6, name: 'Virgo', sanskrit: 'Kanya', lord: 'Mercury', element: 'Earth' },
    { id: 7, name: 'Libra', sanskrit: 'Tula', lord: 'Venus', element: 'Air' },
    { id: 8, name: 'Scorpio', sanskrit: 'Vrishchika', lord: 'Mars', element: 'Water' },
    { id: 9, name: 'Sagittarius', sanskrit: 'Dhanu', lord: 'Jupiter', element: 'Fire' },
    { id: 10, name: 'Capricorn', sanskrit: 'Makara', lord: 'Saturn', element: 'Earth' },
    { id: 11, name: 'Aquarius', sanskrit: 'Kumbha', lord: 'Saturn', element: 'Air' },
    { id: 12, name: 'Pisces', sanskrit: 'Meena', lord: 'Jupiter', element: 'Water' }
  ];

  const NAKSHATRAS = [
    { id: 1, name: 'Ashwini', lord: 'Ketu' },
    { id: 2, name: 'Bharani', lord: 'Venus' },
    { id: 3, name: 'Krittika', lord: 'Sun' },
    { id: 4, name: 'Rohini', lord: 'Moon' },
    { id: 5, name: 'Mrigashira', lord: 'Mars' },
    { id: 6, name: 'Ardra', lord: 'Rahu' },
    { id: 7, name: 'Punarvasu', lord: 'Jupiter' },
    { id: 8, name: 'Pushya', lord: 'Saturn' },
    { id: 9, name: 'Ashlesha', lord: 'Mercury' },
    { id: 10, name: 'Magha', lord: 'Ketu' },
    { id: 11, name: 'Purva Phalguni', lord: 'Venus' },
    { id: 12, name: 'Uttara Phalguni', lord: 'Sun' },
    { id: 13, name: 'Hasta', lord: 'Moon' },
    { id: 14, name: 'Chitra', lord: 'Mars' },
    { id: 15, name: 'Swati', lord: 'Rahu' },
    { id: 16, name: 'Vishakha', lord: 'Jupiter' },
    { id: 17, name: 'Anuradha', lord: 'Saturn' },
    { id: 18, name: 'Jyeshtha', lord: 'Mercury' },
    { id: 19, name: 'Mula', lord: 'Ketu' },
    { id: 20, name: 'Purva Ashadha', lord: 'Venus' },
    { id: 21, name: 'Uttara Ashadha', lord: 'Sun' },
    { id: 22, name: 'Shravana', lord: 'Moon' },
    { id: 23, name: 'Dhanishta', lord: 'Mars' },
    { id: 24, name: 'Shatabhisha', lord: 'Rahu' },
    { id: 25, name: 'Purva Bhadrapada', lord: 'Jupiter' },
    { id: 26, name: 'Uttara Bhadrapada', lord: 'Saturn' },
    { id: 27, name: 'Revati', lord: 'Mercury' }
  ];

  const VIMSHOTTARI_ORDER = [
    { lord: 'Ketu', years: 7 },
    { lord: 'Venus', years: 20 },
    { lord: 'Sun', years: 6 },
    { lord: 'Moon', years: 10 },
    { lord: 'Mars', years: 7 },
    { lord: 'Rahu', years: 18 },
    { lord: 'Jupiter', years: 16 },
    { lord: 'Saturn', years: 19 },
    { lord: 'Mercury', years: 17 }
  ];

  // Major Indian Cities with accurate Latitude & Longitude
  const INDIAN_CITIES = [
    { name: 'New Delhi', state: 'Delhi', lat: 28.6139, lon: 77.2090 },
    { name: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lon: 72.8777 },
    { name: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lon: 77.5946 },
    { name: 'Hyderabad', state: 'Telangana', lat: 17.3850, lon: 78.4867 },
    { name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lon: 80.2707 },
    { name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lon: 88.3639 },
    { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lon: 73.8567 },
    { name: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lon: 72.5714 },
    { name: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lon: 75.7873 },
    { name: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lon: 80.9462 },
    { name: 'Kanpur', state: 'Uttar Pradesh', lat: 26.4499, lon: 80.3319 },
    { name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lon: 82.9739 },
    { name: 'Prayagraj', state: 'Uttar Pradesh', lat: 25.4358, lon: 81.8463 },
    { name: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lon: 78.0081 },
    { name: 'Noida', state: 'Uttar Pradesh', lat: 28.5355, lon: 77.3910 },
    { name: 'Ghaziabad', state: 'Uttar Pradesh', lat: 28.6692, lon: 77.4538 },
    { name: 'Meerut', state: 'Uttar Pradesh', lat: 28.9845, lon: 77.7064 },
    { name: 'Gorakhpur', state: 'Uttar Pradesh', lat: 26.7606, lon: 83.3732 },
    { name: 'Ayodhya', state: 'Uttar Pradesh', lat: 26.7922, lon: 82.1998 },
    { name: 'Surat', state: 'Gujarat', lat: 21.1702, lon: 72.8311 },
    { name: 'Vadodara', state: 'Gujarat', lat: 22.3072, lon: 73.1812 },
    { name: 'Rajkot', state: 'Gujarat', lat: 22.3039, lon: 70.8022 },
    { name: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lon: 79.0882 },
    { name: 'Nashik', state: 'Maharashtra', lat: 19.9975, lon: 73.7898 },
    { name: 'Thane', state: 'Maharashtra', lat: 19.2183, lon: 72.9781 },
    { name: 'Indore', state: 'Madhya Pradesh', lat: 22.7196, lon: 75.8577 },
    { name: 'Bhopal', state: 'Madhya Pradesh', lat: 23.2599, lon: 77.4126 },
    { name: 'Gwalior', state: 'Madhya Pradesh', lat: 26.2183, lon: 78.1828 },
    { name: 'Jabalpur', state: 'Madhya Pradesh', lat: 23.1815, lon: 79.9864 },
    { name: 'Ujjain', state: 'Madhya Pradesh', lat: 23.1765, lon: 75.7885 },
    { name: 'Patna', state: 'Bihar', lat: 25.5941, lon: 85.1376 },
    { name: 'Gaya', state: 'Bihar', lat: 24.7914, lon: 85.0002 },
    { name: 'Ranchi', state: 'Jharkhand', lat: 23.3441, lon: 85.3096 },
    { name: 'Jamshedpur', state: 'Jharkhand', lat: 22.8046, lon: 86.2029 },
    { name: 'Bhubaneswar', state: 'Odisha', lat: 20.2961, lon: 85.8245 },
    { name: 'Cuttack', state: 'Odisha', lat: 20.4625, lon: 85.8830 },
    { name: 'Puri', state: 'Odisha', lat: 19.8135, lon: 85.8312 },
    { name: 'Chandigarh', state: 'Chandigarh', lat: 30.7333, lon: 76.7794 },
    { name: 'Amritsar', state: 'Punjab', lat: 31.6340, lon: 74.8723 },
    { name: 'Ludhiana', state: 'Punjab', lat: 30.9010, lon: 75.8573 },
    { name: 'Jalandhar', state: 'Punjab', lat: 31.3260, lon: 75.5762 },
    { name: 'Gurugram', state: 'Haryana', lat: 28.4595, lon: 77.0266 },
    { name: 'Faridabad', state: 'Haryana', lat: 28.4089, lon: 77.3178 },
    { name: 'Dehradun', state: 'Uttarakhand', lat: 30.3165, lon: 78.0322 },
    { name: 'Haridwar', state: 'Uttarakhand', lat: 29.9457, lon: 78.1642 },
    { name: 'Shimla', state: 'Himachal Pradesh', lat: 31.1048, lon: 77.1734 },
    { name: 'Srinagar', state: 'Jammu & Kashmir', lat: 34.0837, lon: 74.7973 },
    { name: 'Jammu', state: 'Jammu & Kashmir', lat: 32.7266, lon: 74.8570 },
    { name: 'Jodhpur', state: 'Rajasthan', lat: 26.2389, lon: 73.0243 },
    { name: 'Udaipur', state: 'Rajasthan', lat: 24.5854, lon: 73.7125 },
    { name: 'Kota', state: 'Rajasthan', lat: 25.2138, lon: 75.8648 },
    { name: 'Ajmer', state: 'Rajasthan', lat: 26.4499, lon: 74.6399 },
    { name: 'Kochi', state: 'Kerala', lat: 9.9312, lon: 76.2673 },
    { name: 'Thiruvananthapuram', state: 'Kerala', lat: 8.5241, lon: 76.9366 },
    { name: 'Kozhikode', state: 'Kerala', lat: 11.2588, lon: 75.7804 },
    { name: 'Coimbatore', state: 'Tamil Nadu', lat: 11.0168, lon: 76.9558 },
    { name: 'Madurai', state: 'Tamil Nadu', lat: 9.9252, lon: 78.1198 },
    { name: 'Mysuru', state: 'Karnataka', lat: 12.2958, lon: 76.6394 },
    { name: 'Mangaluru', state: 'Karnataka', lat: 12.9141, lon: 74.8560 },
    { name: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.6868, lon: 83.2185 },
    { name: 'Vijayawada', state: 'Andhra Pradesh', lat: 16.5062, lon: 80.6480 },
    { name: 'Tirupati', state: 'Andhra Pradesh', lat: 13.6288, lon: 79.4192 },
    { name: 'Guwahati', state: 'Assam', lat: 26.1445, lon: 91.7362 },
    { name: 'Shillong', state: 'Meghalaya', lat: 25.5788, lon: 91.8933 },
    { name: 'Raipur', state: 'Chhattisgarh', lat: 21.2514, lon: 81.6296 },
    { name: 'Panaji', state: 'Goa', lat: 15.4909, lon: 73.8278 }
  ];

  // --- UTILITY FUNCTIONS ---
  function norm360(deg) {
    let d = deg % 360;
    return d < 0 ? d + 360 : d;
  }

  function toDMS(deg) {
    const d = Math.floor(deg);
    const mFloat = (deg - d) * 60;
    const m = Math.floor(mFloat);
    const s = Math.round((mFloat - m) * 60);
    if (s === 60) return `${d}° ${m + 1}' 00"`;
    return `${d}° ${String(m).padStart(2, '0')}' ${String(s).padStart(2, '0')}"`;
  }

  // Historical IST offset (India used War Time UTC+6:30 from 1 Sep 1942 to 15 Oct 1945)
  function getIndiaTimezoneOffset(year, month, day) {
    const dateVal = year * 10000 + month * 100 + day;
    if (dateVal >= 19420901 && dateVal <= 19451015) return 6.5;
    return 5.5; // Standard IST UTC+5:30
  }

  function findCity(cityQuery) {
    if (!cityQuery) return null;
    const q = cityQuery.toLowerCase().split(',')[0].trim();
    return INDIAN_CITIES.find(c => c.name.toLowerCase() === q) ||
           INDIAN_CITIES.find(c => c.name.toLowerCase().includes(q));
  }

  function validateInput(data) {
    if (!data.name || data.name.length < 2) return { valid: false, error: 'Please enter a valid full name.' };
    const dobMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(data.dob);
    if (!dobMatch) return { valid: false, error: 'Date of Birth must be in DD/MM/YYYY format.' };
    const day = parseInt(dobMatch[1], 10), month = parseInt(dobMatch[2], 10), year = parseInt(dobMatch[3], 10);
    const testDate = new Date(year, month - 1, day);
    if (year < 1900 || year > 2100 || testDate.getFullYear() !== year || testDate.getMonth() !== month - 1 || testDate.getDate() !== day) {
      return { valid: false, error: 'Please enter a valid calendar date between 1900 and 2100.' };
    }
    const timeMatch = /^(\d{1,2}):(\d{2})$/.exec(data.time);
    if (!timeMatch) return { valid: false, error: 'Birth Time must be in HH:MM format.' };
    let h = parseInt(timeMatch[1], 10), m = parseInt(timeMatch[2], 10);
    if (m < 0 || m > 59) return { valid: false, error: 'Minutes must be between 00 and 59.' };
    if (data.ampm === '24H') {
      if (h < 0 || h > 23) return { valid: false, error: 'For 24-hour format, hours must be 00–23.' };
    } else {
      if (h < 1 || h > 12) return { valid: false, error: 'For AM/PM format, hours must be 01–12.' };
    }
    const cityObj = findCity(data.city);
    if (!cityObj) return { valid: false, error: 'Please select a valid Indian city from the list.' };

    return { valid: true, day, month, year, hour: h, minute: m, cityObj };
  }

  // --- JULIAN DAY & LAHIRI AYANAMSA ---
  function getJulianDay(year, month, day, utHours) {
    let y = year, m = month;
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + (utHours / 24.0) + B - 1524.5;
  }

  function getLahiriAyanamsa(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    // Chitrapaksha / Lahiri Ayanamsa calibrated to J2000.0 (23° 51' 11")
    return 23.85305556 + 1.396042 * T + 0.000308 * T * T;
  }

  // --- KEPLER SOLVER & ORBITAL ELEMENTS (Meeus / Standish J2000) ---
  function solveKepler(Mdeg, e) {
    const M = norm360(Mdeg) * DEG2RAD;
    let E = M + e * Math.sin(M);
    for (let i = 0; i < 8; i++) {
      const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
      E -= dE;
      if (Math.abs(dE) < 1e-8) break;
    }
    return E;
  }

  // Orbital elements at J2000.0 [a, e, i, L, wbar, Omega] + rates per Julian century
  const ELEMENTS = {
    Earth:   [1.00000011, 0.01671022, 0.00005, 100.46435, 102.94719, -11.26064,
              -0.00000005, -0.00003804, -0.0130546, 35999.3724498, 0.32327364, 0.0],
    Mercury: [0.38709893, 0.20563069, 7.00487, 252.25084, 77.45645, 48.33167,
              0.00000066, 0.00002527, -0.00594749, 149472.67411175, 0.16047689, -0.12534081],
    Venus:   [0.72333199, 0.00677323, 3.39471, 181.97973, 131.53298, 76.68069,
              0.00000092, -0.00004938, -0.0007889, 58517.81538729, 0.00268329, -0.27769418],
    Mars:    [1.52366231, 0.09341233, 1.85061, 355.45332, 336.04084, 49.57854,
              -0.00007221, 0.00011902, -0.00813131, 19140.30268499, 0.44441088, -0.29257343],
    Jupiter: [5.20336301, 0.04839266, 1.30530, 34.40438, 14.75385, 100.55615,
              0.00060737, -0.00012880, -0.00183714, 3034.74612775, 0.21252668, 0.20469106],
    Saturn:  [9.53707032, 0.05415060, 2.48446, 49.94432, 92.43194, 113.71504,
              -0.00301530, -0.00036762, 0.00193609, 1222.49362201, -0.41897216, -0.28867794]
  };

  function getHelioXYZ(planet, T) {
    const el = ELEMENTS[planet];
    const a = el[0] + el[6] * T;
    const e = el[1] + el[7] * T;
    const inc = (el[2] + el[8] * T) * DEG2RAD;
    const L = norm360(el[3] + el[9] * T);
    const wbar = norm360(el[4] + el[10] * T);
    const O = norm360(el[5] + el[11] * T) * DEG2RAD;
    const w = (wbar - O * RAD2DEG) * DEG2RAD;
    const M = norm360(L - wbar);
    const E = solveKepler(M, e);

    const xv = a * (Math.cos(E) - e);
    const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
    const v = Math.atan2(yv, xv);
    const r = Math.sqrt(xv * xv + yv * yv);

    const x = r * (Math.cos(O) * Math.cos(v + w) - Math.sin(O) * Math.sin(v + w) * Math.cos(inc));
    const y = r * (Math.sin(O) * Math.cos(v + w) + Math.cos(O) * Math.sin(v + w) * Math.cos(inc));
    const z = r * (Math.sin(v + w) * Math.sin(inc));
    return { x, y, z };
  }

  function getTropicalLongitudes(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const earth = getHelioXYZ('Earth', T);

    // 1. Sun (High accuracy solar longitude)
    const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
    const Msun = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T) * DEG2RAD;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Msun) +
              (0.019993 - 0.000101 * T) * Math.sin(2 * Msun) +
              0.000289 * Math.sin(3 * Msun);
    const omega = (125.04 - 1934.136 * T) * DEG2RAD;
    const sunLon = norm360(L0 + C - 0.00569 - 0.00478 * Math.sin(omega));

    // 2. Moon (Meeus periodic terms)
    const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
    const D  = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T) * DEG2RAD;
    const M  = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T) * DEG2RAD;
    const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T) * DEG2RAD;
    const F  = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T) * DEG2RAD;

    const moonCorr =
      6.288774 * Math.sin(Mp) +
      1.274027 * Math.sin(2 * D - Mp) +
      0.658314 * Math.sin(2 * D) +
      0.213618 * Math.sin(2 * Mp) -
      0.185116 * Math.sin(M) -
      0.114332 * Math.sin(2 * F) +
      0.058793 * Math.sin(2 * D - 2 * Mp) +
      0.057066 * Math.sin(2 * D - M - Mp) +
      0.053322 * Math.sin(2 * D + Mp) +
      0.045758 * Math.sin(2 * D - M) -
      0.040923 * Math.sin(M - Mp) -
      0.034720 * Math.sin(D) -
      0.030383 * Math.sin(M + Mp) +
      0.015327 * Math.sin(2 * D - 2 * F) -
      0.012528 * Math.sin(Mp + 2 * F) +
      0.010980 * Math.sin(Mp - 2 * F);
    const moonLon = norm360(Lp + moonCorr);

    // 3. Geocentric planets
    const geoLon = (name) => {
      const p = getHelioXYZ(name, T);
      return norm360(Math.atan2(p.y - earth.y, p.x - earth.x) * RAD2DEG);
    };

    // 4. Mean Lunar Node (Rahu) & Ketu
    const rahuLon = norm360(125.04452 - 1934.136261 * T + 0.0020708 * T * T);
    const ketuLon = norm360(rahuLon + 180);

    return {
      Sun: sunLon,
      Moon: moonLon,
      Mars: geoLon('Mars'),
      Mercury: geoLon('Mercury'),
      Jupiter: geoLon('Jupiter'),
      Venus: geoLon('Venus'),
      Saturn: geoLon('Saturn'),
      Rahu: rahuLon,
      Ketu: ketuLon
    };
  }

  function getAscendantSidereal(jd, latDeg, lonDeg, ayanamsa) {
    const T = (jd - 2451545.0) / 36525.0;
    const gmst = norm360(280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T);
    const lst = norm360(gmst + lonDeg) * DEG2RAD;
    const eps = (23.439291 - 0.0130042 * T) * DEG2RAD;
    const phi = latDeg * DEG2RAD;

    const y = Math.cos(lst);
    const x = -(Math.sin(lst) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps));
    const tropAsc = norm360(Math.atan2(y, x) * RAD2DEG);
    return norm360(tropAsc - ayanamsa);
  }

  // --- VEDIC CALCULATIONS ---
  function getNakshatraInfo(sidLon) {
    const arc = 360 / 27; // 13.333333°
    const idx = Math.floor(sidLon / arc);
    const degInNak = sidLon - idx * arc;
    const pada = Math.floor(degInNak / (arc / 4)) + 1;
    const nak = NAKSHATRAS[idx % 27];

    // KP Sub-Lord calculation
    const startIdx = VIMSHOTTARI_ORDER.findIndex(v => v.lord === nak.lord);
    let acc = 0;
    let subLord = nak.lord;
    for (let i = 0; i < 9; i++) {
      const item = VIMSHOTTARI_ORDER[(startIdx + i) % 9];
      const span = arc * (item.years / 120);
      if (degInNak <= acc + span + 1e-9) {
        subLord = item.lord;
        break;
      }
      acc += span;
    }

    return {
      index: idx,
      name: nak.name,
      lord: nak.lord,
      pada,
      subLord,
      fractionElapsed: degInNak / arc
    };
  }

  function getNavamshaSign(sidLon) {
    const signIdx = Math.floor(sidLon / 30); // 0..11
    const degInSign = sidLon % 30;
    const navPada = Math.floor(degInSign / (30 / 9)); // 0..8
    // Fire (0,4,8) -> Aries(0); Earth (1,5,9) -> Cap(9); Air (2,6,10) -> Lib(6); Water (3,7,11) -> Can(3)
    const startMap = [0, 9, 6, 3];
    const startSign = startMap[signIdx % 4];
    return ((startSign + navPada) % 12) + 1; // 1..12
  }

  function getPlanetaryStatus(name, sidLon, sunLon, d1Sign, d9Sign, isRetro) {
    const flags = [];
    const EXALT = { Sun: 1, Moon: 2, Mars: 10, Mercury: 6, Jupiter: 4, Venus: 12, Saturn: 7, Rahu: 2, Ketu: 8 };
    const DEBIL = { Sun: 7, Moon: 8, Mars: 4, Mercury: 12, Jupiter: 10, Venus: 6, Saturn: 1, Rahu: 8, Ketu: 2 };
    if (EXALT[name] === d1Sign) flags.push('Exalted');
    if (DEBIL[name] === d1Sign) flags.push('Debilitated');

    // Combustion (planet-specific thresholds)
    if (name !== 'Sun' && name !== 'Rahu' && name !== 'Ketu') {
      let diff = Math.abs(sidLon - sunLon);
      if (diff > 180) diff = 360 - diff;
      const orb = {
        Moon: 12, Mars: 17,
        Mercury: isRetro ? 12 : 14,
        Jupiter: 11,
        Venus: isRetro ? 8 : 10,
        Saturn: 15
      }[name];
      if (diff <= orb) flags.push('Combust');
    }

    if (d1Sign === d9Sign) flags.push('Vargottama');
    if (isRetro) flags.push('Retrograde');
    return flags;
  }

  function getParashariAspects(grahas, lagnaSign) {
    const RULES = {
      Sun: [7], Moon: [7], Mars: [4, 7, 8], Mercury: [7],
      Jupiter: [5, 7, 9], Venus: [7], Saturn: [3, 7, 10],
      Rahu: [5, 7, 9], Ketu: []
    };
    const aspects = [];
    grahas.forEach(g => {
      (RULES[g.name] || []).forEach(asp => {
        const targetHouse = ((g.house - 1 + asp - 1) % 12) + 1;
        const targetSignId = ((lagnaSign - 1 + targetHouse - 1) % 12) + 1;
        aspects.push({
          planet: g.name,
          fromHouse: g.house,
          aspectType: `${asp}${asp === 3 ? 'rd' : 'th'} Aspect`,
          targetHouse,
          targetSign: SIGNS[targetSignId - 1].name
        });
      });
    });
    return aspects;
  }

  function calculateVimshottari(birthDateObj, moonNak) {
    const MS_PER_YEAR = 365.2425 * 24 * 3600 * 1000;
    const startIdx = VIMSHOTTARI_ORDER.findIndex(v => v.lord === moonNak.lord);
    const balanceFraction = 1 - moonNak.fractionElapsed;

    const mahadashas = [];
    let cursorMs = birthDateObj.getTime();

    for (let i = 0; i < 9; i++) {
      const item = VIMSHOTTARI_ORDER[(startIdx + i) % 9];
      const durYears = i === 0 ? item.years * balanceFraction : item.years;
      const startMs = cursorMs;
      const endMs = startMs + durYears * MS_PER_YEAR;

      // Sub-periods (Antardashas)
      const antardashas = [];
      let adCursor = i === 0 ? (endMs - item.years * MS_PER_YEAR) : startMs;
      const mdIdx = VIMSHOTTARI_ORDER.findIndex(v => v.lord === item.lord);
      for (let j = 0; j < 9; j++) {
        const adItem = VIMSHOTTARI_ORDER[(mdIdx + j) % 9];
        const adYears = (item.years * adItem.years) / 120;
        const adStart = adCursor;
        const adEnd = adStart + adYears * MS_PER_YEAR;
        if (adEnd > birthDateObj.getTime()) {
          antardashas.push({
            lord: adItem.lord,
            start: new Date(Math.max(adStart, birthDateObj.getTime())),
            end: new Date(adEnd),
            fullStart: new Date(adStart),
            years: adYears
          });
        }
        adCursor = adEnd;
      }

      mahadashas.push({
        lord: item.lord,
        start: new Date(startMs),
        end: new Date(endMs),
        years: durYears,
        antardashas
      });
      cursorMs = endMs;
    }

    // Find Current MD, AD, PD
    const now = new Date();
    const nowMs = now.getTime();
    let currentMD = mahadashas.find(m => nowMs >= m.start.getTime() && nowMs <= m.end.getTime()) || mahadashas[0];
    let currentAD = currentMD.antardashas.find(a => nowMs >= a.start.getTime() && nowMs <= a.end.getTime()) || currentMD.antardashas[0];

    // Pratyantardasha inside currentAD
    let currentPD = null;
    if (currentAD) {
      let pdCursor = currentAD.fullStart.getTime();
      const adIdx = VIMSHOTTARI_ORDER.findIndex(v => v.lord === currentAD.lord);
      for (let k = 0; k < 9; k++) {
        const pdItem = VIMSHOTTARI_ORDER[(adIdx + k) % 9];
        const pdYears = (currentAD.years * pdItem.years) / 120;
        const pdEnd = pdCursor + pdYears * MS_PER_YEAR;
        if (nowMs >= pdCursor && nowMs <= pdEnd) {
          currentPD = { lord: pdItem.lord, start: new Date(pdCursor), end: new Date(pdEnd) };
          break;
        }
        pdCursor = pdEnd;
      }
    }

    return { mahadashas, currentMD, currentAD, currentPD };
  }

  function calculateSadeSati(natalMoonSignId) {
    const now = new Date();
    const utNow = now.getUTCHours() + now.getUTCMinutes() / 60;
    const jdNow = getJulianDay(now.getUTCFullYear(), now.getUTCMonth() + 1, now.getUTCDate(), utNow);
    const ayanNow = getLahiriAyanamsa(jdNow);
    const tropNow = getTropicalLongitudes(jdNow);
    const saturnSid = norm360(tropNow.Saturn - ayanNow);
    const saturnSignId = Math.floor(saturnSid / 30) + 1;

    const diff = ((saturnSignId - natalMoonSignId) + 12) % 12; // 11 = 12th, 0 = 1st, 1 = 2nd
    let active = false, phase = 'None';
    if (diff === 11) { active = true; phase = 'Rising (1st Phase — 12th from Moon)'; }
    else if (diff === 0) { active = true; phase = 'Peak (2nd Phase — Over Natal Moon)'; }
    else if (diff === 1) { active = true; phase = 'Setting (3rd Phase — 2nd from Moon)'; }

    return {
      active,
      phase,
      saturnTransitSign: SIGNS[saturnSignId - 1].name,
      saturnDegree: toDMS(saturnSid % 30),
      calculatedOn: now.toDateString()
    };
  }

  // --- MASTER CALCULATION FUNCTION ---
  function calculateKundali(input) {
    const v = validateInput(input);
    if (!v.valid) throw new Error(v.error);

    let h24 = v.hour;
    if (input.ampm === 'PM' && h24 !== 12) h24 += 12;
    if (input.ampm === 'AM' && h24 === 12) h24 = 0;

    const tzOffset = getIndiaTimezoneOffset(v.year, v.month, v.day);
    const localHours = h24 + v.minute / 60.0;
    const utHours = localHours - tzOffset;

    const jd = getJulianDay(v.year, v.month, v.day, utHours);
    const ayanamsa = getLahiriAyanamsa(jd);
    const lagnaLon = getAscendantSidereal(jd, v.cityObj.lat, v.cityObj.lon, ayanamsa);
    const lagnaSignId = Math.floor(lagnaLon / 30) + 1;
    const lagnaNak = getNakshatraInfo(lagnaLon);

    const trop = getTropicalLongitudes(jd);
    const tropPrev = getTropicalLongitudes(jd - 0.05);
    const tropNext = getTropicalLongitudes(jd + 0.05);

    const sunSid = norm360(trop.Sun - ayanamsa);
    const planetNames = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

    const grahas = planetNames.map(name => {
      const sidLon = norm360(trop[name] - ayanamsa);
      const signId = Math.floor(sidLon / 30) + 1;
      const degInSign = sidLon % 30;
      const d1House = ((signId - lagnaSignId + 12) % 12) + 1;
      const d9SignId = getNavamshaSign(sidLon);
      const d9LagnaSignId = getNavamshaSign(lagnaLon);
      const d9House = ((d9SignId - d9LagnaSignId + 12) % 12) + 1;

      // Bhava Chalit (Equal Bhava Midpoint: House 1 = Lagna ± 15°)
      const relDeg = norm360(sidLon - (lagnaLon - 15));
      const chalitHouse = Math.floor(relDeg / 30) + 1;

      // Retrograde check
      let isRetro = false;
      if (name === 'Rahu' || name === 'Ketu') {
        isRetro = true;
      } else if (name !== 'Sun' && name !== 'Moon') {
        let delta = tropNext[name] - tropPrev[name];
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        isRetro = delta < 0;
      }

      const nak = getNakshatraInfo(sidLon);
      const status = getPlanetaryStatus(name, sidLon, sunSid, signId, d9SignId, isRetro);

      return {
        name,
        sidLon,
        signId,
        signName: SIGNS[signId - 1].name,
        signLord: SIGNS[signId - 1].lord,
        degInSign,
        degFormatted: toDMS(degInSign),
        house: d1House,
        d9SignId,
        d9SignName: SIGNS[d9SignId - 1].name,
        d9House,
        chalitHouse,
        nakshatra: nak.name,
        pada: nak.pada,
        nakLord: nak.lord,
        kpSubLord: nak.subLord,
        isRetro,
        status
      };
    });

    // Seven Chara Karakas (Exclude Rahu & Ketu, sort descending by degInSign)
    const karakaLabels = [
      { code: 'AK', title: 'Atmakaraka' },
      { code: 'AmK', title: 'Amatyakaraka' },
      { code: 'BK', title: 'Bhratrikaraka' },
      { code: 'MK', title: 'Matrukaraka' },
      { code: 'PK', title: 'Putrakaraka' },
      { code: 'GK', title: 'Gnatikaraka' },
      { code: 'DK', title: 'Darakaraka' }
    ];
    const eligible = grahas.filter(g => g.name !== 'Rahu' && g.name !== 'Ketu')
                           .slice()
                           .sort((a, b) => b.degInSign - a.degInSign);
    const charaKarakas = eligible.map((g, idx) => ({
      ...karakaLabels[idx],
      planet: g.name,
      degree: g.degFormatted,
      sign: g.signName
    }));

    const moon = grahas.find(g => g.name === 'Moon');
    const moonNak = getNakshatraInfo(moon.sidLon);
    const birthDateObj = new Date(v.year, v.month - 1, v.day, h24, v.minute);
    const dasha = calculateVimshottari(birthDateObj, moonNak);
    const sadeSati = calculateSadeSati(moon.signId);
    const aspects = getParashariAspects(grahas, lagnaSignId);

    return {
      meta: {
        name: input.name,
        gender: input.gender,
        dob: input.dob,
        time: `${input.time} ${input.ampm === '24H' ? '(24H)' : input.ampm}`,
        city: `${v.cityObj.name}, ${v.cityObj.state}`,
        lat: v.cityObj.lat,
        lon: v.cityObj.lon,
        tzOffset,
        ayanamsa: toDMS(ayanamsa)
      },
      summary: {
        lagnaSignId,
        lagnaSign: SIGNS[lagnaSignId - 1].name,
        lagnaDeg: toDMS(lagnaLon % 30),
        lagnaLord: SIGNS[lagnaSignId - 1].lord,
        lagnaNak: lagnaNak.name,
        lagnaSubLord: lagnaNak.subLord,
        d9LagnaSignId: getNavamshaSign(lagnaLon),
        moonSignId: moon.signId,
        moonSign: moon.signName,
        moonLord: moon.signLord,
        janmaNakshatra: moon.nakshatra,
        nakshatraPada: moon.pada,
        nakshatraLord: moon.nakLord
      },
      grahas,
      charaKarakas,
      aspects,
      dasha,
      sadeSati
    };
  }

  // Built-in console test runner
  function runTests() {
    const sample = calculateKundali({
      name: 'Test Native',
      gender: 'Male',
      dob: '15/08/1947',
      time: '00:00',
      ampm: '24H',
      city: 'New Delhi'
    });
    console.table(sample.grahas.map(g => ({
      Planet: g.name, Sign: g.signName, Deg: g.degFormatted, House: g.house,
      D9: g.d9SignName, Chalit: g.chalitHouse, Nak: `${g.nakshatra} P${g.pada}`, Sub: g.kpSubLord, Retro: g.isRetro
    })));
    console.log('Lagna:', sample.summary.lagnaSign, sample.summary.lagnaDeg, '| Ayanamsa:', sample.meta.ayanamsa);
    return sample;
  }

  global.KundaliEngine = {
    INDIAN_CITIES,
    SIGNS,
    validateInput,
    calculateKundali,
    runTests
  };
})(window);