const { useState, useEffect, useMemo, useRef, useCallback } = React;
const RC: any = (window as any).Recharts;
const { ResponsiveContainer, ComposedChart, AreaChart, Area, Bar, Line, LineChart, XAxis, YAxis, Tooltip, CartesianGrid, Legend } = RC;

/* ---------- icons (Lucide-style paths, inlined) ---------- */
const ICONS: Record<string, string[]> = {
  dashboard: ['M3 3h7v9H3z', 'M14 3h7v5h-7z', 'M14 12h7v9h-7z', 'M3 16h7v5H3z'],
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  bell: ['M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9', 'M10.3 21a1.94 1.94 0 0 0 3.4 0'],
  sun: ['M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0z', 'M12 2v2', 'M12 20v2', 'M4.93 4.93l1.41 1.41', 'M17.66 17.66l1.41 1.41', 'M2 12h2', 'M20 12h2', 'M6.34 17.66l-1.41 1.41', 'M19.07 4.93l-1.41 1.41'],
  cloud: ['M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z'],
  rain: ['M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2', 'M16 14v6', 'M8 14v6', 'M12 16v6'],
  zap: ['M13 2 3 14h9l-1 8 10-12h-9l1-8z'],
  thermo: ['M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z'],
  drops: ['M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z', 'M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97'],
  wind: ['M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2', 'M9.6 4.6A2 2 0 1 1 11 8H2', 'M12.6 19.4A2 2 0 1 0 14 16H2'],
  leaf: ['M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z', 'M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12'],
  pin: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z', 'M9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0z'],
  mic: ['M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z', 'M19 10v2a7 7 0 0 1-14 0v-2', 'M12 19v3'],
  send: ['m22 2-7 20-4-9-9-4Z', 'M22 2 11 13'],
  check: ['M20 6 9 17l-5-5'],
  x: ['M18 6 6 18', 'M6 6l12 12'],
  sliders: ['M4 21v-7', 'M4 10V3', 'M12 21v-9', 'M12 8V3', 'M20 21v-5', 'M20 12V3', 'M1 14h6', 'M9 8h6', 'M17 16h6'],
  chat: ['M7.9 20A9 9 0 1 0 4 16.1L2 22Z'],
  trend: ['M3 3v18h18', 'M7 14l4-4 4 3 5-7'],
  warn: ['m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3', 'M12 9v4', 'M12 17h.01'],
  sunrise: ['M12 2v8', 'M4.93 10.93l1.41 1.41', 'M2 18h2', 'M20 18h2', 'M19.07 10.93l-1.41 1.41', 'M22 22H2', 'M8 6l4-4 4 4', 'M16 18a4 4 0 0 0-8 0'],
  sunset: ['M12 10V2', 'M4.93 10.93l1.41 1.41', 'M2 18h2', 'M20 18h2', 'M19.07 10.93l-1.41 1.41', 'M22 22H2', 'M16 6l-4 4-4-4', 'M16 18a4 4 0 0 0-8 0'],
  globe: ['M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0z', 'M2 12h20', 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
  waves: ['M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1', 'M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1', 'M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1'],
  user: ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2', 'M8 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0z'],
  clock: ['M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0z', 'M12 6v6l4 2'],
  info: ['M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0z', 'M12 16v-4', 'M12 8h.01'],
  sparkle: ['m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z'],
  volume: ['M11 5 6 9H2v6h4l5 4V5z', 'M15.5 8.5a5 5 0 0 1 0 7', 'M19 5a10 10 0 0 1 0 14'],
  reset: ['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5'],
};
function Icon({ n, size = 18, className = '', sw = 2 }: any) {
  const p = ICONS[n] || [];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw}
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {p.map((d: string, i: number) => <path key={i} d={d} />)}
    </svg>
  );
}

/* ---------- static data ---------- */
const CROPS = ['Paddy', 'Coconut', 'Banana', 'Sugarcane', 'Tomato', 'Maize', 'Groundnut'];
const STAGES = ['Seedling', 'Vegetative', 'Flowering', 'Fruiting', 'Harvest'];
const RISKS = ['heat', 'drought', 'flood', 'rain', 'wind'];
const RISK_EN: any = { heat: 'Heat stress', drought: 'Drought', flood: 'Flood', rain: 'Heavy rainfall', wind: 'Wind' };
const RISK_ICON: any = { heat: 'thermo', drought: 'sun', flood: 'waves', rain: 'rain', wind: 'wind' };
const LEVELS = ['Low', 'Moderate', 'High', 'Severe'];
const LCOL = ['#16A34A', '#CA8A04', '#EA580C', '#DC2626'];
const LPILL = [
  'bg-green-50 text-green-800 ring-green-600/25', 'bg-yellow-50 text-yellow-900 ring-yellow-600/30',
  'bg-orange-50 text-orange-800 ring-orange-600/25', 'bg-red-50 text-red-800 ring-red-600/25',
];
const TA: Record<string, string> = {
  'Dashboard': 'டாஷ்போர்டு', 'Weather Forecast': 'வானிலை முன்னறிவிப்பு', 'Crop Risk': 'பயிர் ஆபத்து',
  'Crop Advisor': 'பயிர் ஆலோசகர்', 'Climate Insights': 'காலநிலை நுண்ணறிவு', 'Voice Assistant': 'குரல் உதவியாளர்',
  'Settings': 'அமைப்புகள்', 'Good morning': 'காலை வணக்கம்', 'Good afternoon': 'மதிய வணக்கம்', 'Good evening': 'மாலை வணக்கம்',
  'Farmer': 'விவசாயி', 'Understand your weather. Protect your crops. Make smarter decisions.': 'உங்கள் வானிலையைப் புரிந்துகொள்ளுங்கள். பயிர்களைப் பாதுகாருங்கள். சிறந்த முடிவுகளை எடுங்கள்.',
  'Location': 'இடம்', 'Crop': 'பயிர்', 'Growth stage': 'வளர்ச்சி நிலை',
  'Paddy': 'நெல்', 'Coconut': 'தென்னை', 'Banana': 'வாழை', 'Sugarcane': 'கரும்பு', 'Tomato': 'தக்காளி', 'Maize': 'மக்காச்சோளம்', 'Groundnut': 'நிலக்கடலை',
  'Seedling': 'நாற்று', 'Vegetative': 'வளர்ச்சிப் பருவம்', 'Flowering': 'பூக்கும் பருவம்', 'Fruiting': 'காய்க்கும் பருவம்', 'Harvest': 'அறுவடை',
  'Heat stress': 'வெப்ப அழுத்தம்', 'Drought': 'வறட்சி', 'Flood': 'வெள்ளம்', 'Heavy rainfall': 'கனமழை', 'Wind': 'காற்று',
  'Low': 'குறைவு', 'Moderate': 'மிதமான', 'High': 'அதிகம்', 'Severe': 'கடுமை', 'Medium': 'நடுத்தரம்',
  'Weather Today': 'இன்றைய வானிலை', 'Temperature': 'வெப்பநிலை', 'Humidity': 'ஈரப்பதம்', 'Rainfall probability': 'மழை வாய்ப்பு',
  'Crop Risk Score': 'பயிர் ஆபத்து மதிப்பெண்', 'Smart Alerts': 'ஸ்மார்ட் எச்சரிக்கைகள்', 'Recommended Actions': 'பரிந்துரைக்கப்பட்ட செயல்கள்',
  'Demo data': 'மாதிரி தரவு', 'Save': 'சேமி', 'Generate Crop Advice': 'பயிர் ஆலோசனையை உருவாக்கு', 'Ask AI Follow-up': 'AI-யிடம் மேலும் கேளுங்கள்',
  'Talk to ClimateCrop AI': 'ClimateCrop AI-யிடம் பேசுங்கள்', 'Ask about weather, crop risks, or what you should do next.': 'வானிலை, பயிர் ஆபத்துகள் அல்லது அடுத்து என்ன செய்வது என்று கேளுங்கள்.',
  'Current Situation': 'தற்போதைய நிலை', 'Potential Impact': 'சாத்தியமான பாதிப்பு', 'Priority': 'முன்னுரிமை', 'Best Time to Act': 'செயல்பட சிறந்த நேரம்',
  'Notifications': 'அறிவிப்புகள்', 'Farm Settings': 'பண்ணை அமைப்புகள்', 'Farmer name': 'விவசாயி பெயர்', 'Preferred language': 'விருப்ப மொழி',
  'Farm size (optional)': 'பண்ணை அளவு (விருப்பம்)', 'Primary crop': 'முக்கிய பயிர்', 'Climate Event Intelligence': 'காலநிலை நிகழ்வு நுண்ணறிவு',
  'Understand the event': 'நிகழ்வைப் புரிந்துகொள்ளுங்கள்', 'Sunrise': 'சூரிய உதயம்', 'Sunset': 'சூரிய அஸ்தமனம்', 'Today': 'இன்று', 'Mark all read': 'அனைத்தையும் படித்ததாக குறி',
  'Crop Risk Breakdown': 'பயிர் ஆபத்து விவரம்', '7-Day Forecast': '7 நாள் முன்னறிவிப்பு', 'Wind speed': 'காற்றின் வேகம்', 'All': 'அனைத்தும்',
};
const COND_EN: any = { heat: 'Hot', sunny: 'Sunny', cloudy: 'Cloudy', rain: 'Rain', thunder: 'Thunderstorm' };
const COND_TA: any = { heat: 'வெப்பம்', sunny: 'வெயில்', cloudy: 'மேகமூட்டம்', rain: 'மழை', thunder: 'இடியுடன் மழை' };

const LOC: Record<string, { t: number; rf: number }> = {
  'Coimbatore, Tamil Nadu': { t: 0, rf: 1 },
  'Chennai, Tamil Nadu': { t: 1, rf: 1.3 },
  'Madurai, Tamil Nadu': { t: 2, rf: 0.8 },
  'Thanjavur, Tamil Nadu': { t: 0, rf: 1.25 },
  'Tiruchirappalli, Tamil Nadu': { t: 1, rf: 1 },
  'Salem, Tamil Nadu': { t: 0, rf: 0.85 },
  'Erode, Tamil Nadu': { t: 1, rf: 0.8 },
  'Tirunelveli, Tamil Nadu': { t: 1, rf: 0.9 },
  'Udhagamandalam (Ooty), Tamil Nadu': { t: -12, rf: 1.2 },
};
const BASE = [
  { c: 'heat', hi: 34, lo: 23, rain: 2, prob: 40, hum: 68, wind: 14 },
  { c: 'cloudy', hi: 33, lo: 23, rain: 6, prob: 55, hum: 72, wind: 16 },
  { c: 'rain', hi: 31, lo: 22, rain: 24, prob: 80, hum: 82, wind: 20 },
  { c: 'thunder', hi: 29, lo: 22, rain: 38, prob: 90, hum: 88, wind: 28 },
  { c: 'rain', hi: 30, lo: 22, rain: 18, prob: 70, hum: 80, wind: 18 },
  { c: 'cloudy', hi: 32, lo: 22, rain: 5, prob: 35, hum: 70, wind: 14 },
  { c: 'sunny', hi: 34, lo: 23, rain: 0, prob: 15, hum: 62, wind: 12 },
];
const clamp = (n: number, a = 0, b = 100) => Math.max(a, Math.min(b, n));
const lvl = (v: number) => (v < 35 ? 0 : v < 60 ? 1 : v < 80 ? 2 : 3);

function dayName(i: number, lang: string) {
  const d = new Date(); d.setDate(d.getDate() + i);
  return d.toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-IN', { weekday: 'short' });
}
function dateNum(i: number) { const d = new Date(); d.setDate(d.getDate() + i); return d.getDate(); }
function getWeather(loc: string) {
  const o = LOC[loc] || { t: 0, rf: 1 };
  return BASE.map((d, i) => {
    const hi = d.hi + o.t;
    return { ...d, i, hi, lo: d.lo + o.t, rain: Math.round(d.rain * o.rf),
      prob: clamp(Math.round(d.prob + (o.rf - 1) * 20)),
      c: hi >= 33 && d.c === 'sunny' ? 'heat' : hi < 33 && d.c === 'heat' ? 'sunny' : d.c };
  });
}

/* ---------- transparent rule-based risk model ---------- */
const SENS: any = {
  Paddy: [0.9, 1.0, 1.1, 1.0, 0.8], Coconut: [0.7, 0.8, 0.7, 0.7, 1.2], Banana: [1.0, 1.0, 0.9, 1.0, 1.4],
  Sugarcane: [0.9, 1.1, 0.9, 0.8, 0.9], Tomato: [1.3, 1.0, 1.2, 1.3, 0.9], Maize: [1.1, 1.0, 1.0, 1.0, 1.0],
  Groundnut: [1.0, 0.9, 1.3, 1.2, 0.6],
};
const STG: any = {
  Seedling: [0.8, 1.1, 1.1, 1.0, 0.8], Vegetative: [0.9, 1.0, 1.0, 0.9, 1.0], Flowering: [1.3, 1.2, 1.0, 1.2, 1.1],
  Fruiting: [1.1, 1.0, 1.0, 1.1, 1.2], Harvest: [0.8, 0.7, 1.1, 1.3, 0.9],
};
const WEIGHTS = [0.25, 0.15, 0.2, 0.25, 0.15];

function computeRisk(w: any[], crop: string, stage: string) {
  const maxHi48 = Math.max(w[0].hi, w[1].hi);
  const maxHi7 = Math.max(...w.map(d => d.hi));
  const tot = w.reduce((s, d) => s + d.rain, 0);
  const maxRain = Math.max(...w.map(d => d.rain));
  const maxWind = Math.max(...w.map(d => d.wind));
  const peak = (k: string, n = 7) => { let b = 0; for (let i = 0; i < n; i++) if (w[i][k] > w[b][k]) b = i; return b; };
  const bases = [
    { v: clamp((maxHi48 - 30) * 12), why: `Peak forecast max ${maxHi48}°C in the next 48 h`, day: peak('hi', 3) },
    { v: clamp(60 - tot * 0.5 + (maxHi7 - 30) * 3), why: `${tot} mm rain over 7 days, max ${maxHi7}°C`, day: -1 },
    { v: clamp(maxRain * 1.2 + (tot - 50) * 0.3), why: `Heaviest day ${maxRain} mm, ${tot} mm over 7 days`, day: peak('rain') },
    { v: clamp(maxRain * 1.6), why: `Heaviest single day ${maxRain} mm`, day: peak('rain') },
    { v: clamp((maxWind - 10) * 3.2), why: `Peak wind ${maxWind} km/h`, day: peak('wind') },
  ];
  const cm = SENS[crop] || SENS.Paddy, sm = STG[stage] || STG.Flowering;
  const items = RISKS.map((k, i) => {
    const value = clamp(Math.round(bases[i].v * cm[i] * sm[i]));
    return { key: k, base: Math.round(bases[i].v), cm: cm[i], sm: sm[i], value, level: lvl(value), why: bases[i].why, day: bases[i].day };
  });
  const avg = items.reduce((s, it, i) => s + it.value * WEIGHTS[i], 0);
  const mx = Math.max(...items.map(i => i.value));
  const score = Math.round(0.3 * mx + 0.7 * avg);
  const top = [...items].sort((a, b) => b.value - a.value)[0];
  return { items, score, level: lvl(score), top, maxHi48, tot, maxRain, maxWind };
}

const EXPL: any = {
  heat: ['Temperatures stay in a comfortable range for {crop}.', 'Afternoon heat may slow {crop} growth at the {stage} stage.', 'Heat stress is likely around midday; the {stage} stage is sensitive.', 'Dangerous heat for {crop}; damage is possible without action.'],
  drought: ['Soil moisture should hold for {crop} this week.', 'Soil may dry faster than usual for {crop}.', 'Water shortage is likely during {stage}; yield could drop.', 'Serious moisture deficit for {crop}; irrigate urgently.'],
  flood: ['Low chance of standing water in fields.', 'Low-lying plots may collect some water.', 'Waterlogging is likely in low fields; {crop} roots may suffer.', 'Flooding likely; {crop} at {stage} could be lost without drainage.'],
  rain: ['Rain stays light and manageable.', 'Some heavy showers are possible; plan field work around them.', 'Heavy rain is likely and can damage {crop} at {stage}.', 'Extreme rainfall forecast; protect {crop} and harvested produce.'],
  wind: ['Winds are calm enough for {crop}.', 'Breezy conditions; tall plants may sway.', 'Strong gusts may bend or lodge {crop} at {stage}.', 'Damaging winds likely; {crop} needs support.'],
};
const ACT: any = {
  heat: 'Irrigate early morning or after 5 PM and avoid midday spraying.',
  drought: 'Schedule irrigation now and mulch to hold soil moisture.',
  flood: 'Clear drainage channels and field bunds before the heaviest rain.',
  rain: 'Postpone fertiliser and pesticide spraying; cover or move harvested produce.',
  wind: 'Support tall plants with stakes or props and secure loose covers.',
};
const CROP_TIP: any = {
  Paddy: 'Keep 2–5 cm water in the field and drain extra after heavy rain.', Coconut: 'Check young palms and clear loose fronds before strong wind.',
  Banana: 'Prop bunches and tie plants together against wind.', Sugarcane: 'Earth up rows to help the crop stay upright.',
  Tomato: 'Stake plants and shade fruiting rows when it is very hot.', Maize: 'Earth up around stems to reduce lodging.',
  Groundnut: 'Avoid waterlogging; pods rot quickly in standing water.',
};
const fill = (s: string, crop: string, stage: string, t: any) => s.replace(/\{crop\}/g, t(crop)).replace(/\{stage\}/g, t(stage).toLowerCase());

/* ---------- storage ---------- */
const DEFAULT_PROFILE = { name: 'Farmer', location: 'Coimbatore, Tamil Nadu', lang: 'en', crop: 'Paddy', size: '', stage: 'Flowering' };
function load(k: string, def: any) { try { const v = localStorage.getItem(k); return v ? { ...def, ...JSON.parse(v) } : def; } catch (e) { return def; } }
function save(k: string, v: any) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

const ALERT_T = [
  { id: 'a1', icon: 'rain', sev: 2, title: 'Heavy rainfall warning', d: 3, time: '6:00 PM', crop: null, text: (w: any) => `Around ${w[3].rain} mm of rain is forecast in one day, with ${w[3].prob}% rain chance.`, action: 'Clear drainage channels and delay spraying until the rain passes.' },
  { id: 'a2', icon: 'thermo', sev: 1, title: 'Heat stress warning', d: 1, time: '12:00 PM', crop: null, text: (w: any) => `Afternoon highs near ${w[1].hi}°C with ${w[1].hum}% humidity.`, action: 'Irrigate before 8 AM or after 5 PM; avoid midday field work.' },
  { id: 'a3', icon: 'zap', sev: 3, title: 'Thunderstorm with lightning', d: 3, time: '9:00 PM', crop: null, text: () => 'A strong thunderstorm cell is likely during the evening.', action: 'Keep people and cattle away from open fields and tall trees.' },
  { id: 'a4', icon: 'wind', sev: 1, title: 'Strong wind warning', d: 3, time: '8:00 PM', crop: 'Banana', text: (w: any) => `Gusts may reach ${w[3].wind} km/h.`, action: 'Prop banana bunches and tie plants before evening.' },
  { id: 'a5', icon: 'drops', sev: 0, title: 'Water stress alert', d: 6, time: '10:00 AM', crop: 'Sugarcane', text: () => 'A dry spell after the rain may reduce soil moisture by the weekend.', action: 'Plan one light irrigation and mulch the rows.' },
  { id: 'a6', icon: 'waves', sev: 2, title: 'Waterlogging risk', d: 4, time: '5:00 AM', crop: 'Paddy', text: () => 'Low-lying plots may hold water after two wet days.', action: 'Open outlet channels and check bund strength.' },
];

const AppCtx = React.createContext(null as any);
const useApp = () => React.useContext(AppCtx);

/* ---------- small UI parts ---------- */
function Card({ className = '', children, ...rest }: any) {
  return <div {...rest} className={'bg-white rounded-2xl border border-stone-900/5 shadow-[0_1px_2px_rgba(22,101,52,.05),0_10px_28px_-14px_rgba(22,101,52,.18)] ' + className}>{children}</div>;
}
function DemoTag({ label }: any) {
  const { t } = useApp();
  return <span className="inline-flex items-center rounded-full bg-amber-50 text-amber-800 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 ring-1 ring-amber-600/25 whitespace-nowrap">{label || t('Demo data')}</span>;
}
function Pill({ level }: any) {
  const { t } = useApp();
  return <span className={'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ' + LPILL[level]}>{t(LEVELS[level])}</span>;
}
function CardTitle({ icon, children, right }: any) {
  return (
    <div className="flex items-center justify-between gap-2 mb-4">
      <h3 className="flex items-center gap-2 font-display font-bold text-[15px] text-ink"><span className="grid place-items-center h-8 w-8 rounded-lg bg-green-50 text-forest"><Icon n={icon} size={17} /></span>{children}</h3>
      {right}
    </div>
  );
}
function Field({ label, children, id }: any) {
  return <label htmlFor={id} className="block"><span className="block text-xs font-semibold text-stone-600 mb-1.5">{label}</span>{children}</label>;
}
const selCls = 'w-full rounded-xl border border-stone-300/80 bg-white px-3 py-2.5 text-sm text-ink focus-ring';
function WIcon({ c, size = 22 }: any) {
  const m: any = { heat: ['sun', 'text-orange-500'], sunny: ['sun', 'text-amber-500'], cloudy: ['cloud', 'text-slate-400'], rain: ['rain', 'text-sky-500'], thunder: ['zap', 'text-violet-500'] };
  const [n, cls] = m[c] || m.cloudy;
  return <Icon n={n} size={size} className={cls} />;
}
function Ring({ value, level, size = 132 }: any) {
  const r = 52, C = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" width={size} height={size} role="img" aria-label={`Risk score ${value} out of 100`}>
        <circle cx="60" cy="60" r={r} fill="none" stroke="#E8EFE4" strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={LCOL[level]} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={C} strokeDashoffset={C * (1 - value / 100)} transform="rotate(-90 60 60)" style={{ transition: 'stroke-dashoffset .7s ease, stroke .4s' }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div><div className="font-display text-3xl font-extrabold text-ink num leading-none">{value}</div><div className="text-[10px] text-stone-500 mt-1">/ 100</div></div>
      </div>
    </div>
  );
}
function Skeleton() {
  return (
    <div className="space-y-5">
      <div className="skel h-44" />
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map(i => <div key={i} className="skel h-40" />)}</div>
      <div className="grid gap-4 lg:grid-cols-3"><div className="skel h-72 lg:col-span-2" /><div className="skel h-72" /></div>
    </div>
  );
}
function Empty({ icon, title, hint }: any) {
  return (
    <div className="text-center py-10 px-4">
      <div className="mx-auto mb-3 grid place-items-center h-12 w-12 rounded-full bg-green-50 text-forest"><Icon n={icon} size={22} /></div>
      <p className="font-semibold text-ink text-sm">{title}</p>
      <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">{hint}</p>
    </div>
  );
}
function ChartTip({ active, payload, label, units }: any) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl bg-white border border-stone-200 shadow-lg px-3 py-2 text-xs">
      <div className="font-semibold text-ink mb-1">{label}</div>
      {payload.map((p: any, i: number) => <div key={i} className="flex items-center gap-2 num" style={{ color: '#3a4a40' }}><span className="h-2 w-2 rounded-full" style={{ background: p.color || p.stroke || p.fill }} />{p.name}: <b>{p.value}{units && units[p.dataKey] ? units[p.dataKey] : ''}</b></div>)}
    </div>
  );
}
function Selectors({ compact = false, dark = false }: any) {
  const { profile, patch, t, toast } = useApp();
  const idp = dark ? 'w' : 'x';
  return (
    <div className={'grid gap-3 ' + (compact ? 'sm:grid-cols-3' : 'sm:grid-cols-3')}>
      <Field id={idp + 'loc'} label={t('Location')}>
        <input id={idp + 'loc'} list="loclist" className={selCls} value={profile.location}
          onChange={e => patch({ location: e.target.value })}
          onBlur={() => toast(`Demo forecast loaded for ${profile.location.split(',')[0]}`)} />
      </Field>
      <Field id={idp + 'crop'} label={t('Crop')}>
        <select id={idp + 'crop'} className={selCls} value={profile.crop} onChange={e => patch({ crop: e.target.value })}>
          {CROPS.map(c => <option key={c} value={c}>{t(c)}</option>)}
        </select>
      </Field>
      <Field id={idp + 'stg'} label={t('Growth stage')}>
        <select id={idp + 'stg'} className={selCls} value={profile.stage} onChange={e => patch({ stage: e.target.value })}>
          {STAGES.map(c => <option key={c} value={c}>{t(c)}</option>)}
        </select>
      </Field>
    </div>
  );
}

/* ---------- Dashboard ---------- */
function Dashboard() {
  const { profile, t, w, risk, go, openAlerts, alerts, markRead } = useApp();
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  const today = w[0], tmr = w[1];
  const rainLvl = lvl(clamp(Math.round(w[3].rain * 1.6)));
  const heatItem = risk.items[0], drItem = risk.items[1], rainItem = risk.items[3];
  const topAlerts = alerts.filter((a: any) => !a.read).slice(0, 3);
  const chartData = w.map((d: any) => ({ day: d.i === 0 ? t('Today') : dayName(d.i, profile.lang), High: d.hi, Low: d.lo, Rain: d.rain }));
  const actions = [...risk.items].sort((a: any, b: any) => b.value - a.value).slice(0, 3).filter((x: any) => x.level > 0);
  return (
    <div className="space-y-5">
      <section className="leafbg rounded-3xl text-white p-5 sm:p-7 relative overflow-hidden">
        <div className="relative">
          <p className="text-green-200 text-xs font-semibold tracking-wide uppercase flex items-center gap-2"><Icon n="pin" size={14} />{profile.location}</p>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl mt-2">{t(greet)}, {profile.name === 'Farmer' ? t('Farmer') : profile.name} 👋</h1>
          <p className="text-green-100/90 mt-1.5 text-sm sm:text-base max-w-xl">{t('Understand your weather. Protect your crops. Make smarter decisions.')}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1.5 text-sm font-semibold"><Icon n="leaf" size={15} />{t(profile.crop)}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1.5 text-sm font-semibold"><Icon n="sparkle" size={15} />{t(profile.stage)}</span>
            {profile.size && <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold">{profile.size}</span>}
          </div>
          <div className="mt-5 rounded-2xl bg-white p-3 sm:p-4 text-ink"><Selectors /></div>
        </div>
      </section>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <CardTitle icon="sun" right={<DemoTag />}>{t('Weather Today')}</CardTitle>
          <div className="flex items-center gap-3"><WIcon c={today.c} size={38} /><div><div className="font-display text-3xl font-extrabold num">{today.hi}°C</div><div className="text-xs text-stone-500">{profile.lang === 'ta' ? COND_TA[today.c] : COND_EN[today.c]}</div></div></div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-green-50/70 px-3 py-2"><div className="text-stone-500 flex items-center gap-1"><Icon n="drops" size={12} />{t('Humidity')}</div><div className="font-bold text-sm num">{today.hum}%</div></div>
            <div className="rounded-xl bg-green-50/70 px-3 py-2"><div className="text-stone-500 flex items-center gap-1"><Icon n="wind" size={12} />{t('Wind speed')}</div><div className="font-bold text-sm num">{today.wind} km/h</div></div>
          </div>
        </Card>
        <Card className="p-5">
          <CardTitle icon="leaf" right={<DemoTag />}>{t('Crop Risk Score')}</CardTitle>
          <div className="flex items-center gap-4"><Ring value={risk.score} level={risk.level} size={112} /><div><Pill level={risk.level} /><p className="text-xs text-stone-500 mt-2">{t(profile.crop)} · {t(profile.stage)}</p></div></div>
        </Card>
        <Card className="p-5">
          <CardTitle icon="rain" right={<DemoTag />}>{t('Rainfall probability')}</CardTitle>
          <div className="flex items-end gap-2"><div className="font-display text-4xl font-extrabold num">{today.prob}%</div><div className="text-xs text-stone-500 pb-1.5">today</div></div>
          <div className="mt-3 h-2 rounded-full bg-sky-100 overflow-hidden"><div className="h-full bg-sky-500 rounded-full" style={{ width: today.prob + '%', transition: 'width .6s' }} /></div>
          <div className="mt-3 flex items-center justify-between text-xs"><span className="text-stone-500">Peak: <b className="text-ink num">{Math.max(...w.map((d: any) => d.rain))} mm</b></span><span className="flex items-center gap-1.5 text-stone-500">Alert <Pill level={rainLvl} /></span></div>
        </Card>
        <Card className="p-5">
          <CardTitle icon="thermo" right={<DemoTag />}>{t('Temperature')}</CardTitle>
          <div className="flex items-end gap-3"><div className="font-display text-4xl font-extrabold num">{today.hi}°</div><div className="text-sm text-stone-500 pb-1 num">/ {today.lo}°C</div></div>
          <div className="mt-3 text-xs text-stone-500">{t('Heat stress')}: <span className="ml-1"><Pill level={heatItem.level} /></span></div>
          <div className="mt-2 text-xs text-stone-500">Tomorrow: <b className="text-ink num">{tmr.hi}°C</b></div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-3 min-w-0">
          <CardTitle icon="trend" right={<DemoTag />}>{t('7-Day Forecast')}</CardTitle>
          <ResponsiveContainer width="100%" height={250}>
            <ComposedChart data={chartData} margin={{ top: 8, right: 4, left: -14, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EFE4" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#5B6B60' }} axisLine={false} tickLine={false} />
              <YAxis yAxisId="t" tick={{ fontSize: 11, fill: '#5B6B60' }} axisLine={false} tickLine={false} unit="°" domain={['dataMin - 4', 'dataMax + 3']} />
              <YAxis yAxisId="r" orientation="right" tick={{ fontSize: 11, fill: '#5B6B60' }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTip units={{ High: '°C', Low: '°C', Rain: ' mm' }} />} />
              <Bar yAxisId="r" dataKey="Rain" fill="#7DD3FC" radius={[6, 6, 0, 0]} barSize={20} />
              <Line yAxisId="t" type="monotone" dataKey="High" stroke="#EA580C" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line yAxisId="t" type="monotone" dataKey="Low" stroke="#166534" strokeWidth={2.5} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
          <div className="flex gap-4 text-xs text-stone-500 mt-1 flex-wrap"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-orange-600" />High °C</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-forest" />Low °C</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-sky-300" />Rain mm</span></div>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <CardTitle icon="leaf" right={<DemoTag />}>{t('Crop Risk Breakdown')}</CardTitle>
          <div className="space-y-3.5">
            {risk.items.map((it: any) => (
              <div key={it.key}>
                <div className="flex items-center justify-between text-xs mb-1"><span className="flex items-center gap-1.5 font-semibold text-ink"><Icon n={RISK_ICON[it.key]} size={14} />{t(RISK_EN[it.key])}</span><span className="flex items-center gap-2"><b className="num">{it.value}%</b><Pill level={it.level} /></span></div>
                <div className="h-2 rounded-full bg-stone-100 overflow-hidden"><div className="h-full rounded-full" style={{ width: it.value + '%', background: LCOL[it.level], transition: 'width .6s' }} /></div>
              </div>
            ))}
          </div>
          <button onClick={() => go('risk')} className="mt-4 text-sm font-semibold text-forest hover:underline">See how this is calculated →</button>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <CardTitle icon="bell" right={<button onClick={openAlerts} className="text-xs font-semibold text-forest hover:underline">View all</button>}>{t('Smart Alerts')}</CardTitle>
          {topAlerts.length === 0 ? <Empty icon="check" title="You're all caught up" hint="No unread alerts. New weather warnings will show up here." /> : (
            <ul className="space-y-2.5">
              {topAlerts.map((a: any) => (
                <li key={a.id} className="flex gap-3 rounded-xl border border-stone-200/70 p-3">
                  <span className="grid place-items-center h-9 w-9 shrink-0 rounded-lg" style={{ background: LCOL[a.sev] + '1A', color: LCOL[a.sev] }}><Icon n={a.icon} size={18} /></span>
                  <div className="min-w-0 flex-1"><div className="flex items-center gap-2 flex-wrap"><span className="font-semibold text-sm text-ink">{a.title}</span><Pill level={a.sev} /></div><p className="text-xs text-stone-500 mt-0.5">{a.when} · {t(a.crop)}</p></div>
                  <button onClick={() => markRead(a.id)} className="self-start text-xs text-stone-500 hover:text-forest" aria-label="Mark as read"><Icon n="check" size={16} /></button>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="p-5">
          <CardTitle icon="check" right={<DemoTag />}>{t('Recommended Actions')}</CardTitle>
          {actions.length === 0 ? <Empty icon="leaf" title="No action needed" hint="Conditions look comfortable for this crop right now." /> : (
            <ul className="space-y-3">
              {actions.map((it: any) => (
                <li key={it.key} className="flex gap-3">
                  <span className="mt-0.5 grid place-items-center h-6 w-6 shrink-0 rounded-full text-white" style={{ background: LCOL[it.level] }}><Icon n={RISK_ICON[it.key]} size={13} /></span>
                  <div><p className="text-sm font-semibold text-ink">{t(RISK_EN[it.key])} · {it.value}%</p><p className="text-sm text-stone-600">{ACT[it.key]} {it.key === 'rain' || it.key === 'flood' || it.key === 'wind' ? CROP_TIP[profile.crop] : ''}</p></div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { id: 'advisor', icon: 'sparkle', title: t('Crop Advisor'), text: `Get step-by-step advice for ${t(profile.crop)} at the ${t(profile.stage).toLowerCase()} stage.`, cta: t('Generate Crop Advice') },
          { id: 'insights', icon: 'globe', title: t('Climate Insights'), text: 'See how this week’s forecast sits against longer climate patterns.', cta: t('Climate Insights') },
          { id: 'voice', icon: 'mic', title: t('Voice Assistant'), text: 'Ask in Tamil or English: “நாளைக்கு மழை பெய்யுமா?”', cta: t('Talk to ClimateCrop AI') },
        ].map(c => (
          <button key={c.id} onClick={() => go(c.id)} className="text-left group">
            <Card className="p-5 h-full transition hover:-translate-y-0.5 hover:shadow-lg">
              <span className="grid place-items-center h-10 w-10 rounded-xl bg-forest text-white mb-3"><Icon n={c.icon} size={20} /></span>
              <h3 className="font-display font-bold text-ink">{c.title}</h3>
              <p className="text-sm text-stone-600 mt-1">{c.text}</p>
              <p className="text-sm font-semibold text-forest mt-3 group-hover:underline">{c.cta} →</p>
            </Card>
          </button>
        ))}
      </div>
      <p className="text-xs text-stone-500 text-center pb-2">All weather values and risk scores in this prototype are sample data, not live readings.</p>
    </div>
  );
}

/* ---------- Weather ---------- */
function WeatherPage() {
  const { profile, t, w } = useApp();
  const today = w[0];
  const data = w.map((d: any) => ({ day: d.i === 0 ? t('Today') : dayName(d.i, profile.lang), High: d.hi, Low: d.lo, Rain: d.rain, Chance: d.prob, Humidity: d.hum, Wind: d.wind }));
  const ax = { tick: { fontSize: 11, fill: '#5B6B60' }, axisLine: false, tickLine: false };
  return (
    <div className="space-y-5">
      <Header title={t('Weather Forecast')} sub={profile.location} tag />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-1">
          <CardTitle icon="sun" right={<DemoTag />}>{t('Weather Today')}</CardTitle>
          <div className="flex items-center gap-4"><WIcon c={today.c} size={52} /><div><div className="font-display text-5xl font-extrabold num">{today.hi}°C</div><div className="text-sm text-stone-500">{profile.lang === 'ta' ? COND_TA[today.c] : COND_EN[today.c]} · low {today.lo}°C</div></div></div>
          <div className="grid grid-cols-2 gap-2 mt-5 text-sm">
            {[['drops', t('Humidity'), today.hum + '%'], ['wind', t('Wind speed'), today.wind + ' km/h'], ['sunrise', t('Sunrise'), '6:09 AM'], ['sunset', t('Sunset'), '5:52 PM']].map(([ic, l, v]: any) => (
              <div key={l} className="rounded-xl bg-green-50/70 px-3 py-2.5"><div className="text-xs text-stone-500 flex items-center gap-1.5"><Icon n={ic} size={13} />{l}</div><div className="font-bold num">{v}</div></div>
            ))}
          </div>
        </Card>
        <Card className="p-5 lg:col-span-2 min-w-0">
          <CardTitle icon="thermo" right={<DemoTag />}>Temperature (°C)</CardTitle>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={data} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
              <defs><linearGradient id="gHi" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F97316" stopOpacity=".35" /><stop offset="100%" stopColor="#F97316" stopOpacity="0" /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EFE4" vertical={false} />
              <XAxis dataKey="day" {...ax} /><YAxis {...ax} domain={['dataMin - 3', 'dataMax + 2']} />
              <Tooltip content={<ChartTip units={{ High: '°C', Low: '°C' }} />} />
              <Area type="monotone" dataKey="High" stroke="#EA580C" strokeWidth={2.5} fill="url(#gHi)" />
              <Area type="monotone" dataKey="Low" stroke="#166534" strokeWidth={2.5} fill="#22C55E" fillOpacity={0.12} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1 snap-x">
        {w.map((d: any) => (
          <Card key={d.i} className={'p-4 min-w-[118px] flex-1 text-center snap-start ' + (d.i === 0 ? 'ring-2 ring-fresh/60' : '')}>
            <div className="text-xs font-semibold text-stone-500">{d.i === 0 ? t('Today') : dayName(d.i, profile.lang)} <span className="num">{dateNum(d.i)}</span></div>
            <div className="my-2 grid place-items-center"><WIcon c={d.c} size={30} /></div>
            <div className="font-display font-extrabold num">{d.hi}° <span className="text-stone-400 font-semibold text-sm">{d.lo}°</span></div>
            <div className="text-[11px] text-stone-500 mt-1">{profile.lang === 'ta' ? COND_TA[d.c] : COND_EN[d.c]}</div>
            <div className="text-[11px] text-sky-600 font-semibold mt-1 num">{d.rain} mm · {d.prob}%</div>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 min-w-0">
          <CardTitle icon="rain" right={<DemoTag />}>Rainfall (mm) and chance (%)</CardTitle>
          <ResponsiveContainer width="100%" height={230}>
            <ComposedChart data={data} margin={{ top: 6, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EFE4" vertical={false} />
              <XAxis dataKey="day" {...ax} /><YAxis yAxisId="a" {...ax} /><YAxis yAxisId="b" orientation="right" {...ax} domain={[0, 100]} />
              <Tooltip content={<ChartTip units={{ Rain: ' mm', Chance: '%' }} />} />
              <Bar yAxisId="a" dataKey="Rain" fill="#38BDF8" radius={[6, 6, 0, 0]} barSize={22} />
              <Line yAxisId="b" type="monotone" dataKey="Chance" stroke="#1D4ED8" strokeWidth={2} dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5 min-w-0">
          <CardTitle icon="wind" right={<DemoTag />}>Humidity (%) and wind (km/h)</CardTitle>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={data} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EFE4" vertical={false} />
              <XAxis dataKey="day" {...ax} /><YAxis {...ax} />
              <Tooltip content={<ChartTip units={{ Humidity: '%', Wind: ' km/h' }} />} />
              <Line type="monotone" dataKey="Humidity" stroke="#0E7490" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Wind" stroke="#A16207" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-4 text-xs text-stone-500 mt-1"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: '#0E7490' }} />Humidity</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: '#A16207' }} />Wind</span></div>
        </Card>
      </div>
    </div>
  );
}
function Header({ title, sub, tag }: any) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div><h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">{title}</h1>{sub && <p className="text-sm text-stone-600 mt-1 flex items-center gap-1.5"><Icon n="pin" size={14} />{sub}</p>}</div>
      {tag && <DemoTag label="Sample forecast, not live data" />}
    </div>
  );
}

/* ---------- Crop Risk ---------- */
function RiskPage() {
  const { profile, patch, t, w, risk } = useApp();
  const top = risk.top;
  const summary = top.key === 'heat'
    ? `Your ${t(profile.crop)} may be exposed to elevated heat stress over the next 48 hours.`
    : top.key === 'drought' ? `Your ${t(profile.crop)} may face a growing moisture shortage over the next 7 days.`
    : `Your ${t(profile.crop)} may be exposed to elevated ${t(RISK_EN[top.key]).toLowerCase()} risk, peaking around ${top.day >= 0 ? dayName(top.day, profile.lang) : 'midweek'}.`;
  return (
    <div className="space-y-5">
      <Header title={t('Crop Risk')} sub={profile.location} tag />
      <Card className="p-4 sm:p-5"><Selectors /></Card>
      <Card className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center" style={{ borderColor: LCOL[risk.level] + '55' }}>
        <Ring value={risk.score} level={risk.level} size={120} />
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap"><span className="text-xs font-semibold uppercase tracking-wide text-stone-500">Risk summary</span><Pill level={risk.level} /></div>
          <p className="font-display font-bold text-lg sm:text-xl text-ink">{summary}</p>
          <p className="text-sm text-stone-600 mt-1.5">Highest risk: <b>{t(RISK_EN[top.key])} ({top.value}%)</b>. {fill(EXPL[top.key][top.level], profile.crop, profile.stage, t)}</p>
        </div>
      </Card>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {risk.items.map((it: any) => (
          <Card key={it.key} className="p-5">
            <div className="flex items-start justify-between gap-2">
              <span className="grid place-items-center h-10 w-10 rounded-xl" style={{ background: LCOL[it.level] + '1A', color: LCOL[it.level] }}><Icon n={RISK_ICON[it.key]} size={20} /></span>
              <div className="text-right"><div className="font-display text-2xl font-extrabold num" style={{ color: LCOL[it.level] }}>{it.value}%</div><Pill level={it.level} /></div>
            </div>
            <h3 className="font-display font-bold text-ink mt-3">{t(RISK_EN[it.key])}</h3>
            <div className="h-2 rounded-full bg-stone-100 overflow-hidden mt-2"><div className="h-full rounded-full" style={{ width: it.value + '%', background: LCOL[it.level], transition: 'width .6s' }} /></div>
            <p className="text-sm text-stone-600 mt-3">{fill(EXPL[it.key][it.level], profile.crop, profile.stage, t)}</p>
            <p className="text-sm mt-2"><b className="text-ink">Action: </b><span className="text-stone-600">{it.level === 0 ? 'No action needed. Keep watching the forecast.' : ACT[it.key]}</span></p>
          </Card>
        ))}
      </div>
      <Card className="p-5 min-w-0">
        <CardTitle icon="info" right={<DemoTag label="Rule-based, not a trained model" />}>How the score is calculated</CardTitle>
        <p className="text-sm text-stone-600 mb-3 max-w-3xl">Each risk starts from a simple rule on the sample forecast. It is then multiplied by how sensitive {t(profile.crop)} is to that hazard and by how sensitive the {t(profile.stage).toLowerCase()} stage is. The overall score is 70% weighted average plus 30% of the single highest risk.</p>
        <div className="scroll-x"><table className="w-full text-sm min-w-[560px]">
          <thead><tr className="text-left text-xs text-stone-500 border-b border-stone-200"><th className="py-2 pr-3 font-semibold">Risk</th><th className="py-2 pr-3 font-semibold">Rule input (sample)</th><th className="py-2 pr-3 font-semibold">Base</th><th className="py-2 pr-3 font-semibold">Crop ×</th><th className="py-2 pr-3 font-semibold">Stage ×</th><th className="py-2 font-semibold">Result</th></tr></thead>
          <tbody>{risk.items.map((it: any) => (
            <tr key={it.key} className="border-b border-stone-100 last:border-0"><td className="py-2.5 pr-3 font-semibold text-ink">{t(RISK_EN[it.key])}</td><td className="py-2.5 pr-3 text-stone-600">{it.why}</td><td className="py-2.5 pr-3 num">{it.base}</td><td className="py-2.5 pr-3 num">{it.cm.toFixed(1)}</td><td className="py-2.5 pr-3 num">{it.sm.toFixed(1)}</td><td className="py-2.5 num font-bold" style={{ color: LCOL[it.level] }}>{it.value}</td></tr>
          ))}</tbody>
        </table></div>
        <p className="text-xs text-stone-500 mt-3">Overall = 0.7 × (0.25·Heat + 0.15·Drought + 0.20·Flood + 0.25·Rain + 0.15·Wind) + 0.3 × highest = <b className="num">{risk.score}</b></p>
      </Card>
      <Card className="p-5">
        <CardTitle icon="leaf" right={<DemoTag />}>Overall risk by crop and stage</CardTitle>
        <p className="text-xs text-stone-500 -mt-2 mb-3">Select any cell to switch the whole app to that crop and stage.</p>
        <div className="scroll-x"><div className="min-w-[520px]">
          <div className="grid gap-1.5" style={{ gridTemplateColumns: '110px repeat(5, 1fr)' }}>
            <div />{STAGES.map(s => <div key={s} className="text-[11px] font-semibold text-stone-500 text-center pb-1">{t(s)}</div>)}
            {CROPS.map(c => (<React.Fragment key={c}>
              <div className="text-sm font-semibold text-ink self-center">{t(c)}</div>
              {STAGES.map(s => { const sc = computeRisk(w, c, s); const sel = c === profile.crop && s === profile.stage; return (
                <button key={s} onClick={() => patch({ crop: c, stage: s })} aria-label={`${c} ${s} risk ${sc.score}`} className="rounded-lg py-2.5 text-sm font-bold num text-white transition hover:scale-105" style={{ background: LCOL[sc.level], outline: sel ? '3px solid #14231A' : 'none', outlineOffset: 2 }}>{sc.score}</button>); })}
            </React.Fragment>))}
          </div>
        </div></div>
      </Card>
    </div>
  );
}

/* ---------- Crop Advisor ---------- */
const COND_OPTS: any = [['forecast', 'Use the sample forecast'], ['hot', 'Hot and humid'], ['rain', 'Heavy rain'], ['dry', 'Dry spell'], ['wind', 'Strong wind']];
const COND_RISK: any = { hot: 'heat', rain: 'rain', dry: 'drought', wind: 'wind' };
const RISK_COND: any = { heat: 'hot', rain: 'rain', flood: 'rain', drought: 'dry', wind: 'wind' };
const SITU: any = {
  hot: 'Afternoons are hot and humid, with the strongest heat between 12 PM and 3 PM.',
  rain: 'A wet spell is expected, with showers that can turn heavy and last through the evening.',
  dry: 'Little rain is expected and soil will dry out steadily.',
  wind: 'Gusty winds are expected, strongest in the evening.',
};
const IMPACT: any = {
  hot: '{crop} can lose water faster than roots supply it, slowing growth and lowering quality.',
  rain: 'Excess water can waterlog roots, wash away fertiliser and encourage fungal disease in {crop}.',
  dry: 'Soil moisture will fall, so {crop} may wilt and take up nutrients less efficiently.',
  wind: 'Strong gusts can bend or knock down {crop} and damage leaves or fruit.',
};
const STAGE_NOTE: any = {
  hot: { Seedling: 'Young seedlings dry out quickly.', Vegetative: 'Leaf growth may slow in the heat.', Flowering: 'Flowers and pollen are very sensitive, so heat can cut seed or fruit set.', Fruiting: 'Fruit can scald or drop under heat.', Harvest: 'Harvested produce spoils faster, so shade it.' },
  rain: { Seedling: 'Small plants can be washed out or flooded.', Vegetative: 'Nutrients may leach out of the root zone.', Flowering: 'Rain can knock off flowers and disturb pollination.', Fruiting: 'Fruit may crack or rot in wet conditions.', Harvest: 'Grain and produce can spoil if left wet.' },
  dry: { Seedling: 'Shallow roots make seedlings the first to suffer.', Vegetative: 'Growth will stall without irrigation.', Flowering: 'Water shortage now can sharply reduce yield.', Fruiting: 'Fruit may stay small without enough water.', Harvest: 'Dry weather is good for harvest and drying.' },
  wind: { Seedling: 'Seedlings may be uprooted or buried.', Vegetative: 'Tall growth may lean over.', Flowering: 'Wind can shed flowers.', Fruiting: 'Heavy bunches or pods may fall.', Harvest: 'Standing mature crop may lodge and be hard to harvest.' },
};
const ADV_ACTIONS: any = {
  hot: ['Irrigate between 5:30 and 8:00 AM or after 5:00 PM.', 'Mulch around plants to keep soil cool and moist.', 'Avoid spraying and heavy field work at midday.', 'Check leaves for curling or scorching each morning.', CROP_TIP],
  rain: ['Clear drainage channels and field bunds today.', 'Hold back fertiliser and pesticide until the rain passes.', 'Move harvested produce under cover.', 'Watch for leaf spots and fungal disease 2–3 days after the rain.', CROP_TIP],
  dry: ['Plan a deep irrigation instead of frequent light ones.', 'Mulch with straw or leaves to cut evaporation.', 'Avoid applying fertiliser unless you can irrigate after.', 'Weed carefully so weeds do not take the water.', CROP_TIP],
  wind: ['Stake or prop tall plants before the evening.', 'Tie banana, maize or tomato plants to supports.', 'Harvest mature produce early if gusts are forecast.', 'Secure nets, shade cloth and plastic covers.', CROP_TIP],
};
const BEST_TIME: any = { hot: 'Irrigate 5:30–8:00 AM or after 5:00 PM', rain: 'Before the rain starts, within the next 24 hours', dry: 'Within 2–3 days, early morning', wind: 'Before the windy spell, today or tomorrow' };

function makeAdvice(cond: string, crop: string, stage: string, w: any[], risk: any, t: any, forecast: boolean, city: string) {
  const key = COND_RISK[cond];
  const it = risk.items.find((x: any) => x.key === key);
  const lead = forecast ? `Sample forecast for ${city}: highs to ${Math.max(...w.map(d => d.hi))}°C, up to ${risk.maxRain} mm of rain in a day, wind to ${risk.maxWind} km/h. ` : `Scenario for ${city}: `;
  const acts = ADV_ACTIONS[cond].map((a: any) => (typeof a === 'string' ? a : a[crop]));
  return {
    cond, crop, stage, city,
    situation: lead + SITU[cond],
    impact: fill(IMPACT[cond], crop, stage, t) + ' ' + STAGE_NOTE[cond][stage],
    actions: acts.slice(0, forecast ? 4 : 5),
    priority: it.level >= 2 ? 'High' : it.level === 1 ? 'Medium' : 'Low',
    when: BEST_TIME[cond], value: it.value, level: it.level,
  };
}
function followUp(q: string, a: any, lang: string, t: any) {
  const s = q.toLowerCase();
  const ta = lang === 'ta';
  if (/fertili|உரம்/.test(s)) return ta ? 'மழை நிற்கும் வரை உரம் இடுவதைத் தள்ளி வையுங்கள். இல்லையெனில் உரம் அடித்துச் செல்லப்படலாம்.' : 'Hold back fertiliser until the wet spell ends. Heavy rain can wash it out of the root zone. This is a demo response.';
  if (/spray|pesticid|மருந்து/.test(s)) return ta ? 'காற்று அல்லது மழை இல்லாத காலை நேரத்தில் மருந்து தெளியுங்கள்.' : 'Spray in the calm early morning and only when no rain is expected for at least 6 hours. This is a demo response.';
  if (/when|time|எப்போது/.test(s)) return ta ? `சிறந்த நேரம்: ${a.when}.` : `The best window is: ${a.when}. This is a demo response.`;
  if (/water|irrigat|நீர்|பாசன/.test(s)) return ta ? 'அதிகாலை அல்லது மாலை 5 மணிக்குப் பிறகு பாசனம் செய்யுங்கள்.' : 'Irrigate early morning or after 5 PM so less water is lost to evaporation. This is a demo response.';
  if (/harvest|அறுவடை/.test(s)) return ta ? 'முதிர்ந்த பயிரை மழைக்கு முன் அறுவடை செய்து நிழலில் காயவையுங்கள்.' : 'If the crop is mature, harvest before the rain and dry it under cover. This is a demo response.';
  if (/why|ஏன்/.test(s)) return ta ? 'இது மாதிரி முன்னறிவிப்பு விதிகளின் அடிப்படையிலான மதிப்பீடு.' : `This comes from simple sample rules: the forecast, ${t(a.crop)} sensitivity and the ${t(a.stage).toLowerCase()} stage. See Crop Risk for the full table.`;
  return ta ? 'நல்ல கேள்வி. இது மாதிரி பதில் மட்டுமே; உள்ளூர் வேளாண் அலுவலரிடம் உறுதிசெய்யுங்கள்.' : 'Good question. This prototype gives demo answers only, so please confirm with your local agriculture officer before acting.';
}
function AdvisorPage() {
  const { profile, patch, t, w, risk, toast } = useApp();
  const [cond, setCond] = useState('forecast');
  const [adv, setAdv] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [msgs, setMsgs] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const endRef = useRef<any>(null);
  useEffect(() => { setAdv(null); setChatOpen(false); setMsgs([]); }, [profile.crop, profile.stage, profile.location, cond]);
  useEffect(() => { if (endRef.current) endRef.current.scrollTop = endRef.current.scrollHeight; }, [msgs]);
  const generate = () => {
    setBusy(true); setAdv(null);
    setTimeout(() => {
      const c = cond === 'forecast' ? RISK_COND[risk.top.key] : cond;
      setAdv(makeAdvice(c, profile.crop, profile.stage, w, risk, t, cond === 'forecast', profile.location.split(',')[0]));
      setBusy(false); toast('Advice ready (demo)');
    }, 900);
  };
  const ask = (text: string) => {
    if (!text.trim() || !adv) return;
    setMsgs(m => [...m, { r: 'u', x: text }]); setQ('');
    setTimeout(() => setMsgs(m => [...m, { r: 'a', x: followUp(text, adv, profile.lang, t) }]), 600);
  };
  const chips = profile.lang === 'ta' ? ['எப்போது செய்ய வேண்டும்?', 'உரம் இடலாமா?', 'பாசனம் எப்படி?'] : ['When should I do this?', 'Can I apply fertiliser?', 'Should I irrigate?'];
  return (
    <div className="space-y-5">
      <Header title={t('Crop Advisor')} sub={profile.location} tag />
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-2 self-start space-y-4">
          <Selectors />
          <Field id="advcond" label="Weather conditions">
            <select id="advcond" className={selCls} value={cond} onChange={e => setCond(e.target.value)}>{COND_OPTS.map((o: any) => <option key={o[0]} value={o[0]}>{o[1]}</option>)}</select>
          </Field>
          <button onClick={generate} disabled={busy} className="w-full rounded-xl bg-forest text-white font-semibold py-3 hover:bg-green-800 disabled:opacity-70 flex items-center justify-center gap-2 transition">
            {busy ? <><span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white spin" />Working…</> : <><Icon n="sparkle" size={18} />{t('Generate Crop Advice')}</>}
          </button>
          <p className="text-xs text-stone-500">Advice is generated from fixed demo rules. It is not professionally verified.</p>
        </Card>
        <div className="lg:col-span-3 space-y-4 min-w-0">
          {busy && <div className="skel h-72" />}
          {!busy && !adv && <Card className="p-6"><Empty icon="sparkle" title="No advice yet" hint={`Choose your options and press “${t('Generate Crop Advice')}” to see a plan for ${t(profile.crop)}.`} /></Card>}
          {adv && (
            <Card className="p-5 sm:p-6 page-in">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div><h2 className="font-display font-extrabold text-xl text-ink">{t(adv.crop)} · {t(adv.stage)}</h2><p className="text-xs text-stone-500">{adv.city}</p></div>
                <div className="flex items-center gap-2"><DemoTag label="Demo advice" /><span className={'inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ' + LPILL[adv.priority === 'High' ? 2 : adv.priority === 'Medium' ? 1 : 0]}>{t('Priority')}: {t(adv.priority)}</span></div>
              </div>
              <div className="space-y-4 text-sm">
                <section><h3 className="text-xs font-bold uppercase tracking-wide text-forest mb-1">{t('Current Situation')}</h3><p className="text-stone-700">{adv.situation}</p></section>
                <section><h3 className="text-xs font-bold uppercase tracking-wide text-forest mb-1">{t('Potential Impact')}</h3><p className="text-stone-700">{adv.impact}</p></section>
                <section><h3 className="text-xs font-bold uppercase tracking-wide text-forest mb-1.5">{t('Recommended Actions')}</h3>
                  <ol className="space-y-2">{adv.actions.map((a: string, i: number) => <li key={i} className="flex gap-2.5"><span className="mt-0.5 grid place-items-center h-5 w-5 shrink-0 rounded-full bg-green-100 text-forest text-[11px] font-bold num">{i + 1}</span><span className="text-stone-700">{a}</span></li>)}</ol></section>
                <section className="rounded-xl bg-green-50 px-4 py-3 flex items-start gap-2.5"><Icon n="clock" size={18} className="text-forest mt-0.5" /><div><h3 className="text-xs font-bold uppercase tracking-wide text-forest">{t('Best Time to Act')}</h3><p className="text-stone-800 font-semibold">{adv.when}</p></div></section>
              </div>
              <button onClick={() => setChatOpen(o => !o)} className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-forest text-forest font-semibold px-4 py-2.5 hover:bg-green-50 transition"><Icon n="chat" size={18} />{t('Ask AI Follow-up')}</button>
            </Card>
          )}
          {adv && chatOpen && (
            <Card className="p-4 sm:p-5 page-in">
              <CardTitle icon="chat" right={<DemoTag label="Scripted replies" />}>Follow-up chat</CardTitle>
              <div ref={endRef} className="max-h-72 overflow-y-auto space-y-2.5 pr-1" aria-live="polite">
                {msgs.length === 0 && <Empty icon="chat" title="Ask about this advice" hint="Try one of the quick questions below." />}
                {msgs.map((m, i) => <div key={i} className={'flex ' + (m.r === 'u' ? 'justify-end' : 'justify-start')}><div className={'max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ' + (m.r === 'u' ? 'bg-forest text-white rounded-br-md' : 'bg-stone-100 text-ink rounded-bl-md')}>{m.x}</div></div>)}
              </div>
              <div className="flex gap-2 flex-wrap mt-3">{chips.map(c => <button key={c} onClick={() => ask(c)} className="rounded-full bg-green-50 text-forest text-xs font-semibold px-3 py-1.5 hover:bg-green-100">{c}</button>)}</div>
              <form className="flex gap-2 mt-3" onSubmit={e => { e.preventDefault(); ask(q); }}>
                <input id="fq" value={q} onChange={e => setQ(e.target.value)} placeholder="Type your question" className={selCls} aria-label="Follow-up question" />
                <button className="rounded-xl bg-forest text-white px-4 grid place-items-center" aria-label="Send"><Icon n="send" size={18} /></button>
              </form>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Climate Insights ---------- */
const TREND = (() => { const o = []; for (let y = 1990; y <= 2024; y += 2) o.push({ year: String(y), 'Hot days': Math.round(18 + (y - 1990) * 0.45 + 4 * Math.sin(y * 1.7)), 'Heavy-rain days': Math.round(3 + (y - 1990) * 0.06 + 1.6 * Math.sin(y * 2.3)) }); return o; })();
const EVENTS: any = {
  rain: { icon: 'rain', title: 'Extreme rainfall', what: 'A large share of a month’s rain falling in one or two days.', farm: 'Waterlogging, washed-out seedlings, delayed harvest.', watch: 'Rain above 30 mm in a day, rising river levels.', simple: 'Extreme rain means too much water arrives too fast for soil and drains to take in. The crop is hurt by standing water, not by a lack of it.' },
  heat: { icon: 'thermo', title: 'Heatwave', what: 'Several days of temperatures well above the normal for the season.', farm: 'Flower drop, scorched leaves, higher water demand.', watch: 'Highs above 38°C or warm nights that do not cool down.', simple: 'In a heatwave, plants lose water through their leaves faster than the roots can supply it, even if the soil looks moist.' },
  drought: { icon: 'sun', title: 'Drought', what: 'A long period with much less rain than normal.', farm: 'Falling soil moisture, stunted growth, lower yield.', watch: 'Weeks without rain, falling groundwater and tank levels.', simple: 'Drought builds slowly. By the time leaves wilt, the root zone has often been dry for a while, so plan water early.' },
  flood: { icon: 'waves', title: 'Flood', what: 'Water covering fields for long enough to harm crops.', farm: 'Root rot, silt on plants, lost inputs.', watch: 'Several wet days in a row, full tanks and canals.', simple: 'A flood is not only about how much rain fell. It also depends on how full the soil and drains already are.' },
};
function InsightsPage() {
  const { profile, t } = useApp();
  const [ev, setEv] = useState('rain');
  const e = EVENTS[ev];
  const ax = { tick: { fontSize: 11, fill: '#5B6B60' }, axisLine: false, tickLine: false };
  return (
    <div className="space-y-5">
      <Header title={t('Climate Event Intelligence')} sub={profile.location} tag />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Object.keys(EVENTS).map(k => { const x = EVENTS[k]; return (
          <button key={k} onClick={() => setEv(k)} className="text-left">
            <Card className={'p-5 h-full transition hover:-translate-y-0.5 ' + (ev === k ? 'ring-2 ring-fresh' : '')}>
              <span className="grid place-items-center h-10 w-10 rounded-xl bg-green-50 text-forest mb-3"><Icon n={x.icon} size={20} /></span>
              <h3 className="font-display font-bold text-ink">{x.title}</h3>
              <p className="text-xs text-stone-600 mt-1">{x.what}</p>
              <p className="text-xs mt-2"><b className="text-ink">On the farm: </b><span className="text-stone-600">{x.farm}</span></p>
              <p className="text-xs mt-1"><b className="text-ink">Watch for: </b><span className="text-stone-600">{x.watch}</span></p>
            </Card>
          </button>); })}
      </div>
      <Card className="p-5">
        <CardTitle icon="globe">Weather forecast vs crop risk vs climate context</CardTitle>
        <div className="grid gap-3 md:grid-cols-3">
          {[['cloud', '1 · Weather forecast', 'What may happen in the coming days.', 'Example: 38 mm of rain forecast on day 4.'], ['leaf', '2 · Crop risk', 'How that weather could affect the crop you selected.', `Example: heavy rain at ${t(profile.stage).toLowerCase()} stage is a higher risk for ${t(profile.crop)}.`], ['trend', '3 · Climate context', 'Long-term patterns and broader evidence for the region.', 'Example: heavy-rain days have become more frequent over several decades.']].map(([ic, h, d, ex]: any) => (
            <div key={h} className="rounded-xl bg-green-50/60 p-4"><div className="flex items-center gap-2 font-display font-bold text-ink"><Icon n={ic} size={17} className="text-forest" />{h}</div><p className="text-sm text-stone-700 mt-1.5">{d}</p><p className="text-xs text-stone-500 mt-2">{ex}</p></div>
          ))}
        </div>
        <p className="text-xs text-stone-500 mt-3">A single storm or hot day cannot be blamed on climate change. Climate context describes how the odds of such events shift over many years.</p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-3 min-w-0">
          <CardTitle icon="trend" right={<DemoTag label="Illustrative series, not observed data" />}>Historical trend, 1990–2024</CardTitle>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={TREND} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EFE4" vertical={false} />
              <XAxis dataKey="year" {...ax} /><YAxis {...ax} />
              <Tooltip content={<ChartTip units={{ 'Hot days': ' days', 'Heavy-rain days': ' days' }} />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="Hot days" stroke="#EA580C" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Heavy-rain days" stroke="#0284C7" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-stone-500 mt-1">Days per year above a local threshold. Demo values to show how a real dataset would be displayed.</p>
        </Card>
        <Card className="p-5 lg:col-span-2 bg-gradient-to-br from-green-50 to-white">
          <CardTitle icon="info">{t('Understand the event')}</CardTitle>
          <h4 className="font-display font-bold text-lg text-ink">{e.title}</h4>
          <p className="text-sm text-stone-700 mt-2">{e.simple}</p>
          <div className="mt-4 rounded-xl bg-white border border-stone-200/70 p-3 text-sm"><b className="text-ink">For your {t(profile.crop)}: </b><span className="text-stone-600">{e.farm}</span></div>
        </Card>
      </div>
    </div>
  );
}

/* ---------- Voice ---------- */
const SAMPLES: any = { en: ['Will it rain tomorrow?', 'What should I do for my paddy crop?', 'Will this heat affect my crops?'], ta: ['நாளைக்கு மழை பெய்யுமா?', 'என் பயிருக்கு என்ன பாதிப்பு ஏற்படும்?', 'இந்த வெப்பம் என் பயிரைப் பாதிக்குமா?'] };
function voiceReply(q: string, lang: string, ctx: any) {
  const { profile, w, risk, t } = ctx;
  const ta = lang === 'ta' || /[஀-௿]/.test(q);
  const tm = w[1], loc = profile.location.split(',')[0];
  const crop = ta ? TA[profile.crop] : profile.crop, stage = ta ? TA[profile.stage] : profile.stage.toLowerCase();
  const top = risk.top; const topN = ta ? TA[RISK_EN[top.key]] : RISK_EN[top.key].toLowerCase();
  if (/rain|மழை/i.test(q)) return ta
    ? `மாதிரி முன்னறிவிப்பு (${loc}): நாளை மழைக்கு ${tm.prob}% வாய்ப்பு, சுமார் ${tm.rain} மி.மீ. ${crop} (${stage}) பயிருக்கு மருந்து தெளிப்பதைத் தவிர்த்து, வடிகால் வாய்க்கால்களைத் திறந்து வையுங்கள்.`
    : `Sample forecast for ${loc}: about a ${tm.prob}% chance of rain tomorrow, around ${tm.rain} mm. For your ${crop} at the ${stage} stage, avoid spraying and keep drainage channels open.`;
  if (/heat|hot|வெப்ப|வெயில்/i.test(q)) return ta
    ? `நாளை பகல் வெப்பம் சுமார் ${tm.hi}°C. ${crop} (${stage}) பயிருக்கு மதியம் 12–3 மணி வெப்ப அழுத்தம் ஏற்படலாம். அதிகாலை அல்லது மாலை 5 மணிக்குப் பிறகு பாசனம் செய்யுங்கள்.`
    : `Tomorrow's high is about ${tm.hi}°C. Your ${crop} at the ${stage} stage may feel heat stress between 12 and 3 PM. Irrigate early morning or after 5 PM.`;
  if (/பாதிப்பு|affect|impact/i.test(q)) return ta
    ? `தற்போதைய மாதிரி மதிப்பீட்டில் உங்கள் ${crop} பயிருக்கு அதிக ஆபத்து: ${topN} (${top.value}%). மொத்த ஆபத்து மதிப்பெண் ${risk.score}/100.`
    : `In the current sample assessment, the biggest risk to your ${crop} is ${topN} at ${top.value}%. Overall risk score is ${risk.score}/100.`;
  if (/what should|do for|action|crop|பயிர்|என்ன செய்/i.test(q)) return ta
    ? `${crop} (${stage}) பயிருக்கு: ${ACT_TA[top.key]} இது மாதிரி ஆலோசனை மட்டுமே.`
    : `For your ${crop} at the ${stage} stage: ${ACT[top.key]} ${CROP_TIP[profile.crop]} This is demo advice.`;
  return ta ? 'வானிலை, மழை, வெப்பம் அல்லது உங்கள் பயிர் பற்றி கேளுங்கள். உதாரணம்: “நாளைக்கு மழை பெய்யுமா?”' : 'Try asking about rain, heat, or what to do for your crop. For example: “Will it rain tomorrow?”';
}
const ACT_TA: any = { heat: 'அதிகாலை அல்லது மாலையில் பாசனம் செய்யுங்கள்; மதிய நேரத்தில் மருந்து தெளிக்காதீர்கள்.', drought: 'உடனே பாசனத்தைத் திட்டமிட்டு, மூடாக்கு இடுங்கள்.', flood: 'கனமழைக்கு முன் வடிகால் வாய்க்கால்களைச் சுத்தம் செய்யுங்கள்.', rain: 'மழை நிற்கும் வரை உரம் மற்றும் மருந்து தெளிப்பதைத் தள்ளி வையுங்கள்.', wind: 'உயரமான செடிகளுக்கு முட்டுக் கொடுங்கள்.' };

function VoicePage() {
  const { profile, t, toast } = useApp();
  const ctx = useApp();
  const [vlang, setVlang] = useState(profile.lang === 'ta' ? 'ta' : 'en');
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [thinking, setThinking] = useState(false);
  const [hist, setHist] = useState<any[]>([]);
  const [text, setText] = useState('');
  const [mode, setMode] = useState('');
  const recRef = useRef<any>(null); const timers = useRef<any[]>([]); const idx = useRef(0);
  const supported = !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  useEffect(() => () => { timers.current.forEach(clearTimeout); try { recRef.current && recRef.current.abort(); } catch (e) {} }, []);
  const finish = (q: string) => {
    setListening(false); setTranscript('');
    if (!q.trim()) return;
    setHist(h => [...h, { r: 'u', x: q }]); setThinking(true);
    timers.current.push(setTimeout(() => { setHist(h => [...h, { r: 'a', x: voiceReply(q, vlang, ctx) }]); setThinking(false); }, 800));
  };
  const simulate = () => {
    setMode('Simulated voice demo'); setListening(true); setTranscript('');
    const s = SAMPLES[vlang][idx.current++ % 3]; let i = 0;
    timers.current.push(setTimeout(function typ() { i++; setTranscript(s.slice(0, i)); if (i < s.length) timers.current.push(setTimeout(typ, 45)); else timers.current.push(setTimeout(() => finish(s), 500)); }, 700));
  };
  const toggle = () => {
    if (listening) { try { recRef.current && recRef.current.stop(); } catch (e) {} timers.current.forEach(clearTimeout); setListening(false); setTranscript(''); return; }
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SR) {
      try {
        const r = new SR(); r.lang = vlang === 'ta' ? 'ta-IN' : 'en-IN'; r.interimResults = true; r.continuous = false;
        r.onresult = (e: any) => { const x = Array.from(e.results).map((q: any) => q[0].transcript).join(''); setTranscript(x); if (e.results[e.results.length - 1].isFinal) finish(x); };
        r.onerror = () => { toast('Microphone not available here, using the simulated demo'); simulate(); };
        r.onend = () => setListening(false);
        recRef.current = r; setMode('Browser speech recognition'); r.start(); setListening(true); return;
      } catch (e) { /* fall through */ }
    }
    simulate();
  };
  const speak = (x: string) => {
    try {
      const u = new SpeechSynthesisUtterance(x);
      u.lang = vlang === 'ta' ? 'ta-IN' : 'en-IN';
      const voices = speechSynthesis.getVoices();
      const selectedVoice = voices.find((v: SpeechSynthesisVoice) => {
        const lang = v.lang.toLowerCase().replace('_', '-');
        const name = v.name.toLowerCase();
        return vlang === 'ta'
          ? lang.startsWith('ta') || name.includes('tamil')
          : lang.startsWith('en');
      });
      if (selectedVoice) u.voice = selectedVoice;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) { toast('Speech playback is not available'); }
  };
  const last = [...hist].reverse().find(m => m.r === 'a');
  return (
    <div className="space-y-5">
      <Header title={t('Voice Assistant')} sub={profile.location} tag />
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-6 lg:col-span-3 text-center">
          <h2 className="font-display font-extrabold text-2xl text-ink">{vlang === 'ta' ? TA['Talk to ClimateCrop AI'] : 'Talk to ClimateCrop AI'}</h2>
          <p className="text-sm text-stone-600 mt-1">{vlang === 'ta' ? TA['Ask about weather, crop risks, or what you should do next.'] : 'Ask about weather, crop risks, or what you should do next.'}</p>
          <p className="text-xs font-semibold text-stone-500 mt-3">Voice language</p>
          <div className="inline-flex rounded-xl bg-stone-100 p-1 mt-4" role="group" aria-label="Voice language">
            {[['en', 'English'], ['ta', 'தமிழ்']].map(([k, l]) => <button key={k} onClick={() => setVlang(k)} className={'px-4 py-1.5 rounded-lg text-sm font-semibold transition ' + (vlang === k ? 'bg-white text-forest shadow-sm' : 'text-stone-500')}>{l}</button>)}
          </div>
          <div className="relative mx-auto mt-6 h-36 w-36 grid place-items-center">
            {listening && <><span className="absolute inset-4 rounded-full bg-fresh/40 ring-pulse" /><span className="absolute inset-4 rounded-full bg-fresh/30 ring-pulse" style={{ animationDelay: '.6s' }} /></>}
            <button onClick={toggle} aria-pressed={listening} aria-label={listening ? 'Stop listening' : 'Start listening'} className={'relative h-24 w-24 rounded-full text-white grid place-items-center shadow-xl transition ' + (listening ? 'bg-red-600' : 'bg-forest hover:bg-green-800')}><Icon n={listening ? 'x' : 'mic'} size={38} /></button>
          </div>
          <p className="text-sm font-semibold text-ink mt-1" aria-live="polite">{listening ? (vlang === 'ta' ? 'கேட்கிறேன்…' : 'Listening…') : thinking ? (vlang === 'ta' ? 'யோசிக்கிறேன்…' : 'Thinking…') : (vlang === 'ta' ? 'பேச மைக்கை அழுத்துங்கள்' : 'Tap the microphone to speak')}</p>
          <div className="mt-3 min-h-[52px] rounded-xl bg-stone-50 border border-dashed border-stone-300 px-4 py-3 text-sm text-stone-700 text-left"><span className="block text-[10px] font-bold uppercase tracking-wide text-stone-400 mb-0.5">Speech to text</span>{transcript || <span className="text-stone-400">Your words appear here</span>}</div>
          <p className="text-[11px] text-stone-500 mt-2">{mode ? `Mode: ${mode}.` : supported ? 'Your browser supports speech recognition.' : 'Speech recognition is not supported here, so a simulated voice demo will run.'}</p>
          <div className="mt-4 flex flex-wrap gap-2 justify-center">{SAMPLES[vlang].map((s: string) => <button key={s} onClick={() => finish(s)} className="rounded-full bg-green-50 text-forest text-xs font-semibold px-3 py-1.5 hover:bg-green-100">{s}</button>)}</div>
          <form className="flex gap-2 mt-4" onSubmit={e => { e.preventDefault(); finish(text); setText(''); }}>
            <input id="vtext" value={text} onChange={e => setText(e.target.value)} placeholder={vlang === 'ta' ? 'அல்லது இங்கே தட்டச்சு செய்யுங்கள்' : 'Or type your question'} className={selCls} aria-label="Type a question" />
            <button className="rounded-xl bg-forest text-white px-4 grid place-items-center" aria-label="Send"><Icon n="send" size={18} /></button>
          </form>
        </Card>
        <div className="lg:col-span-2 space-y-4 min-w-0">
          <Card className="p-5">
            <CardTitle icon="sparkle" right={<DemoTag label="Scripted replies" />}>AI response</CardTitle>
            {thinking ? <div className="skel h-20" /> : last ? (
              <div className="page-in"><p className="text-sm text-ink leading-relaxed">{last.x}</p><button onClick={() => speak(last.x)} className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline"><Icon n="volume" size={14} />Read aloud</button></div>
            ) : <Empty icon="mic" title="No answer yet" hint="Ask a question by voice or text and the reply shows here." />}
          </Card>
          <Card className="p-5">
            <CardTitle icon="chat" right={hist.length > 0 && <button onClick={() => setHist([])} className="text-xs font-semibold text-stone-500 hover:text-forest">Clear</button>}>Conversation</CardTitle>
            {hist.length === 0 ? <p className="text-sm text-stone-500">Your conversation history will appear here.</p> : (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">{hist.map((m, i) => <div key={i} className={'flex ' + (m.r === 'u' ? 'justify-end' : 'justify-start')}><div className={'max-w-[88%] rounded-2xl px-3.5 py-2 text-sm ' + (m.r === 'u' ? 'bg-forest text-white rounded-br-md' : 'bg-stone-100 text-ink rounded-bl-md')}>{m.x}</div></div>)}</div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------- Settings ---------- */
function SettingsPage() {
  const { profile, setProfile, t, toast, resetAll } = useApp();
  const [d, setD] = useState(profile);
  const up = (k: string, v: string) => setD((x: any) => ({ ...x, [k]: v }));
  return (
    <div className="space-y-5 max-w-3xl">
      <Header title={t('Farm Settings')} sub="Saved in this browser only" />
      <Card className="p-5 sm:p-6">
        <form onSubmit={e => { e.preventDefault(); setProfile({ ...d, name: d.name.trim() || 'Farmer' }); toast('Farm profile saved'); }} className="grid gap-4 sm:grid-cols-2">
          <Field id="sname" label={t('Farmer name')}><input id="sname" className={selCls} value={d.name} onChange={e => up('name', e.target.value)} /></Field>
          <Field id="sloc" label="Farm location"><input id="sloc" list="loclist" className={selCls} value={d.location} onChange={e => up('location', e.target.value)} /></Field>
          <Field id="slang" label={t('Preferred language')}><select id="slang" className={selCls} value={d.lang} onChange={e => up('lang', e.target.value)}><option value="en">English</option><option value="ta">தமிழ்</option></select></Field>
          <Field id="scrop" label={t('Primary crop')}><select id="scrop" className={selCls} value={d.crop} onChange={e => up('crop', e.target.value)}>{CROPS.map(c => <option key={c} value={c}>{t(c)}</option>)}</select></Field>
          <Field id="ssize" label={t('Farm size (optional)')}><input id="ssize" className={selCls} placeholder="e.g. 2.5 acres" value={d.size} onChange={e => up('size', e.target.value)} /></Field>
          <Field id="sstage" label={t('Growth stage')}><select id="sstage" className={selCls} value={d.stage} onChange={e => up('stage', e.target.value)}>{STAGES.map(c => <option key={c} value={c}>{t(c)}</option>)}</select></Field>
          <div className="sm:col-span-2 flex flex-wrap gap-3 pt-1">
            <button className="rounded-xl bg-forest text-white font-semibold px-6 py-2.5 hover:bg-green-800 flex items-center gap-2"><Icon n="check" size={18} />{t('Save')}</button>
            <button type="button" onClick={() => { resetAll(); setD(DEFAULT_PROFILE); }} className="rounded-xl border border-stone-300 text-stone-700 font-semibold px-4 py-2.5 hover:bg-stone-50 flex items-center gap-2"><Icon n="reset" size={16} />Reset demo data</button>
          </div>
        </form>
      </Card>
      <Card className="p-5 text-sm text-stone-600"><h3 className="font-display font-bold text-ink mb-1">About this prototype</h3><p>ClimateCrop AI uses sample weather and a transparent rule-based risk model. Nothing here is a live forecast or professionally verified advice. Tamil translation covers the main labels and the voice replies.</p></Card>
    </div>
  );
}

/* ---------- Alerts drawer ---------- */
function AlertsDrawer() {
  const { alerts, alertsOpen, closeAlerts, markRead, dismiss, markAll, t } = useApp();
  const [f, setF] = useState(-1);
  if (!alertsOpen) return null;
  const list = alerts.filter((a: any) => f < 0 || a.sev === f);
  const unread = alerts.filter((a: any) => !a.read).length;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Notifications">
      <div className="absolute inset-0 bg-ink/40" onClick={closeAlerts} />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-cream shadow-2xl flex flex-col page-in" style={{ paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        <div className="px-5 py-4 flex items-center justify-between border-b border-stone-200 bg-white">
          <div><h2 className="font-display font-extrabold text-lg text-ink">{t('Notifications')}</h2><p className="text-xs text-stone-500">{unread} unread · <DemoTag label="Sample alerts" /></p></div>
          <button onClick={closeAlerts} aria-label="Close" className="h-9 w-9 grid place-items-center rounded-lg hover:bg-stone-100"><Icon n="x" size={20} /></button>
        </div>
        <div className="px-5 py-3 flex flex-wrap gap-2 items-center">
          {[[-1, t('All')], [3, t('Severe')], [2, t('High')], [1, t('Moderate')], [0, t('Low')]].map(([k, l]: any) => <button key={k} onClick={() => setF(k)} className={'rounded-full px-3 py-1 text-xs font-semibold border transition ' + (f === k ? 'bg-forest text-white border-forest' : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-50')}>{l}</button>)}
          <button onClick={markAll} className="ml-auto text-xs font-semibold text-forest hover:underline">{t('Mark all read')}</button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3">
          {list.length === 0 ? <Empty icon="bell" title="No alerts here" hint="Nothing matches this filter, or all alerts have been dismissed." /> : list.map((a: any) => (
            <Card key={a.id} className={'p-4 ' + (a.read ? 'opacity-70' : '')} style={{ borderLeft: `4px solid ${LCOL[a.sev]}` }}>
              <div className="flex items-start gap-3">
                <span className="grid place-items-center h-9 w-9 shrink-0 rounded-lg" style={{ background: LCOL[a.sev] + '1A', color: LCOL[a.sev] }}><Icon n={a.icon} size={18} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap"><h3 className="font-semibold text-sm text-ink">{a.title}</h3><Pill level={a.sev} />{!a.read && <span className="h-2 w-2 rounded-full bg-fresh" aria-label="Unread" />}</div>
                  <p className="text-xs text-stone-500 mt-0.5">{a.when} · {t(a.crop)} · {a.location}</p>
                  <p className="text-sm text-stone-700 mt-2">{a.body}</p>
                  <p className="text-sm mt-1.5"><b className="text-ink">Action: </b><span className="text-stone-600">{a.action}</span></p>
                  <div className="flex gap-3 mt-3 text-xs font-semibold">
                    {!a.read && <button onClick={() => markRead(a.id)} className="text-forest hover:underline">Mark as read</button>}
                    <button onClick={() => dismiss(a.id)} className="text-stone-500 hover:text-red-600">Dismiss</button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </aside>
    </div>
  );
}

/* ---------- Shell ---------- */
const NAV = [['dashboard', 'Dashboard', 'dashboard'], ['weather', 'Weather Forecast', 'sun'], ['risk', 'Crop Risk', 'leaf'], ['advisor', 'Crop Advisor', 'sparkle'], ['insights', 'Climate Insights', 'globe'], ['voice', 'Voice Assistant', 'mic'], ['farm-settings', 'Settings', 'sliders']];
const PAGES: any = { dashboard: Dashboard, weather: WeatherPage, risk: RiskPage, advisor: AdvisorPage, insights: InsightsPage, voice: VoicePage, 'farm-settings': SettingsPage };

function Logo() {
  return <div className="flex items-center gap-2.5"><span className="grid place-items-center h-9 w-9 rounded-xl bg-forest text-white"><Icon n="leaf" size={20} /></span><span className="font-display font-extrabold text-[17px] text-ink leading-none">ClimateCrop <span className="text-forest">AI</span></span></div>;
}

function App() {
  const [profile, setProfileRaw] = useState<any>(() => load('cc_profile', DEFAULT_PROFILE));
  const [alertSt, setAlertSt] = useState<any>(() => load('cc_alerts', { read: [], dismissed: [] }));
  const [page, setPage] = useState<string>(() => { const h = (location.hash || '').replace('#', ''); return PAGES[h] ? h : 'dashboard'; });
  const [nav, setNav] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [toasts, setToasts] = useState<any[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => { const x = setTimeout(() => setReady(true), 700); return () => clearTimeout(x); }, []);
  useEffect(() => { const f = () => { const h = (location.hash || '').replace('#', ''); if (PAGES[h]) setPage(h); }; window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  useEffect(() => { save('cc_profile', profile); }, [profile]);
  useEffect(() => { save('cc_alerts', alertSt); }, [alertSt]);

  const toast = useCallback((m: string) => { const id = Math.random(); setToasts(x => [...x, { id, m }]); setTimeout(() => setToasts(x => x.filter(y => y.id !== id)), 2800); }, []);
  const t = useCallback((s: any) => (s == null ? '' : profile.lang === 'ta' ? (TA[s] || s) : s), [profile.lang]);
  const patch = (p: any) => setProfileRaw((x: any) => ({ ...x, ...p }));
  const go = (p: string) => { setPage(p); setNav(false); try { location.hash = p; } catch (e) {} window.scrollTo({ top: 0 }); };
  const w = useMemo(() => getWeather(profile.location), [profile.location]);
  const risk = useMemo(() => computeRisk(w, profile.crop, profile.stage), [w, profile.crop, profile.stage]);
  const alerts = useMemo(() => ALERT_T.filter(a => !alertSt.dismissed.includes(a.id)).map(a => ({
    ...a, read: alertSt.read.includes(a.id), crop: a.crop || profile.crop, location: profile.location.split(',')[0],
    when: `${dayName(a.d, 'en')} ${dateNum(a.d)}, ${a.time}`, body: a.text(w),
  })), [alertSt, profile.crop, profile.location, w]);
  const unread = alerts.filter((a: any) => !a.read).length;
  const markRead = (id: string) => setAlertSt((s: any) => ({ ...s, read: [...new Set([...s.read, id])] }));
  const dismiss = (id: string) => { setAlertSt((s: any) => ({ ...s, dismissed: [...s.dismissed, id] })); toast('Alert dismissed'); };
  const markAll = () => { setAlertSt((s: any) => ({ ...s, read: ALERT_T.map(a => a.id) })); toast('All alerts marked as read'); };
  const resetAll = () => { setProfileRaw(DEFAULT_PROFILE); setAlertSt({ read: [], dismissed: [] }); toast('Demo data reset'); };
  const ctx = { profile, patch, setProfile: setProfileRaw, t, w, risk, go, toast, alerts, alertsOpen, openAlerts: () => setAlertsOpen(true), closeAlerts: () => setAlertsOpen(false), markRead, dismiss, markAll, resetAll };
  const Page = PAGES[page];

  return (
    <AppCtx.Provider value={ctx}>
      <datalist id="loclist">{Object.keys(LOC).map(l => <option key={l} value={l} />)}</datalist>
      <div className="min-h-screen lg:flex">
        {nav && <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={() => setNav(false)} />}
        <aside className={'fixed z-50 top-0 left-0 h-full w-72 bg-white border-r border-stone-200/70 flex flex-col transition-transform lg:sticky lg:h-screen lg:translate-x-0 lg:z-20 lg:shrink-0 ' + (nav ? 'translate-x-0' : '-translate-x-full')} style={{ paddingTop: 'env(safe-area-inset-top, 0px)', paddingLeft: 'env(safe-area-inset-left, 0px)' }} aria-label="Main navigation">
          <div className="px-5 py-5 flex items-center justify-between"><Logo /><button onClick={() => setNav(false)} className="lg:hidden h-9 w-9 grid place-items-center rounded-lg hover:bg-stone-100" aria-label="Close menu"><Icon n="x" size={20} /></button></div>
          <nav className="px-3 flex-1 overflow-y-auto space-y-1">
            {NAV.map(([id, label, ic]) => (
              <button key={id} onClick={() => go(id)} aria-current={page === id ? 'page' : undefined} className={'w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ' + (page === id ? 'bg-forest text-white shadow-md shadow-green-900/15' : 'text-stone-600 hover:bg-green-50 hover:text-forest')}>
                <Icon n={ic} size={19} />{t(label)}
              </button>
            ))}
          </nav>
          <div className="p-4 m-3 rounded-2xl bg-green-50">
            <button onClick={() => go('farm-settings')} className="flex items-center gap-3 w-full text-left">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-forest text-white font-display font-bold">{(profile.name || 'F').charAt(0).toUpperCase()}</span>
              <span className="min-w-0"><span className="block text-sm font-bold text-ink truncate">{profile.name === 'Farmer' ? t('Farmer') : profile.name}</span><span className="block text-xs text-stone-500 truncate">{t(profile.crop)} · {profile.location.split(',')[0]}</span></span>
            </button>
            <p className="text-[10px] text-stone-500 mt-3 leading-snug">From Weather Warnings to Smarter Crop Decisions.</p>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <header className="sticky z-30 bg-cream/90 backdrop-blur border-b border-stone-200/60" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
            <div className="gutter py-3 flex items-center gap-2 sm:gap-3 max-w-[1280px] mx-auto">
              <button onClick={() => setNav(true)} className="lg:hidden h-10 w-10 grid place-items-center rounded-xl bg-white border border-stone-200" aria-label="Open menu"><Icon n="menu" size={20} /></button>
              <div className="hidden sm:block lg:hidden"><Logo /></div>
              <div className="hidden md:flex lg:flex items-center gap-1.5 rounded-xl bg-white border border-stone-200 px-3 py-2 text-sm font-semibold text-ink min-w-0"><Icon n="pin" size={15} className="text-forest shrink-0" /><span className="truncate">{profile.location}</span></div>
              <div className="ml-auto flex items-center gap-2">
                <div className="inline-flex rounded-xl bg-white border border-stone-200 p-0.5" role="group" aria-label="Language">
                  {[['en', 'EN'], ['ta', 'தமிழ்']].map(([k, l]) => <button key={k} onClick={() => { patch({ lang: k }); toast(k === 'ta' ? 'மொழி தமிழுக்கு மாற்றப்பட்டது' : 'Language set to English'); }} className={'px-3 py-1.5 rounded-[10px] text-xs font-bold transition ' + (profile.lang === k ? 'bg-forest text-white' : 'text-stone-500 hover:text-forest')}>{l}</button>)}
                </div>
                <button onClick={() => setAlertsOpen(true)} className="relative h-10 w-10 grid place-items-center rounded-xl bg-white border border-stone-200 hover:bg-green-50" aria-label={`Notifications, ${unread} unread`}>
                  <Icon n="bell" size={19} />{unread > 0 && <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-orange-500 text-white text-[10px] font-bold grid place-items-center num">{unread}</span>}
                </button>
                <button onClick={() => go('farm-settings')} className="h-10 w-10 grid place-items-center rounded-full bg-forest text-white font-display font-bold" aria-label="Farmer profile">{(profile.name || 'F').charAt(0).toUpperCase()}</button>
              </div>
            </div>
          </header>
          <main className="gutter py-5 sm:py-7 max-w-[1280px] mx-auto" style={{ paddingBottom: 'calc(2rem + env(safe-area-inset-bottom, 0px))' }}>
            {!ready ? <Skeleton /> : <div key={page} className="page-in"><Page /></div>}
          </main>
        </div>
      </div>
      <AlertsDrawer />
      <div className="fixed z-[70] left-0 right-0 bottom-0 flex flex-col items-center gap-2 pointer-events-none px-4" style={{ paddingBottom: 'calc(16px + env(safe-area-inset-bottom, 0px))' }} aria-live="polite">
        {toasts.map(x => <div key={x.id} className="toast-in pointer-events-auto flex items-center gap-2 rounded-xl bg-ink text-white text-sm font-semibold px-4 py-2.5 shadow-xl"><Icon n="check" size={16} className="text-fresh" />{x.m}</div>)}
      </div>
    </AppCtx.Provider>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
