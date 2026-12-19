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
  volumeX: ['M11 5 6 9H2v6h4l5 4V5z', 'm22 9-6 6', 'm16 9 6 6'],
  reset: ['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5'],
  office: ['M3 21h18', 'M5 21V7l7-4 7 4v14', 'M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4', 'M9 9h.01', 'M15 9h.01', 'M9 13h.01', 'M15 13h.01'],
  phone: ['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.32 1.7.59 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.16a2 2 0 0 1 2.11-.45c.8.27 1.64.47 2.5.59A2 2 0 0 1 22 16.92z'],
  phoneCall: ['M15.05 5A5 5 0 0 1 19 8.95', 'M15.05 1A9 9 0 0 1 23 8.94', 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.86.32 1.7.59 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.16a2 2 0 0 1 2.11-.45c.8.27 1.64.47 2.5.59A2 2 0 0 1 22 16.92z'],
  idCard: ['M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z', 'M7 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0z', 'M6 15a3 3 0 0 1 6 0', 'M15 10h4', 'M15 14h3'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'm9 12 2 2 4-4'],
  megaphone: ['m3 11 18-5v12L3 13v-2z', 'M11.6 16.8a3 3 0 1 1-5.8-1.6'],
  fileText: ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6', 'M16 13H8', 'M16 17H8', 'M10 9H8'],
  plus: ['M12 5v14', 'M5 12h14'],
  trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6', 'M10 11v6', 'M14 11v6'],
  edit: ['M12 20h9', 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z'],
  play: ['m6 4 14 8-14 8V4z'],
  stop: ['M6 6h12v12H6z'],
  search: ['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'm21 21-4.35-4.35'],
  users: ['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M22 21v-2a4 4 0 0 0-3-3.87', 'M16 3.13a4 4 0 0 1 0 7.75'],
  lock: ['M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z', 'M8 11V7a4 4 0 0 1 8 0v4'],
  chevronDown: ['m6 9 6 6 6-6'],
  chevronUp: ['m18 15-6-6-6 6'],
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
  'Farmer Office Center': 'விவசாயிகள் அலுவலக மையம்', 'Farmer ID': 'விவசாயி அடையாள எண்', 'Farmer Name': 'விவசாயி பெயர்',
  'Age': 'வயது', 'District': 'மாவட்டம்', 'Village': 'கிராமம்', 'Phone Number': 'தொலைபேசி எண்',
  'Government Schemes': 'அரசு திட்டங்கள்', 'Publish': 'வெளியிடு', 'AI Agent Calls': 'AI முகவர் அழைப்புகள்',
  'Call Logs': 'அழைப்புப் பதிவுகள்', 'Register Farmer': 'விவசாயி பதிவு', 'How to Apply': 'விண்ணப்பிக்கும் முறை',
  'Required Documents': 'தேவையான ஆவணங்கள்', 'Official Broadcast': 'அதிகாரப்பூர்வ அறிவிப்பு',
  'Published': 'வெளியிடப்பட்டது', 'Draft': 'வரைவு', 'Stop': 'நிறுத்து', 'Read aloud': 'சத்தமாக வாசி',
  /* --- Common & Dashboard --- */
  'Action': 'நடவடிக்கை', 'Action:': 'நடவடிக்கை:', 'View all': 'அனைத்தையும் பார்', 'today': 'இன்று',
  'Peak:': 'உச்சம்:', 'Alert': 'எச்சரிக்கை', 'Tomorrow:': 'நாளை:', 'High °C': 'அதிகம் °C', 'Low °C': 'குறைவு °C',
  'Rain mm': 'மழை மி.மீ.', 'See how this is calculated →': 'இது எவ்வாறு கணக்கிடப்படுகிறது →',
  'You\'re all caught up': 'புதிய எச்சரிக்கைகள் இல்லை', 'No unread alerts. New weather warnings will show up here.': 'படிக்காத எச்சரிக்கைகள் இல்லை. புதிய வானிலை எச்சரிக்கைகள் இங்கே தோன்றும்.',
  'No action needed': 'நடவடிக்கை தேவையில்லை', 'Conditions look comfortable for this crop right now.': 'இந்தப் பயிருக்கு தற்போதைய வானிலை சாதகமாக உள்ளது.',
  'All weather values and risk scores in this prototype are sample data, not live readings.': 'இந்த முன்மாதிரியில் உள்ள அனைத்து வானிலை மற்றும் ஆபத்து மதிப்புகளும் மாதிரி தரவுகளே; நேரடி அளவீடுகள் அல்ல.',
  'Ask in Tamil, Hindi, Telugu, Kannada, Malayalam, or English.': 'தமிழ், இந்தி, தெலுங்கு, கன்னடம், மலையாளம் அல்லது ஆங்கிலத்தில் கேளுங்கள்.',
  'From Weather Warnings to Smarter Crop Decisions.': 'வானிலை எச்சரிக்கைகளிலிருந்து சிறந்த பயிர் முடிவுகளுக்கு.',
  'Sample forecast, not live data': 'மாதிரி முன்னறிவிப்பு, நேரடி தரவு அல்ல',
  'Sample alerts': 'மாதிரி எச்சரிக்கைகள்',
  'Pending Officer Publish': 'அதிகாரி வெளியீட்டிற்காக காத்திருக்கிறது',
  'Government schemes and official rain/climate AI calls are held in Draft until the Admin Officer clicks Publish.': 'நிர்வாக அதிகாரி “வெளியிடு” பட்டனை அழுத்தும் வரை அரசு திட்டங்களும் AI அழைப்புகளும் வரைவு நிலையில் இருக்கும்.',
  'Open Office Center →': 'அலுவலக மையத்தைத் திற →',
  'Listen Announcement': 'அறிவிப்பைக் கேள்',
  'Hide': 'மறை',
  'Portal': 'இணையதளம்',
  'Helpline': 'உதவி எண்',
  'Admin': 'நிர்வாகி',
  'Cancel': 'ரத்து',
  'Close': 'மூடு',
  'Clear': 'அழி',
  'Delete': 'நீக்கு',
  'Edit': 'திருத்து',
  'Search': 'தேடு',
  /* --- Weather --- */
  'low': 'குறைந்த', 'Temperature (°C)': 'வெப்பநிலை (°C)', 'Rainfall (mm) and chance (%)': 'மழை (மி.மீ.) மற்றும் வாய்ப்பு (%)',
  'Humidity (%) and wind (km/h)': 'ஈரப்பதம் (%) மற்றும் காற்று (கி.மீ./மணி)', 'Rain': 'மழை', 'Chance': 'வாய்ப்பு',
  /* --- Crop Risk --- */
  'Risk summary': 'ஆபத்து சுருக்கம்', 'Highest risk:': 'அதிக ஆபத்து:', 'No action needed. Keep watching the forecast.': 'நடவடிக்கை தேவையில்லை. முன்னறிவிப்பைத் தொடர்ந்து கவனியுங்கள்.',
  'Rule-based, not a trained model': 'விதி அடிப்படையிலானது, பயிற்சியளிக்கப்பட்ட மாதிரி அல்ல',
  'How the score is calculated': 'மதிப்பெண் எவ்வாறு கணக்கிடப்படுகிறது',
  'Risk': 'ஆபத்து', 'Rule input (sample)': 'விதி உள்ளீடு (மாதிரி)', 'Base': 'அடிப்படை', 'Crop ×': 'பயிர் ×', 'Stage ×': 'நிலை ×', 'Result': 'முடிவு',
  'Overall risk by crop and stage': 'பயிர் மற்றும் நிலை வாரியான மொத்த ஆபத்து',
  'Select any cell to switch the whole app to that crop and stage.': 'அந்தப் பயிர் மற்றும் நிலைக்கு முழு செயலியையும் மாற்ற ஏதேனும் ஒரு கட்டத்தைத் தேர்ந்தெடுக்கவும்.',
  /* --- Crop Advisor --- */
  'Weather conditions': 'வானிலை நிலைகள்', 'Working…': 'செயல்படுகிறது…',
  'Advice is generated from fixed demo rules. It is not professionally verified.': 'ஆலோசனை நிலையான மாதிரி விதிகளால் உருவாக்கப்படுகிறது. இது தொழில்முறை சரிபார்ப்பு பெற்றதல்ல.',
  'No advice yet': 'இன்னும் ஆலோசனை இல்லை', 'Demo advice': 'மாதிரி ஆலோசனை', 'Scripted replies': 'முன்பதிவு பதில்கள்',
  'Follow-up chat': 'தொடர் உரையாடல்', 'Ask about this advice': 'இந்த ஆலோசனை பற்றி கேளுங்கள்',
  'Try one of the quick questions below.': 'கீழே உள்ள விரைவுக் கேள்விகளில் ஒன்றை முயற்சிக்கவும்.',
  'Type your question': 'உங்கள் கேள்வியை தட்டச்சு செய்யுங்கள்',
  /* --- Climate Insights --- */
  'On the farm:': 'பண்ணையில்:', 'Watch for:': 'கவனிக்க வேண்டியவை:',
  'Weather forecast vs crop risk vs climate context': 'வானிலை முன்னறிவிப்பு vs பயிர் ஆபத்து vs காலநிலை பின்னணி',
  '1 · Weather forecast': '1 · வானிலை முன்னறிவிப்பு', 'What may happen in the coming days.': 'அடுத்த சில நாட்களில் என்ன நடக்கலாம்.',
  'Example: 38 mm of rain forecast on day 4.': 'உதாரணம்: 4-ஆம் நாளில் 38 மி.மீ. மழை வாய்ப்பு.',
  '2 · Crop risk': '2 · பயிர் ஆபத்து', 'How that weather could affect the crop you selected.': 'அந்த வானிலை நீங்கள் தேர்ந்தெடுத்த பயிரை எவ்வாறு பாதிக்கும்.',
  '3 · Climate context': '3 · காலநிலை பின்னணி', 'Long-term patterns and broader evidence for the region.': 'பகுதியின் நீண்ட கால வடிவங்கள் மற்றும் ஆதாரங்கள்.',
  'Example: heavy-rain days have become more frequent over several decades.': 'உதாரணம்: பல தசாப்தங்களில் கனமழை நாட்கள் அதிகரித்துள்ளன.',
  'A single storm or hot day cannot be blamed on climate change. Climate context describes how the odds of such events shift over many years.': 'ஒரு புயல் அல்லது வெப்ப நாளை மட்டும் காலநிலை மாற்றம் என கூற முடியாது. பல ஆண்டுகளில் இத்தகைய நிகழ்வுகளின் வாய்ப்பு எவ்வாறு மாறுகிறது என்பதைக் குறிக்கிறது.',
  'Illustrative series, not observed data': 'விளக்கத் தொடர், நேரடி தரவு அல்ல',
  'Historical trend, 1990–2024': 'வரலாற்றுப் போக்கு, 1990–2024',
  'Days per year above a local threshold. Demo values to show how a real dataset would be displayed.': 'உள்ளூர் அளவுகோலுக்கு மேல் உள்ள ஆண்டு நாட்கள் (மாதிரி மதிப்புகள்).',
  'Hot days': 'வெப்ப நாட்கள்', 'Heavy-rain days': 'கனமழை நாட்கள்', 'For your': 'உங்கள் பயிருக்கு:',
  /* --- Voice --- */
  'Regional AI Voice': 'பிராந்திய AI குரல்', 'AI response': 'AI பதில்', 'Conversation': 'உரையாடல்',
  'No answer yet': 'இன்னும் பதில் இல்லை', 'Ask a question in English, Tamil, Hindi, Telugu, Kannada, or Malayalam.': 'ஆங்கிலம், தமிழ், இந்தி, தெலுங்கு, ಕನ್ನಡ அல்லது மலையாளத்தில் கேளுங்கள்.',
  'Your conversation history will appear here.': 'உங்கள் உரையாடல் வரலாறு இங்கே தோன்றும்.',
  'Regional Voice Language (6 Indian languages)': 'பிராந்திய குரல் மொழி (6 இந்திய மொழிகள்)',
  'Auto-speak': 'தானாகப் பேசு', 'Voice:': 'குரல்:', 'Your words appear here': 'உங்கள் வார்த்தைகள் இங்கே தோன்றும்',
  /* --- Settings --- */
  'Saved in this browser only': 'இந்த உலாவியில் மட்டுமே சேமிக்கப்பட்டது',
  'Farm location': 'பண்ணை இடம்', 'e.g. 2.5 acres': 'எ.கா. 2.5 ஏக்கர்',
  'Reset demo data': 'மாதிரி தரவை மீட்டமை',
  'About this prototype': 'இந்த முன்மாதிரி பற்றி',
  'ClimateCrop AI uses sample weather and a transparent rule-based risk model. Nothing here is a live forecast or professionally verified advice. Tamil translation covers the whole app and regional voice replies.': 'ClimateCrop AI மாதிரி வானிலை மற்றும் விதி அடிப்படையிலான ஆபத்து மாதிரியைப் பயன்படுத்துகிறது. இதில் உள்ளவை நேரடி முன்னறிவிப்பு அல்லது தொழில்முறை ஆலோசனை அல்ல. தமிழ் மொழிபெயர்ப்பு முழு செயலி மற்றும் குரல் பதில்களையும் உள்ளடக்கியது.',
  /* --- Alerts Drawer --- */
  'unread': 'படிக்காதவை', 'No alerts here': 'இங்கே எச்சரிக்கைகள் இல்லை',
  'Nothing matches this filter, or all alerts have been dismissed.': 'இந்த வடிகட்டிக்குப் பொருந்தும் எச்சரிக்கை இல்லை அல்லது அனைத்தும் நீக்கப்பட்டன.',
  'Mark as read': 'படித்ததாக குறி', 'Dismiss': 'நீக்கு',
  /* --- Farmer Office Center --- */
  'Admin Officer Mode': 'நிர்வாக அதிகாரி முறை',
  'Approve & Publish Alerts + Schemes to Trigger AI Agent Calls': 'AI அழைப்புகளைத் தொடங்க எச்சரிக்கைகள் + திட்டங்களை ஒப்புதல் அளித்து வெளியிடவும்',
  'Farmers': 'விவசாயிகள்', 'Schemes': 'திட்டங்கள்', 'AI Calls': 'AI அழைப்புகள்',
  'Admin Publish & Schemes': 'நிர்வாக வெளியீடு & திட்டங்கள்',
  'Farmer ID Registration': 'விவசாயி அடையாள அட்டை பதிவு',
  'AI Agent Call Logs': 'AI முகவர் அழைப்புப் பதிவுகள்',
  'How to Use': 'பயன்படுத்தும் முறை', 'Hide Instructions': 'வழிமுறைகளை மறை',
  'Currently Published to Farmers': 'தற்போது விவசாயிகளுக்கு வெளியிடப்பட்டுள்ளது',
  'View Call Status': 'அழைப்பு நிலையைப் பார்', 'Unpublish': 'வெளியீட்டை ரத்து செய்',
  '1. Select Climate Alerts': '1. காலநிலை எச்சரிக்கைகளைத் தேர்ந்தெடு',
  '2. Select Government Schemes': '2. அரசு திட்டங்களைத் தேர்ந்தெடு',
  '3. Edit Call Content (Exotel Voice Message)': '3. அழைப்பு செய்தியைத் திருத்து (Exotel குரல் செய்தி)',
  '4. Admin Publish Gate & Exotel Call Dispatch': '4. நிர்வாக வெளியீட்டு அனுமதி & Exotel அழைப்பு அனுப்பல்',
  'Or add custom Rain / Emergency Alert': 'அல்லது புதிய மழை / அவசர எச்சரிக்கையைச் சேர்க்கவும்',
  'Add Scheme': 'திட்டம் சேர்', 'Auto-detected': 'தானாகக் கண்டறியப்பட்டது',
  'Custom Edited': 'தனிப்பயன் திருத்தம்', 'Auto-Generated': 'தானாக உருவாக்கப்பட்டது',
  'Reset to Auto Script': 'தானியங்கி உரைக்கு மீட்டமை',
  'Call Voice Language': 'அழைப்பு குரல் மொழி',
  'Repeat Message on Call': 'அழைப்பில் செய்தியை மீண்டும் ஒலிபரப்பு',
  'Repeat twice (2x — recommended)': 'இருமுறை ஒலிபரப்பு (2x — பரிந்துரை)',
  'Speak once (1x)': 'ஒருமுறை மட்டும் (1x)',
  'Insert field:': 'புலத்தைச் சேர்:',
  'Target district:': 'இலக்கு மாவட்டம்:',
  'Preview Script': 'உரை முன்னோட்டம்',
  'Publish & Call Farmers': 'வெளியிட்டு விவசாயிகளை அழை',
  'Calling via Exotel…': 'Exotel வழியாக அழைக்கிறது…',
  'Configure Exotel': 'Exotel அமைப்பு', 'Update Exotel': 'Exotel புதுப்பி', 'Hide Setup': 'அமைப்பை மறை', 'Recheck': 'மீண்டும் சரிபார்',
  'Quick Test Call:': 'விரைவு சோதனை அழைப்பு:', 'Send 1 Test Call': '1 சோதனை அழைப்பு அனுப்பு', 'Dialing…': 'அழைக்கிறது…',
  'Save & Connect Exotel': 'சேமித்து Exotel இணை', 'Verifying…': 'சரிபார்க்கிறது…',
  'Browser preview if offline': 'ஆஃப்லைனில் உலாவி முன்னோட்டம்',
  'Register Farmer ID Card': 'விவசாயி அடையாள அட்டை பதிவு செய்',
  'Edit Farmer ID Record': 'விவசாயி பதிவைத் திருத்து',
  'Save Changes': 'மாற்றங்களைச் சேமி', 'Cancel edit': 'திருத்தத்தை ரத்து செய்',
  'AI Call Language': 'AI அழைப்பு மொழி',
  'Live Farmer ID Card Preview': 'நேரடி விவசாயி அடையாள அட்டை முன்னோட்டம்',
  'Registered Farmers': 'பதிவு செய்யப்பட்ட விவசாயிகள்',
  'Sample + Local DB': 'மாதிரி + உள்ளூர் தரவு',
  'No farmers found': 'விவசாயிகள் கிடைக்கவில்லை',
  'Register a farmer using the form on the left.': 'இடதுபுற படிவத்தின் மூலம் விவசாயியைப் பதிவு செய்யுங்கள்.',
  'Dial': 'அழை', 'ID Card': 'அட்டை',
  'AI Agent Call Queue & Transcripts': 'AI முகவர் அழைப்பு வரிசை & உரைகள்',
  'Clear logs': 'பதிவுகளை அழி',
  'No AI calls triggered yet': 'இன்னும் AI அழைப்புகள் தொடங்கப்படவில்லை',
  'Go to Admin Publish & Schemes and click Publish to trigger AI Agent calls to registered farmers.': 'விவசாயிகளுக்கு அழைப்பு அனுப்ப “நிர்வாக வெளியீடு & திட்டங்கள்” பிரிவில் “வெளியிடு” என்பதைக் கிளிக் செய்யுங்கள்.',
  'Read Script': 'உரையைப் படி', 'Play Audio': 'ஒலியைக் கேள்',
  'Confirm Official Publish': 'அதிகாரப்பூர்வ வெளியீட்டை உறுதிசெய்',
  'Confirm & Publish': 'உறுதிசெய்து வெளியிடு',
  'Listen to AI Call': 'AI அழைப்பைக் கேள்', 'Stop Audio': 'ஒலியை நிறுத்து',
  'Close Card': 'அட்டையை மூடு',
  'Add Government Scheme': 'அரசு திட்டத்தைச் சேர்', 'Add & Select Scheme': 'சேர்த்து தேர்ந்தெடு',
  'Draft — Waiting for Admin Publish': 'வரைவு — நிர்வாக வெளியீட்டிற்காக காத்திருக்கிறது',
  'Add Government Scheme': 'அரசு திட்டத்தைச் சேர்', 'Add & Select Scheme': 'சேர்த்து தேர்ந்தெடு',
  'Draft — Waiting for Admin Publish': 'வரைவு — நிர்வாக வெளியீட்டிற்காக காத்திருக்கிறது',
  'Demo Call': 'மாதிரி அழைப்பு',
  'Try Demo Call': 'மாதிரி அழைப்பு செய்',
  'Publish & Run Demo Calls': 'வெளியிட்டு மாதிரி அழைப்பு தொடங்கு',
  'End Call': 'அழைப்பை முடி',
  'Replay Call': 'மீண்டும் ஒலிக்க',
  'Mute': 'ஒலி நிறுத்து',
  'Unmute': 'ஒலி இயக்கு',
  'Call Completed': 'அழைப்பு முடிந்தது',
  'Live Call Caption': 'நேரடி அழைப்பு உரை',
  'DEMO CALL': 'மாதிரி அழைப்பு',
  'Receive Calls': 'வரும் அழைப்புகள்',
  'Incoming Farmer Call': 'விவசாயியிடமிருந்து வரும் அழைப்பு',
  'Answer': 'ஏற்கவும்',
  'Decline': 'நிராகரி',
  'Simulate Incoming Call': 'வரும் அழைப்பை சோதி',
  'Callback Requested': 'திரும்ப அழைப்பு கோரிக்கை',
  'Mark Resolved': 'தீர்க்கப்பட்டது',
  'Call Back': 'திரும்ப அழை',
  'Inbound Call Logs': 'வரும் அழைப்புப் பதிவுகள்',
  'Voice language': 'குரல் மொழி',
  'Income Support': 'வருமான ஆதரவு', 'Climate & Crop Insurance': 'பயிர் காப்பீடு',
  'Credit & Loan': 'வேளாண் கடன்', 'Water & Drought Support': 'பாசனம் & வறட்சி ஆதரவு',
  'Energy Subsidy': 'சூரிய சக்தி மானியம்', 'Subsidy': 'மானியம்',
  'FARMER ID CARD': 'விவசாயி அடையாள அட்டை',
};
const LOC_TA: Record<string, string> = {
  'Coimbatore, Tamil Nadu': 'கோயம்புத்தூர், தமிழ்நாடு',
  'Chennai, Tamil Nadu': 'சென்னை, தமிழ்நாடு',
  'Madurai, Tamil Nadu': 'மதுரை, தமிழ்நாடு',
  'Thanjavur, Tamil Nadu': 'தஞ்சாவூர், தமிழ்நாடு',
  'Tiruchirappalli, Tamil Nadu': 'திருச்சிராப்பள்ளி, தமிழ்நாடு',
  'Salem, Tamil Nadu': 'சேலம், தமிழ்நாடு',
  'Erode, Tamil Nadu': 'ஈரோடு, தமிழ்நாடு',
  'Tirunelveli, Tamil Nadu': 'திருநெல்வேலி, தமிழ்நாடு',
  'Udhagamandalam (Ooty), Tamil Nadu': 'உதகமண்டலம் (ஊட்டி), தமிழ்நாடு',
  'Coimbatore': 'கோயம்புத்தூர்', 'Chennai': 'சென்னை', 'Madurai': 'மதுரை', 'Thanjavur': 'தஞ்சாவூர்',
  'Tiruchirappalli': 'திருச்சிராப்பள்ளி', 'Salem': 'சேலம்', 'Erode': 'ஈரோடு', 'Tirunelveli': 'திருநெல்வேலி',
  'Udhagamandalam (Ooty)': 'உதகமண்டலம் (ஊட்டி)', 'Nilgiris (Ooty)': 'நீலகிரி (ஊட்டி)',
  'Vellore': 'வேலூர்', 'Dindigul': 'திண்டுக்கல்', 'Kanchipuram': 'காஞ்சிபுரம்',
  'Nagapattinam': 'நாகப்பட்டினம்', 'Thoothukudi': 'தூத்துக்குடி', 'Villupuram': 'விழுப்புரம்',
};
const locLabel = (loc: string, lang: string) => {
  if (lang !== 'ta' || !loc) return loc;
  if (LOC_TA[loc]) return LOC_TA[loc];
  const city = loc.split(',')[0].trim();
  return LOC_TA[city] ? (loc.includes(',') ? `${LOC_TA[city]}, தமிழ்நாடு` : LOC_TA[city]) : loc;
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
    { v: clamp((maxHi48 - 30) * 12), why: `Peak forecast max ${maxHi48}°C in the next 48 h`, whyTa: `அடுத்த 48 மணி நேர அதிகபட்ச வெப்பம் ${maxHi48}°C`, day: peak('hi', 3) },
    { v: clamp(60 - tot * 0.5 + (maxHi7 - 30) * 3), why: `${tot} mm rain over 7 days, max ${maxHi7}°C`, whyTa: `7 நாட்களில் ${tot} மி.மீ. மழை, அதிகம் ${maxHi7}°C`, day: -1 },
    { v: clamp(maxRain * 1.2 + (tot - 50) * 0.3), why: `Heaviest day ${maxRain} mm, ${tot} mm over 7 days`, whyTa: `அதிக மழை நாள் ${maxRain} மி.மீ., 7 நாட்கள் ${tot} மி.மீ.`, day: peak('rain') },
    { v: clamp(maxRain * 1.6), why: `Heaviest single day ${maxRain} mm`, whyTa: `ஒரு நாள் அதிகபட்ச மழை ${maxRain} மி.மீ.`, day: peak('rain') },
    { v: clamp((maxWind - 10) * 3.2), why: `Peak wind ${maxWind} km/h`, whyTa: `உச்ச காற்று ${maxWind} கி.மீ./மணி`, day: peak('wind') },
  ];
  const cm = SENS[crop] || SENS.Paddy, sm = STG[stage] || STG.Flowering;
  const items = RISKS.map((k, i) => {
    const value = clamp(Math.round(bases[i].v * cm[i] * sm[i]));
    return { key: k, base: Math.round(bases[i].v), cm: cm[i], sm: sm[i], value, level: lvl(value), why: bases[i].why, whyTa: bases[i].whyTa, day: bases[i].day };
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
const EXPL_TA: any = {
  heat: ['{crop} பயிருக்கு வெப்பநிலை வசதியான அளவில் உள்ளது.', 'மதிய வெப்பம் {stage} நிலையில் {crop} வளர்ச்சியைச் சற்று மெதுவாக்கலாம்.', 'நண்பகல் வெப்ப அழுத்தம் ஏற்படலாம்; {stage} நிலை உணர்திறன் மிக்கது.', '{crop} பயிருக்கு ஆபத்தான வெப்பம்; நடவடிக்கை எடுக்காவிட்டால் சேதம் ஏற்படலாம்.'],
  drought: ['இந்த வாரம் {crop} பயிருக்கு மண் ஈரப்பதம் போதும்.', '{crop} பயிருக்கு மண் வழக்கத்தை விட வேகமாகக் காயலாம்.', '{stage} நிலையில் நீர் பற்றாக்குறை ஏற்பட்டு மகசூல் குறையலாம்.', '{crop} பயிருக்கு கடுமையான ஈரப்பதக் குறைவு; உடனே பாசனம் செய்யுங்கள்.'],
  flood: ['வயல்களில் நீர் தேங்கும் வாய்ப்பு குறைவு.', 'தாழ்வான பகுதிகளில் சிறிது நீர் தேங்கலாம்.', 'தாழ்வான வயல்களில் நீர் தேங்கி {crop} வேர்கள் பாதிக்கப்படலாம்.', 'வெள்ளம் ஏற்பட வாய்ப்பு; வடிகால் இல்லாவிட்டால் {stage} நிலையில் {crop} பாதிக்கப்படும்.'],
  rain: ['மழை லேசாகவும் கட்டுப்பாட்டிலும் இருக்கும்.', 'சில கனமழை வாய்ப்பு; வயல் வேலைகளைத் திட்டமிடுங்கள்.', 'கனமழை பெய்து {stage} நிலையில் {crop} பயிரைச் சேதப்படுத்தலாம்.', 'கடுமையான மழை முன்னறிவிப்பு; {crop} மற்றும் அறுவடைப் பொருட்களைப் பாதுகாக்கவும்.'],
  wind: ['{crop} பயிருக்கு காற்று அமைதியாக உள்ளது.', 'லேசான காற்று; உயரமான செடிகள் அசையலாம்.', 'பலத்த காற்று {stage} நிலையில் {crop} பயிரைச் சாய்க்கலாம்.', 'சேதப்படுத்தும் காற்று வாய்ப்பு; {crop} பயிருக்கு முட்டுக் கொடுங்கள்.'],
};
const CROP_TIP_TA: any = {
  Paddy: 'வயலில் 2–5 செ.மீ. நீர் நிலை நிறுத்தி, கனமழைக்குப் பிறகு அதிகப்படியான நீரை வடிக்கவும்.',
  Coconut: 'பலத்த காற்றுக்கு முன் இளம் தென்னைகளைச் சரிபார்த்து தளர்வான மட்டைகளை அகற்றவும்.',
  Banana: 'காற்றிலிருந்து பாதுகாக்க வாழைத் தார்களுக்கு முட்டுக் கொடுத்து மரங்களைக் கட்டவும்.',
  Sugarcane: 'பயிர் நிமிர்ந்து நிற்க வரிசைகளில் மண் அணைக்கவும்.',
  Tomato: 'கடுமையான வெப்பத்தில் செடிகளுக்குக் குச்சி நட்டு நிழல் ஏற்படுத்தவும்.',
  Maize: 'சாயாமல் இருக்க தண்டுகளைச் சுற்றி மண் அணைக்கவும்.',
  Groundnut: 'நீர் தேங்குவதைத் தவிர்க்கவும்; தேங்கிய நீரில் காய்கள் அழுகிவிடும்.',
};
const fill = (s: string, crop: string, stage: string, t: any) => s.replace(/\{crop\}/g, t(crop)).replace(/\{stage\}/g, t(stage).toLowerCase());

/* ---------- storage ---------- */
const DEFAULT_PROFILE = { name: 'Farmer', location: 'Coimbatore, Tamil Nadu', lang: 'en', crop: 'Paddy', size: '', stage: 'Flowering' };
function load(k: string, def: any) { try { const v = localStorage.getItem(k); return v ? { ...def, ...JSON.parse(v) } : def; } catch (e) { return def; } }
function loadRaw(k: string, def: any) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
function save(k: string, v: any) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

const ALERT_T = [
  { id: 'a1', icon: 'rain', sev: 2, title: 'Heavy rainfall warning', taTitle: 'கனமழை எச்சரிக்கை', d: 3, time: '6:00 PM', crop: null, text: (w: any) => `Around ${w[3].rain} mm of rain is forecast in one day, with ${w[3].prob}% rain chance.`, taText: (w: any) => `ஒரு நாளில் சுமார் ${w[3].rain} மி.மீ. மழை, ${w[3].prob}% மழை வாய்ப்பு.`, action: 'Clear drainage channels and delay spraying until the rain passes.', taAction: 'வடிகால் வாய்க்கால்களைச் சுத்தம் செய்து, மழை நிற்கும் வரை மருந்து தெளிப்பதைத் தள்ளி வையுங்கள்.' },
  { id: 'a2', icon: 'thermo', sev: 1, title: 'Heat stress warning', taTitle: 'வெப்ப அழுத்த எச்சரிக்கை', d: 1, time: '12:00 PM', crop: null, text: (w: any) => `Afternoon highs near ${w[1].hi}°C with ${w[1].hum}% humidity.`, taText: (w: any) => `மதிய வெப்பம் சுமார் ${w[1].hi}°C, ஈரப்பதம் ${w[1].hum}%.`, action: 'Irrigate before 8 AM or after 5 PM; avoid midday field work.', taAction: 'காலை 8 மணிக்கு முன் அல்லது மாலை 5 மணிக்குப் பிறகு பாசனம் செய்யுங்கள்; மதிய வயல் வேலைகளைத் தவிர்க்கவும்.' },
  { id: 'a3', icon: 'zap', sev: 3, title: 'Thunderstorm with lightning', taTitle: 'இடி மின்னலுடன் கூடிய மழை', d: 3, time: '9:00 PM', crop: null, text: () => 'A strong thunderstorm cell is likely during the evening.', taText: () => 'மாலை நேரத்தில் பலத்த இடி மின்னலுடன் மழை பெய்ய வாய்ப்புள்ளது.', action: 'Keep people and cattle away from open fields and tall trees.', taAction: 'மக்கள் மற்றும் கால்நடைகளைத் திறந்தவெளி வயல்கள் மற்றும் உயரமான மரங்களிலிருந்து விலக்கி வையுங்கள்.' },
  { id: 'a4', icon: 'wind', sev: 1, title: 'Strong wind warning', taTitle: 'பலத்த காற்று எச்சரிக்கை', d: 3, time: '8:00 PM', crop: 'Banana', text: (w: any) => `Gusts may reach ${w[3].wind} km/h.`, taText: (w: any) => `காற்றின் வேகம் ${w[3].wind} கி.மீ./மணி வரை வீசலாம்.`, action: 'Prop banana bunches and tie plants before evening.', taAction: 'மாலைக்குள் வாழைத் தார்களுக்கு முட்டுக் கொடுத்து செடிகளைக் கட்டவும்.' },
  { id: 'a5', icon: 'drops', sev: 0, title: 'Water stress alert', taTitle: 'நீர் அழுத்த எச்சரிக்கை', d: 6, time: '10:00 AM', crop: 'Sugarcane', text: () => 'A dry spell after the rain may reduce soil moisture by the weekend.', taText: () => 'மழைக்குப் பின் வறட்சியால் வார இறுதியில் மண் ஈரப்பதம் குறையலாம்.', action: 'Plan one light irrigation and mulch the rows.', taAction: 'ஒரு லேசான பாசனம் திட்டமிட்டு வரிசைகளில் மூடாக்கு இடவும்.' },
  { id: 'a6', icon: 'waves', sev: 2, title: 'Waterlogging risk', taTitle: 'நீர் தேங்கும் அபாயம்', d: 4, time: '5:00 AM', crop: 'Paddy', text: () => 'Low-lying plots may hold water after two wet days.', taText: () => 'இரண்டு மழை நாட்களுக்குப் பின் தாழ்வான வயல்களில் நீர் தேங்கலாம்.', action: 'Open outlet channels and check bund strength.', taAction: 'வடிகால் வாய்க்கால்களைத் திறந்து வரப்புகளின் வலிமையைச் சரிபார்க்கவும்.' },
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

function PublishedFarmerNotice() {
  const { publishedBroadcast, go, speech, toast, profile, t } = useApp();
  const [openSchemeId, setOpenSchemeId] = useState<string | null>(null);
  if (!publishedBroadcast) {
    return (
      <Card className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-dashed border-stone-300 bg-stone-50/70">
        <div className="flex items-start gap-3">
          <span className="h-9 w-9 shrink-0 rounded-xl bg-amber-100 text-amber-800 grid place-items-center"><Icon n="office" size={18} /></span>
          <div>
            <p className="text-sm font-bold text-ink">{t('Farmer Office Center')} · <span className="text-amber-700 font-semibold">{t('Pending Officer Publish')}</span></p>
            <p className="text-xs text-stone-600">{t('Government schemes and official rain/climate AI calls are held in Draft until the Admin Officer clicks Publish.')}</p>
          </div>
        </div>
        <button onClick={() => go('office')} className="shrink-0 rounded-xl bg-forest text-white text-xs font-bold px-4 py-2 hover:bg-green-800">{t('Open Office Center →')}</button>
      </Card>
    );
  }
  const lang = profile.lang === 'ta' ? 'ta' : 'en';
  const summaryScript = buildCallScript(
    { name: profile.name || 'Farmer', farmerId: 'REGISTERED FARMER', village: profile.location.split(',')[0], district: profile.location.split(',')[0], lang },
    publishedBroadcast.alerts,
    publishedBroadcast.schemes
  );
  const isPlaying = speech.speaking && speech.speakingId === 'dash-notice';
  return (
    <Card className="p-5 border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-50/70 to-white">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          <span className="h-10 w-10 shrink-0 rounded-xl bg-forest text-white grid place-items-center"><Icon n="megaphone" size={20} /></span>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display font-extrabold text-base sm:text-lg text-ink">{t('Official Broadcast')} — {t('Published')}</h2>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">{profile.lang === 'ta' ? `AI அழைப்புகள்: ${publishedBroadcast.farmerCount}` : `AI Calls Sent: ${publishedBroadcast.farmerCount}`}</span>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">{profile.lang === 'ta' ? 'விவசாயிகள் அலுவலக மையத்தால் வெளியிடப்பட்டது' : 'Published by Farmer Office Center'} · {publishedBroadcast.publishedAt}</p>
          </div>
        </div>
        <button onClick={() => isPlaying ? speech.stop() : speech.speak(summaryScript, lang, { id: 'dash-notice', onWarn: (m: string) => toast(m) })}
          className={'shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white ' + (isPlaying ? 'bg-red-600' : 'bg-forest hover:bg-green-800')}>
          <Icon n={isPlaying ? 'stop' : 'volume'} size={14} />{isPlaying ? t('Stop') : t('Listen Announcement')}
        </button>
      </div>

      {publishedBroadcast.alerts.length > 0 && (
        <div className="grid gap-2.5 sm:grid-cols-2 mb-4">
          {publishedBroadcast.alerts.map((a: any) => (
            <div key={a.id} className="rounded-xl bg-white border border-stone-200 p-3" style={{ borderLeft: `4px solid ${LCOL[a.sev || 2]}` }}>
              <div className="flex items-center gap-2 flex-wrap"><span className="text-sm font-bold text-ink">{a.title}</span><Pill level={a.sev || 2} /></div>
              <p className="text-xs text-stone-600 mt-1">{a.body}</p>
              <p className="text-xs text-forest mt-1"><b>{t('Action:')}</b> {a.action}</p>
            </div>
          ))}
        </div>
      )}

      {publishedBroadcast.schemes.length > 0 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">{t('Government Schemes')} ({publishedBroadcast.schemes.length})</p>
          <div className="space-y-2">
            {publishedBroadcast.schemes.map((s: any) => {
              const open = openSchemeId === s.id;
              return (
                <div key={s.id} className="rounded-xl bg-white border border-emerald-200/80 overflow-hidden">
                  <button onClick={() => setOpenSchemeId(open ? null : s.id)} className="w-full text-left px-3.5 py-3 flex items-center justify-between gap-2 hover:bg-emerald-50/40">
                    <div className="min-w-0">
                      <span className="text-sm font-bold text-ink">{profile.lang === 'ta' && s.taName ? s.taName : s.name}</span>
                      <span className="block text-xs text-stone-600 mt-0.5">{profile.lang === 'ta' && s.taBenefit ? s.taBenefit : s.benefit}</span>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-forest">
                      {open ? t('Hide') : t('How to Apply')}<Icon n={open ? 'chevronUp' : 'chevronDown'} size={15} />
                    </span>
                  </button>
                  {open && (
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-stone-100 text-xs space-y-2 bg-stone-50/60">
                      <div><b className="text-ink">{t('Required Documents')}:</b> {(profile.lang === 'ta' && s.taDocs ? s.taDocs : s.docs).join(' · ')}</div>
                      <div>
                        <b className="text-ink">{t('How to Apply')}:</b>
                        <ol className="list-decimal list-inside mt-1 space-y-1 text-stone-700">
                          {(profile.lang === 'ta' && s.taSteps ? s.taSteps : s.steps).map((st: string, idx: number) => <li key={idx}>{st}</li>)}
                        </ol>
                      </div>
                      <div className="flex flex-wrap gap-3 pt-1 text-forest font-semibold">
                        <span>{t('Portal')}: {s.portal}</span>
                        <span>{t('Helpline')}: {s.helpline}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </Card>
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
          <p className="text-green-200 text-xs font-semibold tracking-wide uppercase flex items-center gap-2"><Icon n="pin" size={14} />{locLabel(profile.location, profile.lang)}</p>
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

      <PublishedFarmerNotice />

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
          <div className="flex items-end gap-2"><div className="font-display text-4xl font-extrabold num">{today.prob}%</div><div className="text-xs text-stone-500 pb-1.5">{t('today')}</div></div>
          <div className="mt-3 h-2 rounded-full bg-sky-100 overflow-hidden"><div className="h-full bg-sky-500 rounded-full" style={{ width: today.prob + '%', transition: 'width .6s' }} /></div>
          <div className="mt-3 flex items-center justify-between text-xs"><span className="text-stone-500">{t('Peak:')} <b className="text-ink num">{Math.max(...w.map((d: any) => d.rain))} mm</b></span><span className="flex items-center gap-1.5 text-stone-500">{t('Alert')} <Pill level={rainLvl} /></span></div>
        </Card>
        <Card className="p-5">
          <CardTitle icon="thermo" right={<DemoTag />}>{t('Temperature')}</CardTitle>
          <div className="flex items-end gap-3"><div className="font-display text-4xl font-extrabold num">{today.hi}°</div><div className="text-sm text-stone-500 pb-1 num">/ {today.lo}°C</div></div>
          <div className="mt-3 text-xs text-stone-500">{t('Heat stress')}: <span className="ml-1"><Pill level={heatItem.level} /></span></div>
          <div className="mt-2 text-xs text-stone-500">{t('Tomorrow:')} <b className="text-ink num">{tmr.hi}°C</b></div>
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
          <div className="flex gap-4 text-xs text-stone-500 mt-1 flex-wrap"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-orange-600" />{t('High °C')}</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-forest" />{t('Low °C')}</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-sky-300" />{t('Rain mm')}</span></div>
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
          <button onClick={() => go('risk')} className="mt-4 text-sm font-semibold text-forest hover:underline">{t('See how this is calculated →')}</button>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <CardTitle icon="bell" right={<button onClick={openAlerts} className="text-xs font-semibold text-forest hover:underline">{t('View all')}</button>}>{t('Smart Alerts')}</CardTitle>
          {topAlerts.length === 0 ? <Empty icon="check" title={t("You're all caught up")} hint={t('No unread alerts. New weather warnings will show up here.')} /> : (
            <ul className="space-y-2.5">
              {topAlerts.map((a: any) => (
                <li key={a.id} className="flex gap-3 rounded-xl border border-stone-200/70 p-3">
                  <span className="grid place-items-center h-9 w-9 shrink-0 rounded-lg" style={{ background: LCOL[a.sev] + '1A', color: LCOL[a.sev] }}><Icon n={a.icon} size={18} /></span>
                  <div className="min-w-0 flex-1"><div className="flex items-center gap-2 flex-wrap"><span className="font-semibold text-sm text-ink">{a.title}</span><Pill level={a.sev} /></div><p className="text-xs text-stone-500 mt-0.5">{a.when} · {t(a.crop)}</p></div>
                  <button onClick={() => markRead(a.id)} className="self-start text-xs text-stone-500 hover:text-forest" aria-label={t('Mark as read')}><Icon n="check" size={16} /></button>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="p-5">
          <CardTitle icon="check" right={<DemoTag />}>{t('Recommended Actions')}</CardTitle>
          {actions.length === 0 ? <Empty icon="leaf" title={t('No action needed')} hint={t('Conditions look comfortable for this crop right now.')} /> : (
            <ul className="space-y-3">
              {actions.map((it: any) => (
                <li key={it.key} className="flex gap-3">
                  <span className="mt-0.5 grid place-items-center h-6 w-6 shrink-0 rounded-full text-white" style={{ background: LCOL[it.level] }}><Icon n={RISK_ICON[it.key]} size={13} /></span>
                  <div><p className="text-sm font-semibold text-ink">{t(RISK_EN[it.key])} · {it.value}%</p><p className="text-sm text-stone-600">{profile.lang === 'ta' ? ACT_TA[it.key] : ACT[it.key]} {it.key === 'rain' || it.key === 'flood' || it.key === 'wind' ? (profile.lang === 'ta' ? CROP_TIP_TA[profile.crop] : CROP_TIP[profile.crop]) : ''}</p></div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { id: 'advisor', icon: 'sparkle', title: t('Crop Advisor'), text: profile.lang === 'ta' ? `${t(profile.crop)} பயிரின் ${t(profile.stage)} நிலைக்கான ஆலோசனைகளைப் பெறுங்கள்.` : `Get step-by-step advice for ${t(profile.crop)} at the ${t(profile.stage).toLowerCase()} stage.`, cta: t('Generate Crop Advice') },
          { id: 'insights', icon: 'globe', title: t('Climate Insights'), text: profile.lang === 'ta' ? 'இந்த வார முன்னறிவிப்பை நீண்ட கால காலநிலை வடிவங்களுடன் ஒப்பிடுங்கள்.' : 'See how this week’s forecast sits against longer climate patterns.', cta: t('Climate Insights') },
          { id: 'voice', icon: 'mic', title: t('Voice Assistant'), text: t('Ask in Tamil, Hindi, Telugu, Kannada, Malayalam, or English.'), cta: t('Talk to ClimateCrop AI') },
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
      <p className="text-xs text-stone-500 text-center pb-2">{t('All weather values and risk scores in this prototype are sample data, not live readings.')}</p>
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
      <Header title={t('Weather Forecast')} sub={locLabel(profile.location, profile.lang)} tag />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-1">
          <CardTitle icon="sun" right={<DemoTag />}>{t('Weather Today')}</CardTitle>
          <div className="flex items-center gap-4"><WIcon c={today.c} size={52} /><div><div className="font-display text-5xl font-extrabold num">{today.hi}°C</div><div className="text-sm text-stone-500">{profile.lang === 'ta' ? COND_TA[today.c] : COND_EN[today.c]} · {t('low')} {today.lo}°C</div></div></div>
          <div className="grid grid-cols-2 gap-2 mt-5 text-sm">
            {[['drops', t('Humidity'), today.hum + '%'], ['wind', t('Wind speed'), today.wind + ' km/h'], ['sunrise', t('Sunrise'), '6:09 AM'], ['sunset', t('Sunset'), '5:52 PM']].map(([ic, l, v]: any) => (
              <div key={l} className="rounded-xl bg-green-50/70 px-3 py-2.5"><div className="text-xs text-stone-500 flex items-center gap-1.5"><Icon n={ic} size={13} />{l}</div><div className="font-bold num">{v}</div></div>
            ))}
          </div>
        </Card>
        <Card className="p-5 lg:col-span-2 min-w-0">
          <CardTitle icon="thermo" right={<DemoTag />}>{t('Temperature (°C)')}</CardTitle>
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
          <CardTitle icon="rain" right={<DemoTag />}>{t('Rainfall (mm) and chance (%)')}</CardTitle>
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
          <CardTitle icon="wind" right={<DemoTag />}>{t('Humidity (%) and wind (km/h)')}</CardTitle>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={data} margin={{ top: 6, right: 6, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EFE4" vertical={false} />
              <XAxis dataKey="day" {...ax} /><YAxis {...ax} />
              <Tooltip content={<ChartTip units={{ Humidity: '%', Wind: ' km/h' }} />} />
              <Line type="monotone" dataKey="Humidity" name={t('Humidity')} stroke="#0E7490" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="Wind" name={t('Wind')} stroke="#A16207" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-4 text-xs text-stone-500 mt-1"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: '#0E7490' }} />{t('Humidity')}</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full" style={{ background: '#A16207' }} />{t('Wind')}</span></div>
        </Card>
      </div>
    </div>
  );
}
function Header({ title, sub, tag }: any) {
  const { t } = useApp();
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div><h1 className="font-display font-extrabold text-2xl sm:text-3xl text-ink">{title}</h1>{sub && <p className="text-sm text-stone-600 mt-1 flex items-center gap-1.5"><Icon n="pin" size={14} />{sub}</p>}</div>
      {tag && <DemoTag label={t('Sample forecast, not live data')} />}
    </div>
  );
}

/* ---------- Crop Risk ---------- */
function RiskPage() {
  const { profile, patch, t, w, risk } = useApp();
  const ta = profile.lang === 'ta';
  const top = risk.top;
  const summary = ta
    ? (top.key === 'heat'
      ? `அடுத்த 48 மணி நேரத்தில் உங்கள் ${t(profile.crop)} பயிருக்கு அதிக வெப்ப அழுத்தம் ஏற்பட வாய்ப்புள்ளது.`
      : top.key === 'drought' ? `அடுத்த 7 நாட்களில் உங்கள் ${t(profile.crop)} பயிருக்கு ஈரப்பதப் பற்றாக்குறை ஏற்படலாம்.`
      : `உங்கள் ${t(profile.crop)} பயிருக்கு ${t(RISK_EN[top.key])} ஆபத்து ${top.day >= 0 ? dayName(top.day, 'ta') : 'வார மத்தியில்'} உச்சத்தை அடையலாம்.`)
    : (top.key === 'heat'
      ? `Your ${t(profile.crop)} may be exposed to elevated heat stress over the next 48 hours.`
      : top.key === 'drought' ? `Your ${t(profile.crop)} may face a growing moisture shortage over the next 7 days.`
      : `Your ${t(profile.crop)} may be exposed to elevated ${t(RISK_EN[top.key]).toLowerCase()} risk, peaking around ${top.day >= 0 ? dayName(top.day, profile.lang) : 'midweek'}.`);
  return (
    <div className="space-y-5">
      <Header title={t('Crop Risk')} sub={locLabel(profile.location, profile.lang)} tag />
      <Card className="p-4 sm:p-5"><Selectors /></Card>
      <Card className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center" style={{ borderColor: LCOL[risk.level] + '55' }}>
        <Ring value={risk.score} level={risk.level} size={120} />
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap"><span className="text-xs font-semibold uppercase tracking-wide text-stone-500">{t('Risk summary')}</span><Pill level={risk.level} /></div>
          <p className="font-display font-bold text-lg sm:text-xl text-ink">{summary}</p>
          <p className="text-sm text-stone-600 mt-1.5">{t('Highest risk:')} <b>{t(RISK_EN[top.key])} ({top.value}%)</b>. {fill((ta ? EXPL_TA : EXPL)[top.key][top.level], profile.crop, profile.stage, t)}</p>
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
            <p className="text-sm text-stone-600 mt-3">{fill((ta ? EXPL_TA : EXPL)[it.key][it.level], profile.crop, profile.stage, t)}</p>
            <p className="text-sm mt-2"><b className="text-ink">{t('Action:')} </b><span className="text-stone-600">{it.level === 0 ? t('No action needed. Keep watching the forecast.') : (ta ? ACT_TA[it.key] : ACT[it.key])}</span></p>
          </Card>
        ))}
      </div>
      <Card className="p-5 min-w-0">
        <CardTitle icon="info" right={<DemoTag label={t('Rule-based, not a trained model')} />}>{t('How the score is calculated')}</CardTitle>
        <p className="text-sm text-stone-600 mb-3 max-w-3xl">{ta ? `${t(profile.crop)} பயிரின் ${t(profile.stage)} நிலைக்கான உணர்திறன் மதிப்பால் மாதிரி முன்னறிவிப்பு விதி பெருக்கப்பட்டு ஆபத்து கணக்கிடப்படுகிறது. மொத்த மதிப்பெண் = 70% எடையிடப்பட்ட சராசரி + 30% அதிகபட்ச ஆபத்து.` : `Each risk starts from a simple rule on the sample forecast. It is then multiplied by how sensitive ${t(profile.crop)} is to that hazard and by how sensitive the ${t(profile.stage).toLowerCase()} stage is. The overall score is 70% weighted average plus 30% of the single highest risk.`}</p>
        <div className="scroll-x"><table className="w-full text-sm min-w-[560px]">
          <thead><tr className="text-left text-xs text-stone-500 border-b border-stone-200"><th className="py-2 pr-3 font-semibold">{t('Risk')}</th><th className="py-2 pr-3 font-semibold">{t('Rule input (sample)')}</th><th className="py-2 pr-3 font-semibold">{t('Base')}</th><th className="py-2 pr-3 font-semibold">{t('Crop ×')}</th><th className="py-2 pr-3 font-semibold">{t('Stage ×')}</th><th className="py-2 font-semibold">{t('Result')}</th></tr></thead>
          <tbody>{risk.items.map((it: any) => (
            <tr key={it.key} className="border-b border-stone-100 last:border-0"><td className="py-2.5 pr-3 font-semibold text-ink">{t(RISK_EN[it.key])}</td><td className="py-2.5 pr-3 text-stone-600">{ta ? it.whyTa : it.why}</td><td className="py-2.5 pr-3 num">{it.base}</td><td className="py-2.5 pr-3 num">{it.cm.toFixed(1)}</td><td className="py-2.5 pr-3 num">{it.sm.toFixed(1)}</td><td className="py-2.5 num font-bold" style={{ color: LCOL[it.level] }}>{it.value}</td></tr>
          ))}</tbody>
        </table></div>
        <p className="text-xs text-stone-500 mt-3">{ta ? `மொத்தம் = 0.7 × (0.25·வெப்பம் + 0.15·வறட்சி + 0.20·வெள்ளம் + 0.25·மழை + 0.15·காற்று) + 0.3 × அதிகபட்சம் = ` : `Overall = 0.7 × (0.25·Heat + 0.15·Drought + 0.20·Flood + 0.25·Rain + 0.15·Wind) + 0.3 × highest = `}<b className="num">{risk.score}</b></p>
      </Card>
      <Card className="p-5">
        <CardTitle icon="leaf" right={<DemoTag />}>{t('Overall risk by crop and stage')}</CardTitle>
        <p className="text-xs text-stone-500 -mt-2 mb-3">{t('Select any cell to switch the whole app to that crop and stage.')}</p>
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

const COND_OPTS_TA: any = [['forecast', 'மாதிரி முன்னறிவிப்பைப் பயன்படுத்து'], ['hot', 'வெப்பமும் ஈரப்பதமும்'], ['rain', 'கனமழை'], ['dry', 'வறண்ட காலம்'], ['wind', 'பலத்த காற்று']];
const SITU_TA: any = {
  hot: 'பிற்பகல் வெப்பமும் ஈரப்பதமும் அதிகமாக இருக்கும்; குறிப்பாக மதியம் 12–3 மணி வரை வெப்பம் தீவிரமாக இருக்கும்.',
  rain: 'மழை பெய்ய வாய்ப்புள்ளது; மாலை வரை கனமழை தொடரலாம்.',
  dry: 'மழை குறைவாக இருக்கும்; மண் ஈரப்பதம் தொடர்ந்து குறையும்.',
  wind: 'பலத்த காற்று வீசக்கூடும்; மாலை நேரத்தில் வேகம் அதிகமாக இருக்கும்.',
};
const IMPACT_TA: any = {
  hot: 'வேர்கள் அளிப்பதை விட {crop} வேகமாக நீரை இழந்து, வளர்ச்சி குறையலாம்.',
  rain: 'அதிக நீரால் {crop} வேர்கள் பாதிக்கப்பட்டு, உரம் அடித்துச் செல்லப்பட்டு, பூஞ்சை நோய் ஏற்படலாம்.',
  dry: 'மண் ஈரப்பதம் குறைவதால் {crop} வாடக்கூடும் மற்றும் சத்துக்களைப் பெறுவது குறையும்.',
  wind: 'பலத்த காற்றால் {crop} செடிகள் சாயலாம் அல்லது இலைகள், காய்கள் சேதமடையலாம்.',
};
const STAGE_NOTE_TA: any = {
  hot: { Seedling: 'இளம் நாற்றுகள் விரைவில் காய்ந்துவிடும்.', Vegetative: 'வெப்பத்தில் இலை வளர்ச்சி மெதுவாகும்.', Flowering: 'பூக்கள் வெப்பத்திற்கு உணர்திறன் மிக்கவை; மகசூல் குறையலாம்.', Fruiting: 'வெப்பத்தால் காய்கள் உதிரலாம்.', Harvest: 'அறுவடை செய்த பொருட்கள் விரைவில் கெடாமல் நிழலில் வையுங்கள்.' },
  rain: { Seedling: 'சிறு செடிகள் நீரில் அடித்துச் செல்லப்படலாம்.', Vegetative: 'சத்துக்கள் வேர் பகுதியிலிருந்து கசியலாம்.', Flowering: 'மழையால் பூக்கள் உதிர்ந்து மகரந்தச் சேர்க்கை பாதிக்கப்படும்.', Fruiting: 'ஈரப்பதத்தில் காய்கள் வெடிக்கவோ அழுகவோ செய்யலாம்.', Harvest: 'நனைந்த தானியங்கள் கெட்டுவிடும்.' },
  dry: { Seedling: 'மேலோட்டமான வேர்களால் நாற்றுகள் முதலில் பாதிக்கப்படும்.', Vegetative: 'பாசனம் இல்லாமல் வளர்ச்சி நிற்கும்.', Flowering: 'நீர் பற்றாக்குறை மகசூலைக் குறைக்கும்.', Fruiting: 'போதுமான நீர் இல்லாவிட்டால் காய்கள் சிறியதாக இருக்கும்.', Harvest: 'வறண்ட வானிலை அறுவடைக்கு நல்லது.' },
  wind: { Seedling: 'நாற்றுகள் பிடுங்கப்படலாம்.', Vegetative: 'உயரமான செடிகள் சாயலாம்.', Flowering: 'காற்றால் பூக்கள் உதிரலாம்.', Fruiting: 'கனமான தார்கள் அல்லது காய்கள் விழலாம்.', Harvest: 'முதிர்ந்த பயிர் சாய்ந்து அறுவடை கடினமாகலாம்.' },
};
const ADV_ACTIONS_TA: any = {
  hot: ['காலை 5:30–8:00 மணி அல்லது மாலை 5:00 மணிக்குப் பிறகு பாசனம் செய்யுங்கள்.', 'மண்ணைக் குளிர்ச்சியாக வைத்திருக்க மூடாக்கு இடுங்கள்.', 'மதிய நேரத்தில் மருந்து தெளிப்பதைத் தவிர்க்கவும்.', 'ஒவ்வொரு காலையும் இலைகள் வாடுகின்றனவா எனக் கவனியுங்கள்.', CROP_TIP_TA],
  rain: ['இன்றே வடிகால் வாய்க்கால்கள் மற்றும் வரப்புகளைச் சுத்தம் செய்யுங்கள்.', 'மழை நிற்கும் வரை உரம் மற்றும் பூச்சிக்கொல்லியைத் தள்ளி வையுங்கள்.', 'அறுவடை செய்த பொருட்களைப் பாதுகாப்பான இடத்திற்கு நகர்த்துங்கள்.', 'மழைக்குப் பின் 2–3 நாட்களில் பூஞ்சை நோய் அறிகுறிகளைக் கவனியுங்கள்.', CROP_TIP_TA],
  dry: ['லேசான பாசனத்திற்குப் பதிலாக ஆழமான பாசனம் திட்டமிடுங்கள்.', 'நீர் ஆவியாவதைக் குறைக்க வைக்கோல்/இலைகளால் மூடாக்கு இடுங்கள்.', 'பாசனம் செய்ய முடியாவிட்டால் உரம் இடுவதைத் தவிர்க்கவும்.', 'களைகளை அகற்றி நீரைச் சேமியுங்கள்.', CROP_TIP_TA],
  wind: ['மாலைக்குள் உயரமான செடிகளுக்கு முட்டுக் கொடுங்கள்.', 'வாழை, மக்காச்சோளம், தக்காளி செடிகளைக் கட்டிப் பாதுகாக்கவும்.', 'பலத்த காற்றுக்கு முன் முதிர்ந்த பயிரை அறுவடை செய்யுங்கள்.', 'வலைகள் மற்றும் நிழல் துணிகளைப் பாதுகாப்பாகக் கட்டுங்கள்.', CROP_TIP_TA],
};
const BEST_TIME_TA: any = {
  hot: 'காலை 5:30–8:00 அல்லது மாலை 5:00 மணிக்குப் பிறகு பாசனம் செய்யவும்',
  rain: 'மழை தொடங்குவதற்கு முன், அடுத்த 24 மணி நேரத்திற்குள்',
  dry: '2–3 நாட்களுக்குள், அதிகாலையில்',
  wind: 'பலத்த காற்றுக்கு முன், இன்று அல்லது நாளை',
};

function makeAdvice(cond: string, crop: string, stage: string, w: any[], risk: any, t: any, forecast: boolean, city: string, lang = 'en') {
  const ta = lang === 'ta';
  const key = COND_RISK[cond];
  const it = risk.items.find((x: any) => x.key === key);
  const cityLbl = locLabel(city, lang);
  const lead = ta
    ? (forecast ? `${cityLbl} மாதிரி முன்னறிவிப்பு: அதிகபட்சம் ${Math.max(...w.map(d => d.hi))}°C, ஒரு நாளில் ${risk.maxRain} மி.மீ. மழை, காற்று ${risk.maxWind} கி.மீ./மணி. ` : `${cityLbl} நிலை: `)
    : (forecast ? `Sample forecast for ${city}: highs to ${Math.max(...w.map(d => d.hi))}°C, up to ${risk.maxRain} mm of rain in a day, wind to ${risk.maxWind} km/h. ` : `Scenario for ${city}: `);
  const acts = (ta ? ADV_ACTIONS_TA : ADV_ACTIONS)[cond].map((a: any) => (typeof a === 'string' ? a : a[crop]));
  return {
    cond, crop, stage, city: cityLbl,
    situation: lead + (ta ? SITU_TA : SITU)[cond],
    impact: fill((ta ? IMPACT_TA : IMPACT)[cond], crop, stage, t) + ' ' + (ta ? STAGE_NOTE_TA : STAGE_NOTE)[cond][stage],
    actions: acts.slice(0, forecast ? 4 : 5),
    priority: it.level >= 2 ? 'High' : it.level === 1 ? 'Medium' : 'Low',
    when: (ta ? BEST_TIME_TA : BEST_TIME)[cond], value: it.value, level: it.level,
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
      setAdv(makeAdvice(c, profile.crop, profile.stage, w, risk, t, cond === 'forecast', profile.location.split(',')[0], profile.lang));
      setBusy(false); toast(profile.lang === 'ta' ? 'ஆலோசனை தயார் (மாதிரி)' : 'Advice ready (demo)');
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
      <Header title={t('Crop Advisor')} sub={locLabel(profile.location, profile.lang)} tag />
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-2 self-start space-y-4">
          <Selectors />
          <Field id="advcond" label={t('Weather conditions')}>
            <select id="advcond" className={selCls} value={cond} onChange={e => setCond(e.target.value)}>{(profile.lang === 'ta' ? COND_OPTS_TA : COND_OPTS).map((o: any) => <option key={o[0]} value={o[0]}>{o[1]}</option>)}</select>
          </Field>
          <button onClick={generate} disabled={busy} className="w-full rounded-xl bg-forest text-white font-semibold py-3 hover:bg-green-800 disabled:opacity-70 flex items-center justify-center gap-2 transition">
            {busy ? <><span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white spin" />{t('Working…')}</> : <><Icon n="sparkle" size={18} />{t('Generate Crop Advice')}</>}
          </button>
          <p className="text-xs text-stone-500">{t('Advice is generated from fixed demo rules. It is not professionally verified.')}</p>
        </Card>
        <div className="lg:col-span-3 space-y-4 min-w-0">
          {busy && <div className="skel h-72" />}
          {!busy && !adv && <Card className="p-6"><Empty icon="sparkle" title={t('No advice yet')} hint={profile.lang === 'ta' ? `${t(profile.crop)} பயிருக்கான திட்டத்தைப் பெற “${t('Generate Crop Advice')}” என்பதை அழுத்துங்கள்.` : `Choose your options and press “${t('Generate Crop Advice')}” to see a plan for ${t(profile.crop)}.`} /></Card>}
          {adv && (
            <Card className="p-5 sm:p-6 page-in">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div><h2 className="font-display font-extrabold text-xl text-ink">{t(adv.crop)} · {t(adv.stage)}</h2><p className="text-xs text-stone-500">{adv.city}</p></div>
                <div className="flex items-center gap-2"><DemoTag label={t('Demo advice')} /><span className={'inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ' + LPILL[adv.priority === 'High' ? 2 : adv.priority === 'Medium' ? 1 : 0]}>{t('Priority')}: {t(adv.priority)}</span></div>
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
              <CardTitle icon="chat" right={<DemoTag label={t('Scripted replies')} />}>{t('Follow-up chat')}</CardTitle>
              <div ref={endRef} className="max-h-72 overflow-y-auto space-y-2.5 pr-1" aria-live="polite">
                {msgs.length === 0 && <Empty icon="chat" title={t('Ask about this advice')} hint={t('Try one of the quick questions below.')} />}
                {msgs.map((m, i) => <div key={i} className={'flex ' + (m.r === 'u' ? 'justify-end' : 'justify-start')}><div className={'max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ' + (m.r === 'u' ? 'bg-forest text-white rounded-br-md' : 'bg-stone-100 text-ink rounded-bl-md')}>{m.x}</div></div>)}
              </div>
              <div className="flex gap-2 flex-wrap mt-3">{chips.map(c => <button key={c} onClick={() => ask(c)} className="rounded-full bg-green-50 text-forest text-xs font-semibold px-3 py-1.5 hover:bg-green-100">{c}</button>)}</div>
              <form className="flex gap-2 mt-3" onSubmit={e => { e.preventDefault(); ask(q); }}>
                <input id="fq" value={q} onChange={e => setQ(e.target.value)} placeholder={t('Type your question')} className={selCls} aria-label={t('Type your question')} />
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
const EVENTS_TA: any = {
  rain: { icon: 'rain', title: 'அதிதீவிர மழை', what: 'ஒரு மாதத்தின் பெரும்பங்கு மழை 1–2 நாட்களில் பெய்வது.', farm: 'நீர் தேக்கம், நாற்று அடித்துச் செல்லல், அறுவடை தாமதம்.', watch: 'ஒரு நாளில் 30 மி.மீ.-க்கு மேல் மழை.', simple: 'மண்ணும் வடிகாலும் உறிஞ்ச முடியாத அளவுக்கு அதிக நீர் ஒரே நேரத்தில் பெய்வதே அதிதீவிர மழை.' },
  heat: { icon: 'thermo', title: 'வெப்ப அலை', what: 'பருவத்திற்கு மீறிய அதிக வெப்பம் பல நாட்கள் நீடிப்பது.', farm: 'பூ உதிர்வு, இலை கருகல், அதிக நீர் தேவை.', watch: '38°C-க்கு மேல் வெப்பம் அல்லது வெப்பமான இரவுகள்.', simple: 'வெப்ப அலையில் வேர்கள் அளிப்பதை விட இலைகள் வேகமாக நீரை இழக்கின்றன.' },
  drought: { icon: 'sun', title: 'வறட்சி', what: 'வழக்கத்தை விட மிகக் குறைவான மழை நீண்ட காலம் நீடிப்பது.', farm: 'மண் ஈரப்பதம் குறைதல், வளர்ச்சி தடை, குறைந்த மகசூல்.', watch: 'வாரக்கணக்கில் மழையின்மை, நிலத்தடி நீர் குறைதல்.', simple: 'வறட்சி மெதுவாக உருவாகும்; இலைகள் வாடும் முன்பே வேர் பகுதி காய்ந்திருக்கலாம்.' },
  flood: { icon: 'waves', title: 'வெள்ளம்', what: 'வயல்களில் பயிர் சேதமடையும் அளவு நீர் தேங்குவது.', farm: 'வேர் அழுகல், பயிரில் சேறு, உரம் இழப்பு.', watch: 'தொடர் மழை நாட்கள், நிரம்பிய ஏரிகள் மற்றும் கால்வாய்கள்.', simple: 'எவ்வளவு மழை பெய்தது என்பது மட்டுமல்ல, வடிகால்கள் ஏற்கனவே நிரம்பியுள்ளனவா என்பதையும் பொறுத்தது.' },
};
function InsightsPage() {
  const { profile, t } = useApp();
  const ta = profile.lang === 'ta';
  const [ev, setEv] = useState('rain');
  const EV = ta ? EVENTS_TA : EVENTS;
  const e = EV[ev];
  const ax = { tick: { fontSize: 11, fill: '#5B6B60' }, axisLine: false, tickLine: false };
  return (
    <div className="space-y-5">
      <Header title={t('Climate Event Intelligence')} sub={locLabel(profile.location, profile.lang)} tag />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Object.keys(EV).map(k => { const x = EV[k]; return (
          <button key={k} onClick={() => setEv(k)} className="text-left">
            <Card className={'p-5 h-full transition hover:-translate-y-0.5 ' + (ev === k ? 'ring-2 ring-fresh' : '')}>
              <span className="grid place-items-center h-10 w-10 rounded-xl bg-green-50 text-forest mb-3"><Icon n={x.icon} size={20} /></span>
              <h3 className="font-display font-bold text-ink">{x.title}</h3>
              <p className="text-xs text-stone-600 mt-1">{x.what}</p>
              <p className="text-xs mt-2"><b className="text-ink">{t('On the farm:')} </b><span className="text-stone-600">{x.farm}</span></p>
              <p className="text-xs mt-1"><b className="text-ink">{t('Watch for:')} </b><span className="text-stone-600">{x.watch}</span></p>
            </Card>
          </button>); })}
      </div>
      <Card className="p-5">
        <CardTitle icon="globe">{t('Weather forecast vs crop risk vs climate context')}</CardTitle>
        <div className="grid gap-3 md:grid-cols-3">
          {[['cloud', t('1 · Weather forecast'), t('What may happen in the coming days.'), t('Example: 38 mm of rain forecast on day 4.')], ['leaf', t('2 · Crop risk'), t('How that weather could affect the crop you selected.'), ta ? `உதாரணம்: ${t(profile.stage)} நிலையில் கனமழை ${t(profile.crop)} பயிருக்கு அதிக ஆபத்து.` : `Example: heavy rain at ${t(profile.stage).toLowerCase()} stage is a higher risk for ${t(profile.crop)}.`], ['trend', t('3 · Climate context'), t('Long-term patterns and broader evidence for the region.'), t('Example: heavy-rain days have become more frequent over several decades.')]].map(([ic, h, d, ex]: any) => (
            <div key={h} className="rounded-xl bg-green-50/60 p-4"><div className="flex items-center gap-2 font-display font-bold text-ink"><Icon n={ic} size={17} className="text-forest" />{h}</div><p className="text-sm text-stone-700 mt-1.5">{d}</p><p className="text-xs text-stone-500 mt-2">{ex}</p></div>
          ))}
        </div>
        <p className="text-xs text-stone-500 mt-3">{t('A single storm or hot day cannot be blamed on climate change. Climate context describes how the odds of such events shift over many years.')}</p>
      </Card>
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-5 lg:col-span-3 min-w-0">
          <CardTitle icon="trend" right={<DemoTag label={t('Illustrative series, not observed data')} />}>{t('Historical trend, 1990–2024')}</CardTitle>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={TREND} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8EFE4" vertical={false} />
              <XAxis dataKey="year" {...ax} /><YAxis {...ax} />
              <Tooltip content={<ChartTip units={{ 'Hot days': ta ? ' நாட்கள்' : ' days', 'Heavy-rain days': ta ? ' நாட்கள்' : ' days' }} />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="Hot days" name={t('Hot days')} stroke="#EA580C" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="Heavy-rain days" name={t('Heavy-rain days')} stroke="#0284C7" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-stone-500 mt-1">{t('Days per year above a local threshold. Demo values to show how a real dataset would be displayed.')}</p>
        </Card>
        <Card className="p-5 lg:col-span-2 bg-gradient-to-br from-green-50 to-white">
          <CardTitle icon="info">{t('Understand the event')}</CardTitle>
          <h4 className="font-display font-bold text-lg text-ink">{e.title}</h4>
          <p className="text-sm text-stone-700 mt-2">{e.simple}</p>
          <div className="mt-4 rounded-xl bg-white border border-stone-200/70 p-3 text-sm"><b className="text-ink">{ta ? `${t(profile.crop)} பயிருக்கு:` : `For your ${t(profile.crop)}:`} </b><span className="text-stone-600">{e.farm}</span></div>
        </Card>
      </div>
    </div>
  );
}

/* ---------- Regional Speech Engine ---------- */
const VOICE_LANGS: Record<string, { code: string; bcp47: string; label: string; native: string; names: string[]; re: RegExp; rate: number; hint: string }> = {
  en: { code: 'en', bcp47: 'en-IN', label: 'English', native: 'English', names: ['english', 'india', 'en-in', 'ravi', 'heera', 'neerja', 'prabhat'], re: /[a-zA-Z]/, rate: 0.98, hint: 'English (India) voice pack' },
  ta: { code: 'ta', bcp47: 'ta-IN', label: 'Tamil', native: 'தமிழ்', names: ['tamil', 'தமிழ்', 'pallavi', 'valluvar', 'vani', 'kanya', 'ta-in', 'ta-lk'], re: /[\u0B80-\u0BFF]/, rate: 0.9, hint: 'Install Tamil voice in Windows Settings → Time & Language → Speech, or use Chrome/Edge online voices' },
  hi: { code: 'hi', bcp47: 'hi-IN', label: 'Hindi', native: 'हिन्दी', names: ['hindi', 'हिन्दी', 'swara', 'madhur', 'kalpana', 'hemant', 'lekha', 'hi-in'], re: /[\u0900-\u097F]/, rate: 0.92, hint: 'Install Hindi voice in Windows Settings → Time & Language → Speech, or use Chrome/Edge online voices' },
  te: { code: 'te', bcp47: 'te-IN', label: 'Telugu', native: 'తెలుగు', names: ['telugu', 'తెలుగు', 'shruti', 'mohan', 'chitra', 'te-in'], re: /[\u0C00-\u0C7F]/, rate: 0.9, hint: 'Install Telugu voice in Windows Settings → Time & Language → Speech, or use Chrome/Edge online voices' },
  kn: { code: 'kn', bcp47: 'kn-IN', label: 'Kannada', native: 'ಕನ್ನಡ', names: ['kannada', 'ಕನ್ನಡ', 'sapna', 'gagan', 'kn-in'], re: /[\u0C80-\u0CFF]/, rate: 0.9, hint: 'Install Kannada voice in Windows Settings → Time & Language → Speech, or use Chrome/Edge online voices' },
  ml: { code: 'ml', bcp47: 'ml-IN', label: 'Malayalam', native: 'മലയാളം', names: ['malayalam', 'മലയാളം', 'sobhana', 'midhun', 'ml-in'], re: /[\u0D00-\u0D7F]/, rate: 0.9, hint: 'Install Malayalam voice in Windows Settings → Time & Language → Speech, or use Chrome/Edge online voices' },
};
const VOICE_LANG_LIST = Object.values(VOICE_LANGS);

function detectTextLang(text: string, fallback = 'en') {
  for (const k of ['ta', 'hi', 'te', 'kn', 'ml']) {
    if (VOICE_LANGS[k].re.test(text)) return k;
  }
  return VOICE_LANGS[fallback] ? fallback : 'en';
}

function rankVoicesForLang(voices: SpeechSynthesisVoice[], langCode: string) {
  const cfg = VOICE_LANGS[langCode] || VOICE_LANGS.en;
  const targetPrefix = cfg.bcp47.split('-')[0].toLowerCase();
  const scored = voices.map(v => {
    const vl = (v.lang || '').toLowerCase().replace('_', '-');
    const vn = (v.name || '').toLowerCase();
    let score = 0;
    if (vl === cfg.bcp47.toLowerCase()) score += 100;
    else if (vl.startsWith(targetPrefix + '-')) score += 80;
    else if (vl === targetPrefix) score += 70;
    if (cfg.names.some(n => vn.includes(n))) score += 50;
    if (langCode === 'en' && vl.startsWith('en-')) score += 40;
    if (score > 0) {
      if (vn.includes('natural') || vn.includes('online')) score += 20;
      if (vn.includes('google')) score += 16;
      if (vn.includes('microsoft')) score += 12;
      if (v.localService === false) score += 6;
    }
    return { voice: v, score };
  });
  return scored.filter(x => x.score > 0).sort((a, b) => b.score - a.score).map(x => x.voice);
}

function splitSpeechChunks(text: string, maxLen = 175) {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const sentences = clean.split(/(?<=[.!?।|;:\n])\s+/).filter(Boolean);
  const chunks: string[] = [];
  let cur = '';
  for (const s of sentences) {
    if ((cur + ' ' + s).trim().length <= maxLen) {
      cur = (cur + ' ' + s).trim();
    } else {
      if (cur) chunks.push(cur);
      if (s.length <= maxLen) { cur = s; }
      else {
        const words = s.split(' ');
        cur = '';
        for (const w of words) {
          if ((cur + ' ' + w).trim().length <= maxLen) cur = (cur + ' ' + w).trim();
          else { if (cur) chunks.push(cur); cur = w; }
        }
      }
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

function AudioWave({ active = false, color = '#166534' }: any) {
  return (
    <span className="inline-flex items-center gap-[3px] h-4" aria-hidden="true">
      {[0, 1, 2, 3, 4].map(i => (
        <span key={i} className={active ? 'w-[3px] h-full rounded-full wave-bar' : 'w-[3px] h-1.5 rounded-full opacity-40'}
          style={{ background: color, animationDelay: `${i * 0.14}s` }} />
      ))}
    </span>
  );
}

function useRegionalVoices() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [speakingId, setSpeakingId] = useState('');
  const [preferred, setPreferred] = useState<Record<string, string>>(() => load('cc_voice_prefs', {}));
  const sessionRef = useRef(0);
  const keepAliveRef = useRef<any>(null);

  useEffect(() => { save('cc_voice_prefs', preferred); }, [preferred]);

  useEffect(() => {
    if (!supported) return;
    const sync = () => {
      try {
        const list = window.speechSynthesis.getVoices() || [];
        if (list.length > 0) setVoices(list);
      } catch (e) {}
    };
    sync();
    const prev = window.speechSynthesis.onvoiceschanged;
    window.speechSynthesis.onvoiceschanged = sync;
    const t1 = setTimeout(sync, 250);
    const t2 = setTimeout(sync, 1000);
    const t3 = setTimeout(sync, 2500);
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      if (window.speechSynthesis.onvoiceschanged === sync) window.speechSynthesis.onvoiceschanged = prev || null;
      try { window.speechSynthesis.cancel(); } catch (e) {}
      if (keepAliveRef.current) clearInterval(keepAliveRef.current);
    };
  }, [supported]);

  const stop = useCallback(() => {
    sessionRef.current++;
    if (keepAliveRef.current) { clearInterval(keepAliveRef.current); keepAliveRef.current = null; }
    try { supported && window.speechSynthesis.cancel(); } catch (e) {}
    setSpeaking(false); setSpeakingId('');
  }, [supported]);

  const getVoicesFor = useCallback((langCode: string) => rankVoicesForLang(voices, langCode), [voices]);

  const getBestVoice = useCallback((langCode: string) => {
    const matches = rankVoicesForLang(voices, langCode);
    const prefName = preferred[langCode];
    if (prefName) {
      const found = matches.find(v => v.name === prefName);
      if (found) return found;
    }
    return matches[0] || null;
  }, [voices, preferred]);

  const setVoiceForLang = useCallback((langCode: string, voiceName: string) => {
    setPreferred(p => ({ ...p, [langCode]: voiceName }));
  }, []);

  const speak = useCallback((text: string, langCode: string, opts: any = {}) => {
    const { id = 'default', onEnd, onWarn, onStart } = opts;
    if (!supported) {
      if (onWarn) onWarn('Speech playback is not supported in this browser.');
      if (onEnd) onEnd();
      return;
    }
    const clean = (text || '').trim();
    if (!clean) { if (onEnd) onEnd(); return; }

    stop();
    const mySession = sessionRef.current;
    const effectiveLang = detectTextLang(clean, langCode);
    const cfg = VOICE_LANGS[effectiveLang] || VOICE_LANGS.en;
    const liveVoices = voices.length ? voices : (window.speechSynthesis.getVoices() || []);
    const ranked = rankVoicesForLang(liveVoices, effectiveLang);
    const chosen = (preferred[effectiveLang] && ranked.find(v => v.name === preferred[effectiveLang])) || ranked[0] || null;

    if (!chosen && effectiveLang !== 'en' && onWarn) {
      onWarn(`No ${cfg.label} OS voice detected in this browser. ${cfg.hint}. Showing text script instead.`);
    }

    const chunks = splitSpeechChunks(clean, 165);
    if (!chunks.length) { if (onEnd) onEnd(); return; }

    setSpeaking(true); setSpeakingId(id);
    if (onStart) onStart();

    // Guard against Chromium pausing long regional utterances after ~15s
    keepAliveRef.current = setInterval(() => {
      try {
        if (window.speechSynthesis.speaking && window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      } catch (e) {}
    }, 4000);

    let i = 0;
    const finishAll = () => {
      if (sessionRef.current !== mySession) return;
      if (keepAliveRef.current) { clearInterval(keepAliveRef.current); keepAliveRef.current = null; }
      setSpeaking(false); setSpeakingId('');
      if (onEnd) onEnd();
    };

    const speakNext = () => {
      if (sessionRef.current !== mySession) return;
      if (i >= chunks.length) { finishAll(); return; }
      try {
        const u = new SpeechSynthesisUtterance(chunks[i++]);
        u.lang = chosen ? chosen.lang : cfg.bcp47;
        u.rate = cfg.rate;
        u.pitch = 1;
        if (chosen) u.voice = chosen;
        u.onend = () => { if (sessionRef.current === mySession) setTimeout(speakNext, 60); };
        u.onerror = (ev: any) => {
          if (sessionRef.current !== mySession) return;
          if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return;
          if (onWarn && i === 1) onWarn(`Could not play ${cfg.label} audio (${ev?.error || 'voice unavailable'}). Read the transcript below.`);
          finishAll();
        };
        window.speechSynthesis.speak(u);
      } catch (e) {
        finishAll();
      }
    };

    // Short delay after cancel() prevents Chromium silent-drop bug on regional voices
    setTimeout(() => {
      if (sessionRef.current === mySession) speakNext();
    }, 70);
  }, [supported, stop, voices, preferred]);

  return { supported, voices, speaking, speakingId, speak, stop, getVoicesFor, getBestVoice, setVoiceForLang, preferred };
}

/* ---------- Voice Assistant ---------- */
const SAMPLES: Record<string, string[]> = {
  en: ['Will it rain tomorrow?', 'What should I do for my paddy crop?', 'Any government scheme or alert?'],
  ta: ['நாளைக்கு மழை பெய்யுமா?', 'என் பயிருக்கு என்ன பாதிப்பு ஏற்படும்?', 'அரசு திட்டம் மற்றும் எச்சரிக்கை என்ன?'],
  hi: ['क्या कल बारिश होगी?', 'मेरी फसल के लिए क्या करूँ?', 'सरकारी योजना और अलर्ट क्या हैं?'],
  te: ['రేపు వర్షం పడుతుందా?', 'నా పంటకు ఏం చేయాలి?', 'ప్రభుత్వ పథకాలు ఏమిటి?'],
  kn: ['ನಾಳೆ ಮಳೆ ಬರುತ್ತದೆಯೇ?', 'ನನ್ನ ಬೆಳೆಗೆ ಏನು ಮಾಡಬೇಕು?', 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಯಾವುವು?'],
  ml: ['നാളെ മഴ പെയ്യുമോ?', 'എന്റെ വിളയ്ക്ക് എന്ത് ചെയ്യണം?', 'സർക്കാർ പദ്ധതികൾ എന്തൊക്കെയാണ്?'],
};
const ACT_TA: any = { heat: 'அதிகாலை அல்லது மாலையில் பாசனம் செய்யுங்கள்; மதிய நேரத்தில் மருந்து தெளிக்காதீர்கள்.', drought: 'உடனே பாசனத்தைத் திட்டமிட்டு, மூடாக்கு இடுங்கள்.', flood: 'கனமழைக்கு முன் வடிகால் வாய்க்கால்களைச் சுத்தம் செய்யுங்கள்.', rain: 'மழை நிற்கும் வரை உரம் மற்றும் மருந்து தெளிப்பதைத் தள்ளி வையுங்கள்.', wind: 'உயரமான செடிகளுக்கு முட்டுக் கொடுங்கள்.' };
const VOICE_UI: Record<string, any> = {
  en: { title: 'Talk to ClimateCrop AI', sub: 'Ask about weather, crop risks, alerts, or government schemes.', tap: 'Tap the microphone to speak', listen: 'Listening…', think: 'Thinking…', ph: 'Or type your question' },
  ta: { title: TA['Talk to ClimateCrop AI'], sub: TA['Ask about weather, crop risks, or what you should do next.'], tap: 'பேச மைக்கை அழுத்துங்கள்', listen: 'கேட்கிறேன்…', think: 'யோசிக்கிறேன்…', ph: 'அல்லது இங்கே தட்டச்சு செய்யுங்கள்' },
  hi: { title: 'ClimateCrop AI से बात करें', sub: 'मौसम, फसल जोखिम, अलर्ट या सरकारी योजनाओं के बारे में पूछें।', tap: 'बोलने के लिए माइक दबाएँ', listen: 'सुन रहा हूँ…', think: 'सोच रहा हूँ…', ph: 'या अपना सवाल यहाँ लिखें' },
  te: { title: 'ClimateCrop AI తో మాట్లాడండి', sub: 'వాతావరణం, పంట ప్రమాదాలు లేదా ప్రభుత్వ పథకాల గురించి అడగండి.', tap: 'మాట్లాడటానికి మైక్ నొక్కండి', listen: 'వింటున్నాను…', think: 'ఆలోచిస్తున్నాను…', ph: 'లేదా మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి' },
  kn: { title: 'ClimateCrop AI ಜೊತೆ ಮಾತನಾಡಿ', sub: 'ಹವಾಮಾನ, ಬೆಳೆ ಅಪಾಯ ಅಥವಾ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ.', tap: 'ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿರಿ', listen: 'ಕೇಳುತ್ತಿದ್ದೇನೆ…', think: 'ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ…', ph: 'ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ' },
  ml: { title: 'ClimateCrop AI-യോട് സംസാരിക്കൂ', sub: 'കാലാവസ്ഥ, വിള അപകടസാധ്യത, സർക്കാർ പദ്ധതികൾ എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ.', tap: 'സംസാരിക്കാൻ മൈക്ക് അമർത്തുക', listen: 'കേൾക്കുന്നു…', think: 'ആലോചിക്കുന്നു…', ph: 'അല്ലെങ്കിൽ നിങ്ങളുടെ ചോദ്യം ഇവിടെ ടൈപ്പ് ചെയ്യുക' },
};

function voiceReply(q: string, lang: string, ctx: any) {
  const { profile, w, risk, publishedBroadcast } = ctx;
  const eff = detectTextLang(q, lang);
  const tm = w[1], loc = profile.location.split(',')[0];
  const top = risk.top;
  const cropEn = profile.crop, stageEn = profile.stage.toLowerCase();
  const cropTa = TA[profile.crop] || profile.crop, stageTa = TA[profile.stage] || profile.stage;
  const topNEn = RISK_EN[top.key].toLowerCase(), topNTa = TA[RISK_EN[top.key]] || RISK_EN[top.key];
  const pubCount = publishedBroadcast ? publishedBroadcast.schemes.length : 0;
  const pubAlert = publishedBroadcast && publishedBroadcast.alerts[0] ? publishedBroadcast.alerts[0].title : '';

  const isRain = /rain|மழை|बारिश|वर्षा|వర్ష|ಮಳೆ|മഴ/i.test(q);
  const isHeat = /heat|hot|வெப்ப|வெயில்|गर्मी|तापमान|వేడి|ಬಿಸಿ|ചൂട്/i.test(q);
  const isWind = /wind|காற்று|हवा|గాలి|ಗಾಳಿ|കാറ്റ്/i.test(q);
  const isFlood = /flood|waterlog|வெள்ள|நீர் தேக்க|बाढ़|వరద|ಪ್ರವಾಹ|വെള്ളപ്പൊക്കം/i.test(q);
  const isScheme = /scheme|subsid|loan|pm-kisan|pmfby|insur|farmer id|alert|publish|திட்டம்|மானிய|எச்சரிக்கை|அரசு|योजना|बीमा|अलर्ट|सरकार|పథక|ప్రభుత్వ|ಯೋಜನೆ|ಸರ್ಕಾರಿ|പദ്ധതി|സർക്കാർ/i.test(q);
  const isImpact = /பாதிப்பு|affect|impact|risk|प्रभाव|जोखिम|ప్రభావ|ಪರಿಣಾಮ|ബാധി/i.test(q);
  const isAction = /what should|do for|action|crop|பயிர்|என்ன செய்|फसल|क्या कर|పంట|బెಳೆ|വിള/i.test(q);

  if (eff === 'ta') {
    if (isScheme) return publishedBroadcast
      ? `விவசாயிகள் அலுவலக மையம் அதிகாரப்பூர்வ அறிவிப்பு: “${pubAlert}”. ${pubCount} அரசு திட்டங்கள் ஒதுக்கப்பட்டுள்ளன (${publishedBroadcast.schemes.map((s: any) => s.short).join(', ')}). விவசாயி அடையாள அட்டை, ஆதார் மற்றும் வங்கி புத்தகத்துடன் டாஷ்போர்டில் “விண்ணப்பிக்கும் முறை” பகுதியைப் பாருங்கள்.`
      : `தற்போது புதிய அதிகாரப்பூர்வ அறிவிப்பு வெளியிடப்படவில்லை. விவசாயிகள் அலுவலக அதிகாரி “வெளியிடு” (Publish) பட்டனை அழுத்திய பின்னரே அரசு திட்டங்கள் மற்றும் AI அழைப்பு அனுப்பப்படும்.`;
    if (isRain) return `மாதிரி முன்னறிவிப்பு (${loc}): நாளை மழைக்கு ${tm.prob}% வாய்ப்பு, சுமார் ${tm.rain} மி.மீ. ${cropTa} (${stageTa}) பயிருக்கு மருந்து தெளிப்பதைத் தவிர்த்து, வடிகால் வாய்க்கால்களைத் திறந்து வையுங்கள்.`;
    if (isHeat) return `நாளை பகல் வெப்பம் சுமார் ${tm.hi}°C. ${cropTa} (${stageTa}) பயிருக்கு மதியம் 12–3 மணி வெப்ப அழுத்தம் ஏற்படலாம். அதிகாலை அல்லது மாலை 5 மணிக்குப் பிறகு பாசனம் செய்யுங்கள்.`;
    if (isFlood) return `அடுத்த சில நாட்களில் மொத்த மழை சுமார் ${risk.tot} மி.மீ. தாழ்வான வயல்களில் நீர் தேங்காமல் இருக்க வடிகால் வாய்க்கால்களையும் வரப்புகளையும் சுத்தம் செய்யுங்கள்.`;
    if (isWind) return `காற்றின் வேகம் சுமார் ${risk.maxWind} கி.மீ/மணி வரை வீசலாம். ${cropTa} செடிகளுக்கு முட்டுக் கொடுத்து பாதுகாக்கவும்.`;
    if (isImpact) return `தற்போதைய மாதிரி மதிப்பீட்டில் உங்கள் ${cropTa} பயிருக்கு அதிக ஆபத்து: ${topNTa} (${top.value}%). மொத்த ஆபத்து மதிப்பெண் ${risk.score}/100.`;
    if (isAction) return `${cropTa} (${stageTa}) பயிருக்கு: ${ACT_TA[top.key]} இது மாதிரி ஆலோசனை மட்டுமே.`;
    return 'வானிலை, மழை, வெப்பம், அரசு திட்டம் அல்லது உங்கள் பயிர் பற்றி கேளுங்கள். உதாரணம்: “நாளைக்கு மழை பெய்யுமா?”';
  }
  if (eff === 'hi') {
    if (isScheme) return publishedBroadcast
      ? `किसान कार्यालय केंद्र की आधिकारिक सूचना: "${pubAlert}"। ${pubCount} सरकारी योजनाएँ आवंटित हैं (${publishedBroadcast.schemes.map((s: any) => s.short).join(', ')})। किसान आईडी, आधार और बैंक पासबुक के साथ आवेदन के चरण डैशबोर्ड पर देखें।`
      : `अभी कोई नई घोषणा प्रकाशित नहीं हुई है। किसान अधिकारी के "Publish" करने पर ही योजना अलर्ट और AI कॉल भेजे जाएँगे।`;
    if (isRain) return `${loc} का अनुमान: कल बारिश की ${tm.prob}% संभावना है (लगभग ${tm.rain} मिमी)। अपनी ${cropEn} (${stageEn}) फसल पर छिड़काव टालें और जल निकासी साफ रखें।`;
    if (isHeat) return `कल अधिकतम तापमान लगभग ${tm.hi}°C रहेगा। ${cropEn} की सिंचाई सुबह जल्दी या शाम 5 बजे के बाद करें।`;
    if (isAction || isImpact) return `आपकी ${cropEn} फसल के लिए सबसे बड़ा जोखिम ${topNEn} (${top.value}%) है। कुल जोखिम स्कोर ${risk.score}/100 है। ${ACT[top.key]}`;
    return `मौसम, बारिश, गर्मी या सरकारी योजनाओं के बारे में पूछें। उदाहरण: "क्या कल बारिश होगी?"`;
  }
  if (eff === 'te') {
    if (isScheme) return publishedBroadcast
      ? `రైతు కార్యాలయ కేంద్రం అధికారిక ప్రకటన: "${pubAlert}". ${pubCount} ప్రభుత్వ పథకాలు అందుబాటులో ఉన్నాయి. రైతు ఐడీ, ఆధార్, బ్యాంక్ పాస్‌బుక్‌తో దరఖాస్తు విధానాన్ని డాష్‌బోర్డ్‌లో చూడండి.`
      : `ప్రస్తుతం అధికారిక ప్రకటన విడుదల కాలేదు. అధికారి "Publish" బటన్ నొక్కిన తర్వాతే AI కాల్ మరియు పథకాల వివరాలు పంపబడతాయి.`;
    if (isRain) return `${loc} అంచనా: రేపు వర్షం పడే అవకాశం ${tm.prob}% (సుమారు ${tm.rain} మి.మీ.). ${cropEn} పంటలో నీటి నిల్వ లేకుండా కాలువలు శుభ్రం చేయండి.`;
    if (isHeat) return `రేపు గరిష్ట ఉష్ణోగ్రత సుమారు ${tm.hi}°C ఉంటుంది. ఉదయం లేదా సాయంత్రం 5 గంటల తర్వాత నీరు పెట్టండి.`;
    return `మీ ${cropEn} పంటకు ప్రధాన ప్రమాదం ${topNEn} (${top.value}%). వర్షం, వేడి లేదా ప్రభుత్వ పథకాల గురించి అడగండి.`;
  }
  if (eff === 'kn') {
    if (isScheme) return publishedBroadcast
      ? `ರೈತ ಕಚೇರಿ ಕೇಂದ್ರದ ಅಧಿಕೃತ ಪ್ರಕಟಣೆ: "${pubAlert}". ${pubCount} ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಲಭ್ಯವಿವೆ. ರೈತ ಐಡಿ, ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್‌ನೊಂದಿಗೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಅರ್ಜಿ ವಿಧಾನ ನೋಡಿ.`
      : `ಇನ್ನೂ ಯಾವುದೇ ಅಧಿಕೃತ ಪ್ರಕಟಣೆ ಪ್ರಕಟಗೊಂಡಿಲ್ಲ. ಅಧಿಕಾರಿ "Publish" ಒತ್ತಿದ ನಂತರವೇ AI ಕರೆ ಮತ್ತು ಯೋಜನೆ ಮಾಹಿತಿ ಬರುತ್ತದೆ.`;
    if (isRain) return `${loc} ಮುನ್ಸೂಚನೆ: ನಾಳೆ ಮಳೆ ಸಾಧ್ಯತೆ ${tm.prob}% (ಸುಮಾರು ${tm.rain} ಮಿ.ಮೀ.). ${cropEn} ಬೆಳೆಗೆ ನೀರು ಹರಿಯಲು ಕಾಲುವೆಗಳನ್ನು ತೆರೆಯಿರಿ.`;
    if (isHeat) return `ನಾಳೆ ಗರಿಷ್ಠ ತಾಪಮಾನ ಸುಮಾರು ${tm.hi}°C ಇರುತ್ತದೆ. ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ 5 ಗಂಟೆಯ ನಂತರ ನೀರಾವರಿ ಮಾಡಿ.`;
    return `ನಿಮ್ಮ ${cropEn} ಬೆಳೆಗೆ ಪ್ರಮುಖ ಅಪಾಯ ${topNEn} (${top.value}%). ಮಳೆ, ಬಿಸಿ ಅಥವಾ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ.`;
  }
  if (eff === 'ml') {
    if (isScheme) return publishedBroadcast
      ? `കർഷക ഓഫീസ് കേന്ദ്രത്തിന്റെ ഔദ്യോഗിക അറിയിപ്പ്: "${pubAlert}". ${pubCount} സർക്കാർ പദ്ധതികൾ ലഭ്യമാണ്. കർഷക ഐഡി, ആധാർ, ബാങ്ക് പാസ്ബുക്ക് എന്നിവയുമായി ഡാഷ്‌ബോർഡിൽ അപേക്ഷിക്കാനുള്ള വഴി കാണുക.`
      : `പുതിയ ഔദ്യോഗിക അറിയിപ്പ് ഇതുവരെ പ്രസിദ്ധീകരിച്ചിട്ടില്ല. ഓഫീസർ "Publish" അമർത്തിയാൽ മാത്രമേ AI കോളും പദ്ധതി വിവരങ്ങളും ലഭിക്കൂ.`;
    if (isRain) return `${loc} പ്രവചനം: നാളെ മഴ സാധ്യത ${tm.prob}% (ഏകദേശം ${tm.rain} മി.മീ.). ${cropEn} കൃഷിയിടത്തിൽ നീർവാർച്ച ഉറപ്പാക്കുക.`;
    if (isHeat) return `നാളെ പരമാവധി താപനില ഏകദേശം ${tm.hi}°C ആയിരിക്കും. രാവിലെയോ വൈകുന്നേരം 5 മണിക്ക് ശേഷമോ നനയ്ക്കുക.`;
    return `നിങ്ങളുടെ ${cropEn} വിളയ്ക്കുള്ള പ്രധാന അപകടം ${topNEn} (${top.value}%) ആണ്. മഴ, ചൂട് അല്ലെങ്കിൽ സർക്കാർ പദ്ധതികൾ ചോദിക്കുക.`;
  }

  if (isScheme) return publishedBroadcast
    ? `Official Farmer Office notice: "${pubAlert}". ${pubCount} government scheme(s) allocated (${publishedBroadcast.schemes.map((s: any) => s.short).join(', ')}). Check the Dashboard banner for step-by-step application instructions with your Farmer ID, Aadhaar, and bank passbook.`
    : `No official alert or scheme broadcast has been published yet. Once the Farmer Officer clicks Publish in the Farmer Office Center, the alert and AI agent calls will go out to registered farmers.`;
  if (isRain) return `Sample forecast for ${loc}: about a ${tm.prob}% chance of rain tomorrow, around ${tm.rain} mm. For your ${cropEn} at the ${stageEn} stage, avoid spraying and keep drainage channels open.`;
  if (isHeat) return `Tomorrow's high is about ${tm.hi}°C. Your ${cropEn} at the ${stageEn} stage may feel heat stress between 12 and 3 PM. Irrigate early morning or after 5 PM.`;
  if (isFlood) return `Total 7-day forecast rainfall is ${risk.tot} mm. Open outlet channels and check field bunds to protect your ${cropEn} from waterlogging.`;
  if (isWind) return `Winds may peak near ${risk.maxWind} km/h. Support vulnerable plants and secure loose covers.`;
  if (isImpact) return `In the current sample assessment, the biggest risk to your ${cropEn} is ${topNEn} at ${top.value}%. Overall risk score is ${risk.score}/100.`;
  if (isAction) return `For your ${cropEn} at the ${stageEn} stage: ${ACT[top.key]} ${CROP_TIP[profile.crop]} This is demo advice.`;
  return 'Try asking about rain, heat, wind, government schemes, or what to do for your crop. For example: "Will it rain tomorrow?"';
}

function VoicePage() {
  const ctx = useApp();
  const { profile, t, toast, speech } = ctx;
  const [vlang, setVlang] = useState(profile.lang === 'ta' ? 'ta' : 'en');
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [thinking, setThinking] = useState(false);
  const [hist, setHist] = useState<any[]>([]);
  const [text, setText] = useState('');
  const [mode, setMode] = useState('');
  const [autoSpeak, setAutoSpeak] = useState(true);
  const recRef = useRef<any>(null);
  const timers = useRef<any[]>([]);
  const idx = useRef(0);
  const liveTranscriptRef = useRef('');
  const finalizedRef = useRef(false);
  const vlangRef = useRef(vlang);
  const ctxRef = useRef(ctx);

  useEffect(() => { vlangRef.current = vlang; }, [vlang]);
  useEffect(() => { ctxRef.current = ctx; }, [ctx]);
  // Keep voice language synced when user changes the global top-bar language switch
  useEffect(() => {
    if (profile.lang === 'ta') setVlang('ta');
    else if (vlang === 'ta' && profile.lang === 'en') setVlang('en');
  }, [profile.lang]);

  const srSupported = !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    try { recRef.current && recRef.current.abort(); } catch (e) {}
    speech.stop();
  }, []);

  const langVoices = speech.getVoicesFor(vlang);
  const bestVoice = speech.getBestVoice(vlang);
  const langCfg = VOICE_LANGS[vlang] || VOICE_LANGS.en;
  const ui = VOICE_UI[vlang] || VOICE_UI.en;

  const finish = useCallback((rawQ: string) => {
    const q = (rawQ || '').trim();
    setListening(false); setTranscript('');
    liveTranscriptRef.current = '';
    if (!q) return;
    const replyLang = detectTextLang(q, vlangRef.current);
    setHist(h => [...h, { id: Date.now() + 'u', r: 'u', x: q, lang: replyLang }]);
    setThinking(true);
    timers.current.push(setTimeout(() => {
      const answer = voiceReply(q, replyLang, ctxRef.current);
      const mid = Date.now() + 'a';
      setHist(h => [...h, { id: mid, r: 'a', x: answer, lang: replyLang }]);
      setThinking(false);
      if (autoSpeak) {
        speech.speak(answer, replyLang, {
          id: mid,
          onWarn: (msg: string) => toast(msg),
        });
      }
    }, 500));
  }, [autoSpeak, speech, toast]);

  const simulate = (reason?: string) => {
    if (reason) toast(reason);
    setMode('Simulated regional voice demo'); setListening(true); setTranscript('');
    const list = SAMPLES[vlangRef.current] || SAMPLES.en;
    const s = list[idx.current++ % list.length]; let i = 0;
    timers.current.push(setTimeout(function typ() {
      i++; setTranscript(s.slice(0, i));
      if (i < s.length) timers.current.push(setTimeout(typ, 45));
      else timers.current.push(setTimeout(() => finish(s), 450));
    }, 450));
  };

  const toggle = () => {
    if (listening) {
      timers.current.forEach(clearTimeout);
      const pending = liveTranscriptRef.current.trim();
      try { recRef.current && recRef.current.stop(); } catch (e) {}
      setListening(false);
      if (pending && !finalizedRef.current) { finalizedRef.current = true; finish(pending); }
      else setTranscript('');
      return;
    }
    speech.stop();
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SR) {
      try {
        const r = new SR();
        r.lang = (VOICE_LANGS[vlangRef.current] || VOICE_LANGS.en).bcp47;
        r.interimResults = true;
        r.continuous = false;
        r.maxAlternatives = 1;
        liveTranscriptRef.current = '';
        finalizedRef.current = false;
        r.onresult = (e: any) => {
          const x = Array.from(e.results).map((q: any) => q[0].transcript).join(' ').trim();
          liveTranscriptRef.current = x;
          setTranscript(x);
          if (e.results[e.results.length - 1].isFinal && !finalizedRef.current) {
            finalizedRef.current = true;
            finish(x);
          }
        };
        r.onerror = (ev: any) => {
          const code = ev?.error || '';
          setListening(false);
          if (code === 'aborted') return;
          if (code === 'no-speech') { toast('No speech detected. Try again or tap a sample question.'); return; }
          if (code === 'language-not-supported') {
            simulate(`${langCfg.label} speech recognition is not supported by this browser — running demo input.`);
            return;
          }
          if (code === 'not-allowed' || code === 'service-not-allowed') {
            toast('Microphone permission denied. Allow mic access or type below.');
            return;
          }
          simulate(`Mic unavailable (${code || 'error'}) — running simulated demo.`);
        };
        r.onend = () => {
          setListening(false);
          // Fix for Android/Chrome regional recognition ending without isFinal=true
          if (!finalizedRef.current && liveTranscriptRef.current.trim()) {
            finalizedRef.current = true;
            finish(liveTranscriptRef.current);
          }
        };
        recRef.current = r;
        setMode(`Live browser mic (${r.lang})`);
        r.start();
        setListening(true);
        return;
      } catch (e) { /* fall through to simulate */ }
    }
    simulate('Speech recognition not supported here — running simulated demo.');
  };

  const speakMsg = (msg: any) => {
    if (speech.speaking && speech.speakingId === msg.id) { speech.stop(); return; }
    speech.speak(msg.x, msg.lang || vlang, {
      id: msg.id,
      onWarn: (wMsg: string) => toast(wMsg),
    });
  };

  const last = [...hist].reverse().find(m => m.r === 'a');
  return (
    <div className="space-y-5">
      <Header title={t('Voice Assistant')} sub={locLabel(profile.location, profile.lang)} tag />
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="p-5 sm:p-6 lg:col-span-3 text-center">
          <h2 className="font-display font-extrabold text-2xl text-ink">{ui.title}</h2>
          <p className="text-sm text-stone-600 mt-1">{ui.sub}</p>

          <p className="text-xs font-semibold text-stone-500 mt-4 mb-2">{t('Regional Voice Language (6 Indian languages)')}</p>
          <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Voice language">
            {VOICE_LANG_LIST.map(l => (
              <button key={l.code} onClick={() => { setVlang(l.code); speech.stop(); }}
                className={'px-3 py-1.5 rounded-xl text-xs font-semibold transition border ' + (vlang === l.code ? 'bg-forest text-white border-forest shadow-sm' : 'bg-white text-stone-600 border-stone-200 hover:bg-green-50 hover:text-forest')}>
                {l.native}{l.code !== 'en' ? <span className="opacity-75 ml-1">({l.label})</span> : null}
              </button>
            ))}
          </div>

          <div className="mt-3 rounded-xl bg-stone-50 border border-stone-200/80 px-3 py-2 text-left text-xs flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
            <div className="flex items-center gap-2 min-w-0">
              <span className={'h-2 w-2 rounded-full shrink-0 ' + (bestVoice ? 'bg-emerald-500' : 'bg-amber-500')} />
              <span className="text-stone-700 truncate">
                {bestVoice ? <><b>{langCfg.label} voice ready:</b> {bestVoice.name} ({bestVoice.lang})</> : <><b>No {langCfg.label} OS voice installed.</b> Text replies work; audio uses fallback.</>}
              </span>
            </div>
            <label className="inline-flex items-center gap-1.5 shrink-0 font-semibold text-stone-600 cursor-pointer">
              <input type="checkbox" checked={autoSpeak} onChange={e => setAutoSpeak(e.target.checked)} className="accent-green-700" />
              {t('Auto-speak')}
            </label>
          </div>
          {langVoices.length > 1 && (
            <div className="mt-2 flex items-center justify-center gap-2 text-xs">
              <span className="text-stone-500">{t('Voice:')}</span>
              <select value={bestVoice?.name || ''} onChange={e => speech.setVoiceForLang(vlang, e.target.value)} className="rounded-lg border border-stone-200 bg-white px-2 py-1 text-xs text-ink max-w-[260px]">
                {langVoices.map((v: SpeechSynthesisVoice) => <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>)}
              </select>
            </div>
          )}
          {!bestVoice && vlang !== 'en' && (
            <p className="mt-2 text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 text-left">
              <b>Fix missing {langCfg.label} voice:</b> {langCfg.hint}. Edge & Chrome on desktop/Android provide the best Indian regional voices.
            </p>
          )}

          <div className="relative mx-auto mt-5 h-32 w-32 grid place-items-center">
            {listening && <><span className="absolute inset-3 rounded-full bg-fresh/40 ring-pulse" /><span className="absolute inset-3 rounded-full bg-fresh/30 ring-pulse" style={{ animationDelay: '.6s' }} /></>}
            <button onClick={toggle} aria-pressed={listening} aria-label={listening ? 'Stop listening' : 'Start listening'} className={'relative h-[88px] w-[88px] rounded-full text-white grid place-items-center shadow-xl transition ' + (listening ? 'bg-red-600' : 'bg-forest hover:bg-green-800')}><Icon n={listening ? 'stop' : 'mic'} size={34} /></button>
          </div>
          <p className="text-sm font-semibold text-ink mt-1 flex items-center justify-center gap-2" aria-live="polite">
            {speech.speaking && <AudioWave active color="#166534" />}
            {listening ? ui.listen : thinking ? ui.think : speech.speaking ? `Speaking ${langCfg.native}…` : ui.tap}
          </p>
          <div className="mt-3 min-h-[52px] rounded-xl bg-stone-50 border border-dashed border-stone-300 px-4 py-3 text-sm text-stone-700 text-left"><span className="block text-[10px] font-bold uppercase tracking-wide text-stone-400 mb-0.5">{profile.lang === 'ta' ? 'பேச்சு → உரை' : 'Speech to text'} ({langCfg.bcp47})</span>{transcript || <span className="text-stone-400">{t('Your words appear here')}</span>}</div>
          <p className="text-[11px] text-stone-500 mt-2">{mode ? `Mode: ${mode}.` : srSupported ? `Browser speech recognition supported for ${langCfg.bcp47} (where OS allows).` : 'Speech recognition unavailable here — simulated demo will run.'}</p>
          <div className="mt-4 flex flex-wrap gap-2 justify-center">{(SAMPLES[vlang] || SAMPLES.en).map((s: string) => <button key={s} onClick={() => finish(s)} className="rounded-full bg-green-50 text-forest text-xs font-semibold px-3 py-1.5 hover:bg-green-100">{s}</button>)}</div>
          <form className="flex gap-2 mt-4" onSubmit={e => { e.preventDefault(); finish(text); setText(''); }}>
            <input id="vtext" value={text} onChange={e => setText(e.target.value)} placeholder={ui.ph} className={selCls} aria-label="Type a question" />
            <button className="rounded-xl bg-forest text-white px-4 grid place-items-center" aria-label="Send"><Icon n="send" size={18} /></button>
          </form>
        </Card>
        <div className="lg:col-span-2 space-y-4 min-w-0">
          <Card className="p-5">
            <CardTitle icon="sparkle" right={<DemoTag label={t('Regional AI Voice')} />}>{t('AI response')}</CardTitle>
            {thinking ? <div className="skel h-20" /> : last ? (
              <div className="page-in">
                <p className="text-sm text-ink leading-relaxed">{last.x}</p>
                <div className="mt-3 flex items-center gap-3">
                  <button onClick={() => speakMsg(last)} className="inline-flex items-center gap-1.5 rounded-lg bg-green-50 text-forest px-3 py-1.5 text-xs font-semibold hover:bg-green-100">
                    <Icon n={speech.speaking && speech.speakingId === last.id ? 'stop' : 'volume'} size={14} />
                    {speech.speaking && speech.speakingId === last.id ? t('Stop') : t('Read aloud')}
                  </button>
                  <span className="text-[11px] text-stone-500">{(VOICE_LANGS[last.lang || vlang] || VOICE_LANGS.en).native}</span>
                </div>
              </div>
            ) : <Empty icon="mic" title={t('No answer yet')} hint={t('Ask a question in English, Tamil, Hindi, Telugu, Kannada, or Malayalam.')} />}
          </Card>
          <Card className="p-5">
            <CardTitle icon="chat" right={hist.length > 0 && <button onClick={() => { speech.stop(); setHist([]); }} className="text-xs font-semibold text-stone-500 hover:text-forest">{t('Clear')}</button>}>{t('Conversation')}</CardTitle>
            {hist.length === 0 ? <p className="text-sm text-stone-500">{t('Your conversation history will appear here.')}</p> : (
              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">{hist.map((m) => (
                <div key={m.id} className={'flex ' + (m.r === 'u' ? 'justify-end' : 'justify-start')}>
                  <div className={'max-w-[88%] rounded-2xl px-3.5 py-2 text-sm ' + (m.r === 'u' ? 'bg-forest text-white rounded-br-md' : 'bg-stone-100 text-ink rounded-bl-md')}>
                    <div>{m.x}</div>
                    {m.r === 'a' && <button onClick={() => speakMsg(m)} className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-forest hover:underline"><Icon n={speech.speaking && speech.speakingId === m.id ? 'stop' : 'volume'} size={12} />{speech.speaking && speech.speakingId === m.id ? 'Stop' : 'Play'}</button>}
                  </div>
                </div>
              ))}</div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------- Farmer Office Center (Admin Portal + AI Agent Calling) ---------- */
const TN_DISTRICTS = [
  'Coimbatore', 'Chennai', 'Madurai', 'Thanjavur', 'Tiruchirappalli',
  'Salem', 'Erode', 'Tirunelveli', 'Nilgiris (Ooty)', 'Vellore',
  'Dindigul', 'Kanchipuram', 'Nagapattinam', 'Thoothukudi', 'Villupuram',
];

const DEFAULT_SCHEMES = [
  {
    id: 'pm-kisan',
    short: 'PM-KISAN',
    name: 'PM-KISAN Samman Nidhi',
    taName: 'பிஎம்-கிசான் சம்மான் நிதி திட்டம்',
    category: 'Income Support',
    benefit: '₹6,000 per year in 3 equal installments directly to bank account',
    taBenefit: 'ஆண்டுக்கு ₹6,000 மூன்று சம தவணைகளில் நேரடியாக வங்கிக் கணக்கில் செலுத்தப்படும்',
    eligibility: 'Small and marginal landholding farmer families with valid Farmer ID & Aadhaar-seeded bank account',
    docs: ['Farmer ID Card', 'Aadhaar Card', 'Land Record (Patta / Chitta)', 'Bank Passbook (Aadhaar-linked)'],
    taDocs: ['விவசாயி அடையாள அட்டை', 'ஆதார் அட்டை', 'நில ஆவணம் (பட்டா / சிட்டா)', 'வங்கி பாஸ்புக் (ஆதார் இணைக்கப்பட்ட)'],
    steps: [
      'Visit pmkisan.gov.in or your nearest Common Service Centre (CSC) / Farmer Office Center.',
      'Select "New Farmer Registration" and enter your Aadhaar number and Farmer ID.',
      'Upload your Patta/Chitta land document and bank account details.',
      'Complete e-KYC using Aadhaar OTP or biometrics at the Farmer Office.',
      'Track approval status under "Know Your Status" or call helpline 155261.',
    ],
    taSteps: [
      'pmkisan.gov.in இணையதளம் அல்லது அருகிலுள்ள பொது சேவை மையம் / விவசாயிகள் அலுவலக மையத்திற்குச் செல்லவும்.',
      '"புதிய விவசாயி பதிவு" என்பதைத் தேர்ந்தெடுத்து ஆதார் மற்றும் விவசாயி அடையாள எண்ணை உள்ளிடவும்.',
      'பட்டா/சிட்டா நில ஆவணம் மற்றும் வங்கிக் கணக்கு விவரங்களைப் பதிவேற்றவும்.',
      'ஆதார் OTP அல்லது கைரேகை மூலம் e-KYC முடிக்கவும்.',
      '155261 உதவி எண்ணில் ஒப்புதல் நிலையை அறிந்து கொள்ளலாம்.',
    ],
    helpline: '155261 / 1800-115-526',
    portal: 'pmkisan.gov.in',
    alertTags: ['heat', 'drought', 'rain', 'flood', 'wind', 'all'],
  },
  {
    id: 'pmfby',
    short: 'PMFBY Insurance',
    name: 'Pradhan Mantri Fasal Bima Yojana (Crop Insurance)',
    taName: 'பிரதம மந்திரி பயிர் காப்பீட்டுத் திட்டம் (PMFBY)',
    category: 'Climate & Crop Insurance',
    benefit: 'Full sum insured protection against rain, flood, drought, hailstorm & cyclone crop loss (low premium: 1.5%–2%)',
    taBenefit: 'மழை, வெள்ளம், வறட்சி மற்றும் புயல் பயிர் சேதங்களுக்கு குறைந்த பிரீமியத்தில் (1.5%–2%) முழு காப்பீட்டு பாதுகாப்பு',
    eligibility: 'All farmers growing notified crops in the district (loanee and non-loanee farmers)',
    docs: ['Farmer ID Card', 'Aadhaar Card', 'Sowing Certificate / Adangal', 'Bank Passbook'],
    taDocs: ['விவசாயி அடையாள அட்டை', 'ஆதார் அட்டை', 'விதைப்பு சான்று / அடங்கல்', 'வங்கி பாஸ்புக்'],
    steps: [
      'Apply through pmfby.gov.in, your bank branch, CSC, or the Uzhavan / Farmer Office Center before the seasonal cutoff.',
      'Enter your Farmer ID, district, village, survey number, and crop details.',
      'Pay the subsidized farmer premium (2% Kharif, 1.5% Rabi, 5% commercial/horticultural).',
      'If rain or flood damages your crop, report within 72 hours via the Crop Insurance app or helpline 14447.',
      'Claim compensation is transferred directly to your bank account after field inspection.',
    ],
    taSteps: [
      'pmfby.gov.in, வங்கி கிளை, CSC அல்லது உழவன் / விவசாயிகள் அலுவலக மையம் மூலம் விண்ணப்பிக்கவும்.',
      'விவசாயி அடையாள எண், மாவட்டம், கிராமம், சர்வே எண் மற்றும் பயிர் விவரங்களை உள்ளிடவும்.',
      'மானிய பிரீமியத்தைச் (காரீப் 2%, ரபி 1.5%) செலுத்தவும்.',
      'மழை அல்லது வெள்ள சேதம் ஏற்பட்டால் 72 மணி நேரத்திற்குள் 14447 எண்ணிற்குத் தெரிவிக்கவும்.',
      'ஆய்வுக்குப் பிறகு இழப்பீட்டுத் தொகை நேரடியாக வங்கிக் கணக்கில் வரவு வைக்கப்படும்.',
    ],
    helpline: '14447',
    portal: 'pmfby.gov.in',
    alertTags: ['rain', 'flood', 'wind', 'drought', 'heat', 'all'],
  },
  {
    id: 'kcc',
    short: 'KCC Loan',
    name: 'Kisan Credit Card (KCC)',
    taName: 'கிசான் கிரெடிட் கார்டு (குறைந்த வட்டி கடன்)',
    category: 'Credit & Loan',
    benefit: 'Crop loan up to ₹3 lakh at an effective 4% annual interest rate with timely repayment',
    taBenefit: 'சரியான நேரத்தில் திருப்பிச் செலுத்தினால் 4% வட்டியில் ₹3 லட்சம் வரை பயிர் கடன்',
    eligibility: 'Owner-cultivators, tenant farmers, and sharecroppers with valid Farmer ID',
    docs: ['Farmer ID Card', 'Aadhaar & PAN Card', 'Land Record (Patta/Chitta) or lease copy', '2 Passport photos'],
    taDocs: ['விவசாயி அடையாள அட்டை', 'ஆதார் & பான் அட்டை', 'பட்டா/சிட்டா அல்லது குத்தகை நகல்', '2 பாஸ்போர்ட் புகைப்படங்கள்'],
    steps: [
      'Download the KCC form from pmkisan.gov.in or collect it at your local cooperative/nationalized bank.',
      'Submit the filled form with your Farmer ID, Aadhaar, and land record at the bank or Farmer Office Center.',
      'For loans up to ₹1.6 lakh, no collateral security is required.',
      'After verification, your KCC card and credit limit are activated within 14 days.',
    ],
    taSteps: [
      'கூட்டுறவு அல்லது தேசியமயமாக்கப்பட்ட வங்கியில் KCC விண்ணப்பத்தைப் பெறவும்.',
      'விவசாயி அடையாள அட்டை, ஆதார் மற்றும் நில ஆவணத்துடன் சமர்ப்பிக்கவும்.',
      '₹1.6 லட்சம் வரையிலான கடனுக்கு பிணையம் தேவையில்லை.',
      'சரிபார்ப்பிற்குப் பின் 14 நாட்களில் KCC அட்டை வழங்கப்படும்.',
    ],
    helpline: '1800-180-1551',
    portal: 'myscheme.gov.in',
    alertTags: ['heat', 'drought', 'rain', 'flood', 'all'],
  },
  {
    id: 'tn-micro-irr',
    short: 'TN Micro Irrigation',
    name: 'TN Drip & Sprinkler Micro Irrigation Subsidy',
    taName: 'தமிழ்நாடு நுண்ணீர் பாசன மானியத் திட்டம்',
    category: 'Water & Drought Support',
    benefit: 'Up to 100% subsidy for small/marginal farmers (75% for others) on drip and sprinkler sets',
    taBenefit: 'சிறு மற்றும் குறு விவசாயிகளுக்கு சொட்டு/தெளிப்பு நீர்ப்பாசன கருவிகளுக்கு 100% வரை மானியம்',
    eligibility: 'Registered Tamil Nadu farmers owning or cultivating agricultural land with water source',
    docs: ['Farmer ID Card', 'Aadhaar Card', 'Chitta / Adangal & Field Map', 'Soil & Water Test (if available)'],
    taDocs: ['விவசாயி அடையாள அட்டை', 'ஆதார் அட்டை', 'சிட்டா / அடங்கல் & வயல் வரைபடம்', 'மண் & நீர் பரிசோதனை'],
    steps: [
      'Register on the Uzhavan app or tnhorticulture.tn.gov.in (MIMIS portal).',
      'Select your preferred empaneled micro-irrigation company and upload land records.',
      'The Block Horticulture / Agriculture Officer verifies your field and issues work order.',
      'Subsidy is credited directly after installation and field inspection.',
    ],
    taSteps: [
      'உழவன் செயலி அல்லது tnhorticulture.tn.gov.in இணையதளத்தில் பதிவு செய்யவும்.',
      'அங்கீகரிக்கப்பட்ட நுண்ணீர் பாசன நிறுவனத்தைத் தேர்ந்தெடுத்து நில ஆவணங்களைப் பதிவேற்றவும்.',
      'வட்டார தோட்டக்கலை / வேளாண் அதிகாரி வயலை ஆய்வு செய்து பணி ஆணை வழங்குவார்.',
      'பொருத்திய பின் மானியம் நேரடியாக வழங்கப்படும்.',
    ],
    helpline: '1800-425-1551',
    portal: 'tnhorticulture.tn.gov.in',
    alertTags: ['heat', 'drought', 'all'],
  },
  {
    id: 'pm-kusum',
    short: 'PM-KUSUM Solar',
    name: 'PM-KUSUM Solar Agriculture Pump Scheme',
    taName: 'பிஎம்-குசும் சூரிய சக்தி பம்பு திட்டம்',
    category: 'Energy Subsidy',
    benefit: 'Up to 60% government subsidy on standalone solar irrigation pumps',
    taBenefit: 'தனிப்பட்ட சூரிய சக்தி பாசன பம்புகளுக்கு 60% வரை அரசு மானியம்',
    eligibility: 'Farmers seeking off-grid solar water pumps to lower irrigation cost',
    docs: ['Farmer ID Card', 'Aadhaar Card', 'Land Ownership Proof', 'Bank Passbook'],
    taDocs: ['விவசாயி அடையாள அட்டை', 'ஆதார் அட்டை', 'நில உரிமை சான்று', 'வங்கி பாஸ்புக்'],
    steps: [
      'Apply through the state agriculture/energy portal (aed.tn.gov.in) or Farmer Office Center.',
      'Choose pump capacity (3 HP to 10 HP) based on your land size.',
      'Deposit the farmer share once your application is shortlisted.',
      'Authorized vendor installs the solar pump and completes verification.',
    ],
    taSteps: [
      'aed.tn.gov.in இணையதளம் அல்லது விவசாயிகள் அலுவலக மையம் மூலம் விண்ணப்பிக்கவும்.',
      'நிலத்தின் அளவிற்கு ஏற்ப 3 HP முதல் 10 HP பம்பைத் தேர்ந்தெடுக்கவும்.',
      'தேர்வானவுடன் விவசாயி பங்குத் தொகையைச் செலுத்தவும்.',
      'அங்கீகரிக்கப்பட்ட நிறுவனம் சூரிய சக்தி பம்பைப் பொருத்தி சரிபார்க்கும்.',
    ],
    helpline: '1800-180-3333',
    portal: 'pmkusum.mnre.gov.in',
    alertTags: ['heat', 'drought', 'all'],
  },
];

const DEFAULT_FARMERS = [
  { id: 'f1', name: 'Murugesan K.', farmerId: 'TN-AGR-2026-00412', age: 46, district: 'Coimbatore', village: 'Sulur', phone: '9842100112', lang: 'ta', crop: 'Paddy' },
  { id: 'f2', name: 'Lakshmi Devi', farmerId: 'TN-AGR-2026-00589', age: 39, district: 'Thanjavur', village: 'Orathanadu', phone: '9443200225', lang: 'ta', crop: 'Banana' },
  { id: 'f3', name: 'Ramesh Kumar', farmerId: 'TN-AGR-2026-00741', age: 52, district: 'Coimbatore', village: 'Pollachi', phone: '9894500338', lang: 'en', crop: 'Coconut' },
];

function buildCallScript(farmer: any, alertsList: any[], schemesList: any[]) {
  const lang = farmer.lang || 'ta';
  const firstAlert = alertsList[0] || { title: 'Weather advisory', body: 'Monitor local weather closely.', action: 'Protect your crop.' };
  const alertSummaryEn = alertsList.map(a => `${a.enTitle || a.title}: ${a.enBody || a.body} Recommended action: ${a.enAction || a.action}`).join(' ');
  const schemeNames = schemesList.map(s => s.name).join(', ');
  const schemeStepsEn = schemesList.map((s, idx) =>
    `Scheme ${idx + 1}: ${s.name}. Benefit: ${s.benefit}. How to apply: ${s.steps.slice(0, 3).join(' ')} Required documents: ${s.docs.join(', ')}. Helpline: ${s.helpline}.`
  ).join(' ');

  if (lang === 'ta') {
    const aTitle = firstAlert.taTitle || firstAlert.title;
    const aBody = firstAlert.taBody || firstAlert.body;
    const aAction = firstAlert.taAction || firstAlert.action;
    const distTa = locLabel(farmer.district, 'ta');
    const schemeTa = schemesList.map((s, idx) =>
      `திட்டம் ${idx + 1}: ${s.taName || s.name}. பயன்: ${s.taBenefit || s.benefit}. விண்ணப்பிக்கும் முறை: ${(s.taDocs || ['விவசாயி அடையாள அட்டை', 'ஆதார் அட்டை', 'வங்கி பாஸ்புக்']).join(', ')} ஆகிய ஆவணங்களுடன் ${s.portal} இணையதளத்தில் அல்லது அருகிலுள்ள விவசாயிகள் அலுவலக மையத்தில் விண்ணப்பிக்கவும். உதவி எண்: ${s.helpline}.`
    ).join(' ');
    return `வணக்கம் ${farmer.name}. நான் ClimateCrop AI விவசாயிகள் அலுவலக மையத்திலிருந்து பேசுகிறேன். உங்கள் விவசாயி அடையாள எண் ${farmer.farmerId}, கிராமம் ${farmer.village}, மாவட்டம் ${distTa}. முக்கிய காலநிலை எச்சரிக்கை: ${aTitle}. ${aBody} உடனடி நடவடிக்கை: ${aAction} ${schemesList.length ? `அரசு திட்டங்கள் அறிவிப்பு: ${schemeTa}` : ''} மேலும் உதவிக்கு உங்கள் விவசாயிகள் அலுவலக மையத்தைத் தொடர்பு கொள்ளுங்கள். நன்றி.`;
  }
  if (lang === 'hi') {
    const schemeHi = schemesList.map((s, idx) =>
      `योजना ${idx + 1}: ${s.name}. लाभ: ${s.benefit}. आवेदन कैसे करें: अपनी किसान आईडी (${farmer.farmerId}), आधार और बैंक पासबुक के साथ ${s.portal} पर या नजदीकी किसान कार्यालय केंद्र में आवेदन करें। हेल्पलाइन: ${s.helpline}.`
    ).join(' ');
    return `नमस्ते ${farmer.name}। मैं ClimateCrop AI किसान कार्यालय केंद्र से बोल रहा हूँ। आपकी किसान आईडी ${farmer.farmerId}, गाँव ${farmer.village}, जिला ${farmer.district}। महत्वपूर्ण मौसम अलर्ट: ${firstAlert.title}। ${firstAlert.body} सलाह: ${firstAlert.action} ${schemesList.length ? `सरकारी योजनाएँ: ${schemeHi}` : ''} धन्यवाद।`;
  }
  if (lang === 'te') {
    return `నమస్కారం ${farmer.name}. నేను ClimateCrop AI రైతు కార్యాలయ కేంద్రం నుండి మాట్లాడుతున్నాను. మీ రైతు ఐడీ ${farmer.farmerId}, గ్రామం ${farmer.village}. వాతావరణ హెచ్చరిక: ${firstAlert.title}. ${firstAlert.body} చర్య: ${firstAlert.action} ${schemesList.length ? `ప్రభుత్వ పథకాలు: ${schemeNames}. మీ రైతు ఐడీ, ఆధార్, బ్యాంక్ పాస్‌బుక్‌తో సమీప రైతు కార్యాలయం లేదా ${schemesList[0].portal} లో దరఖాస్తు చేసుకోండి. హెల్ప్‌లైన్: ${schemesList[0].helpline}.` : ''} ధన్యవాదాలు.`;
  }
  if (lang === 'kn') {
    return `ನಮಸ್ಕಾರ ${farmer.name}. ನಾನು ClimateCrop AI ರೈತ ಕಚೇರಿ ಕೇಂದ್ರದಿಂದ ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ. ನಿಮ್ಮ ರೈತ ಐಡಿ ${farmer.farmerId}, ಗ್ರಾಮ ${farmer.village}. ಹವಾಮಾನ ಎಚ್ಚರಿಕೆ: ${firstAlert.title}. ${firstAlert.body} ಕ್ರಮ: ${firstAlert.action} ${schemesList.length ? `ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು: ${schemeNames}. ನಿಮ್ಮ ರೈತ ಐಡಿ, ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್‌ನೊಂದಿಗೆ ${schemesList[0].portal} ಅಥವಾ ಸಮೀಪದ ರೈತ ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ. ಸಹಾಯವಾಣಿ: ${schemesList[0].helpline}.` : ''} ಧನ್ಯವಾದಗಳು.`;
  }
  if (lang === 'ml') {
    return `നമസ്കാരം ${farmer.name}. ഞാൻ ClimateCrop AI കർഷക ഓഫീസ് കേന്ദ്രത്തിൽ നിന്നാണ് സംസാരിക്കുന്നത്. നിങ്ങളുടെ കർഷക ഐഡി ${farmer.farmerId}, ഗ്രാമം ${farmer.village}. കാലാവസ്ഥ മുന്നറിയിപ്പ്: ${firstAlert.title}. ${firstAlert.body} നിർദ്ദേശം: ${firstAlert.action} ${schemesList.length ? `സർക്കാർ പദ്ധതികൾ: ${schemeNames}. കർഷക ഐഡി, ആധാർ, ബാങ്ക് പാസ്ബുക്ക് എന്നിവയുമായി ${schemesList[0].portal} അല്ലെങ്കിൽ അടുത്തുള്ള കർഷക ഓഫീസിൽ അപേക്ഷിക്കുക. ഹെൽപ്പ്‌ലൈൻ: ${schemesList[0].helpline}.` : ''} നന്ദി.`;
  }
  return `Hello ${farmer.name}. This is an official AI Agent call from the ClimateCrop Farmer Office Center for Farmer ID ${farmer.farmerId}, ${farmer.village}, ${farmer.district}. Climate alert update: ${alertSummaryEn} ${schemesList.length ? `Allocated government schemes for you: ${schemeStepsEn}` : ''} Please contact your local Farmer Office Center if you need assistance applying. Thank you.`;
}

function applyCallTemplate(template: string, farmer: any, alertsList: any[], schemesList: any[]) {
  const firstAlert = alertsList[0] || { title: 'Weather advisory', body: 'Monitor local weather closely.', action: 'Protect your crop.' };
  const schemeNames = schemesList.map(s => s.name).join(', ') || 'No government schemes selected';
  const map: Record<string, string> = {
    name: farmer.name || 'Farmer',
    farmerId: farmer.farmerId || '',
    village: farmer.village || '',
    district: farmer.district || '',
    phone: String(farmer.phone || ''),
    crop: farmer.crop || 'crop',
    alertTitle: firstAlert.title || '',
    alertBody: firstAlert.body || '',
    alertAction: firstAlert.action || '',
    schemes: schemeNames,
  };
  return String(template || '').replace(/\{(name|farmerId|village|district|phone|crop|alertTitle|alertBody|alertAction|schemes)\}/g, (_, k) => map[k] || '');
}

function FarmerIDCard({ farmer }: any) {
  const { t, profile } = useApp();
  const langLabel = (VOICE_LANGS[farmer.lang] || VOICE_LANGS.en).native;
  return (
    <div className="idcard-bg rounded-2xl text-white p-4 shadow-lg relative overflow-hidden border border-amber-300/30">
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber-400/15" />
      <div className="absolute -left-6 -bottom-10 h-28 w-28 rounded-full bg-fresh/15" />
      <div className="relative flex items-start justify-between gap-2 pb-2.5 border-b border-white/15">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-lg bg-amber-400/20 border border-amber-300/40 grid place-items-center text-amber-200"><Icon n="shield" size={17} /></span>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-amber-200">{profile.lang === 'ta' ? 'இந்திய அரசு · அக்ரிஸ்டாக்' : 'Govt. of India · AgriStack'}</div>
            <div className="font-display font-extrabold text-sm leading-tight">{t('FARMER ID CARD')}</div>
          </div>
        </div>
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold">{langLabel}</span>
      </div>
      <div className="relative mt-3 flex gap-3 items-center">
        <div className="h-14 w-12 shrink-0 rounded-xl bg-white/15 border border-white/25 grid place-items-center font-display font-extrabold text-xl text-amber-100">
          {(farmer.name || 'F').charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] uppercase tracking-wider text-green-200">{t('Farmer Name')}</div>
          <div className="font-display font-bold text-base truncate">{farmer.name || '—'}</div>
          <div className="font-mono text-xs text-amber-200 tracking-wide mt-0.5">{farmer.farmerId || 'TN-AGR-2026-XXXXX'}</div>
        </div>
      </div>
      <div className="relative mt-3 pt-2.5 border-t border-white/15 grid grid-cols-3 gap-2 text-[11px]">
        <div><span className="block text-[9px] uppercase text-green-200/80">{t('Age')}</span><b className="num">{farmer.age || '—'} {profile.lang === 'ta' ? 'வயது' : 'yrs'}</b></div>
        <div><span className="block text-[9px] uppercase text-green-200/80">{t('District')}</span><b className="truncate block">{locLabel(farmer.district, profile.lang) || '—'}</b></div>
        <div><span className="block text-[9px] uppercase text-green-200/80">{t('Village')}</span><b className="truncate block">{farmer.village || '—'}</b></div>
      </div>
      <div className="relative mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-green-100">
        <span className="flex items-center gap-1 num"><Icon n="phone" size={12} />+91 {farmer.phone || 'XXXXXXXXXX'}</span>
        <span>{t(farmer.crop || 'Paddy')}</span>
      </div>
    </div>
  );
}

function DemoCallModal({ call, onClose, speech, toast }: any) {
  const { t, profile } = useApp();
  const [callLang, setCallLang] = useState(call.lang || 'ta');
  const ta = callLang === 'ta' || profile.lang === 'ta';
  const [phase, setPhase] = useState<'dialing' | 'ringing' | 'connected' | 'ended'>('dialing');
  const [secs, setSecs] = useState(0);
  const [muted, setMuted] = useState(false);
  const timersRef = useRef<any[]>([]);
  const tickRef = useRef<any>(null);

  const activeScript = useMemo(() => {
    if (call.farmerObj && call.alertsList && call.schemesList && !call.lockCustomScript) {
      return buildCallScript({ ...call.farmerObj, lang: callLang }, call.alertsList, call.schemesList);
    }
    return call.script;
  }, [call, callLang]);

  const clearAll = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; }
  };

  const startCall = useCallback((overrideLang?: string, overrideScript?: string) => {
    const useLang = overrideLang || callLang;
    const useScript = overrideScript || activeScript;
    clearAll();
    speech.stop();
    setPhase('dialing');
    setSecs(0);
    timersRef.current.push(setTimeout(() => setPhase('ringing'), 800));
    timersRef.current.push(setTimeout(() => {
      setPhase('connected');
      tickRef.current = setInterval(() => setSecs(s => s + 1), 1000);
      if (!muted) {
        speech.speak(useScript, useLang, {
          id: 'demo-call-modal',
          onWarn: (msg: string) => toast(msg),
          onEnd: () => {
            setPhase('ended');
            if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; }
          },
        });
      }
    }, 1800));
  }, [callLang, activeScript, speech, muted, toast]);

  useEffect(() => {
    setCallLang(call.lang || 'ta');
    startCall(call.lang || 'ta', call.script);
    return () => { clearAll(); speech.stop(); };
  }, [call.key]);

  const switchCallLang = (newLang: string) => {
    setCallLang(newLang);
    setMuted(false);
    const nextScript = (call.farmerObj && call.alertsList && call.schemesList)
      ? buildCallScript({ ...call.farmerObj, lang: newLang }, call.alertsList, call.schemesList)
      : call.script;
    startCall(newLang, nextScript);
  };

  const toggleMute = () => {
    if (!muted) { setMuted(true); speech.stop(); }
    else {
      setMuted(false);
      if (phase === 'connected') {
        speech.speak(activeScript, callLang, {
          id: 'demo-call-modal',
          onWarn: (msg: string) => toast(msg),
          onEnd: () => {
            setPhase('ended');
            if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; }
          },
        });
      }
    }
  };

  const hangUp = () => {
    clearAll();
    speech.stop();
    setPhase('ended');
  };

  const fmtTime = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  const langInfo = VOICE_LANGS[callLang] || VOICE_LANGS.ta;
  const bestVoice = speech.getBestVoice(callLang);
  const phaseLabel =
    phase === 'dialing' ? (ta ? 'எண் இணைக்கிறது…' : 'Dialing…')
    : phase === 'ringing' ? (ta ? 'அழைப்பு ஒலிக்கிறது…' : 'Ringing…')
    : phase === 'connected' ? (ta ? `இணைந்தது · ${fmtTime(secs)}` : `Connected · ${fmtTime(secs)}`)
    : (ta ? `${t('Call Completed')} · ${fmtTime(secs)}` : `Call Completed · ${fmtTime(secs)}`);

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={t('Demo Call')}>
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => { clearAll(); speech.stop(); onClose(); }} />
      <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl bg-white page-in">
        <div className="leafbg text-white p-6 text-center relative">
          <button onClick={() => { clearAll(); speech.stop(); onClose(); }} aria-label={t('Close')} className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/15 hover:bg-white/25 grid place-items-center">
            <Icon n="x" size={16} />
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/25 border border-amber-300/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-100">
            <Icon n="phoneCall" size={12} /> {t('DEMO CALL')} · {langInfo.native}
          </span>
          <div className="relative mx-auto mt-4 h-20 w-20 grid place-items-center">
            {(phase === 'dialing' || phase === 'ringing') && (
              <>
                <span className="absolute inset-0 rounded-full bg-fresh/40 ring-pulse" />
                <span className="absolute inset-0 rounded-full bg-fresh/25 ring-pulse" style={{ animationDelay: '.6s' }} />
              </>
            )}
            <div className="relative h-16 w-16 rounded-full bg-white/15 border-2 border-white/40 grid place-items-center font-display font-extrabold text-2xl text-white">
              {(call.farmerName || 'F').charAt(0).toUpperCase()}
            </div>
          </div>
          <h3 className="font-display font-extrabold text-xl mt-2">{call.farmerName}</h3>
          <p className="text-xs text-green-100 font-mono mt-0.5">+91 {call.phone} · {call.farmerId}</p>
          <p className="text-sm font-bold text-amber-200 mt-1.5 flex items-center justify-center gap-2">
            {phase === 'connected' && !muted && <AudioWave active color="#FDE68A" />}
            {phaseLabel}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            {[['ta', 'தமிழ்'], ['en', 'English'], ['hi', 'हिन्दी'], ['te', 'తెలుగు'], ['kn', 'ಕನ್ನಡ'], ['ml', 'മലയാളം']].map(([k, lbl]) => (
              <button key={k} onClick={() => switchCallLang(k)} className={'px-2.5 py-1 rounded-full text-[11px] font-bold transition ' + (callLang === k ? 'bg-amber-300 text-ink' : 'bg-white/15 text-white hover:bg-white/25')}>
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className={'rounded-xl px-3 py-2 text-[11px] font-semibold flex items-center gap-2 ' + (bestVoice ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-amber-50 text-amber-900 border border-amber-200')}>
            <span className={'h-2 w-2 rounded-full shrink-0 ' + (bestVoice ? 'bg-emerald-500' : 'bg-amber-500')} />
            {bestVoice
              ? `${langInfo.label} குரல் தயார் / voice ready: ${bestVoice.name}`
              : `No ${langInfo.label} voice pack installed on this PC/browser. Open in Microsoft Edge or install ${langInfo.label} Speech in Windows Settings → Time & Language → Speech.`}
          </div>
          <div className="rounded-2xl bg-stone-50 border border-stone-200 p-3.5 max-h-44 overflow-y-auto">
            <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">{t('Live Call Caption')} ({langInfo.native})</p>
            <p className="text-xs text-ink leading-relaxed whitespace-pre-wrap">{activeScript}</p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-1">
            <button onClick={toggleMute} className={'inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold border transition ' + (muted ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-white border-stone-300 text-ink hover:bg-stone-50')}>
              <Icon n={muted ? 'volumeX' : 'volume'} size={15} />{muted ? t('Unmute') : t('Mute')}
            </button>
            <button onClick={() => { setMuted(false); startCall(callLang, activeScript); }} className="inline-flex items-center gap-1.5 rounded-xl bg-green-50 border border-green-200 px-4 py-2.5 text-xs font-bold text-forest hover:bg-green-100">
              <Icon n="reset" size={14} />{t('Replay Call')}
            </button>
            {phase !== 'ended' ? (
              <button onClick={hangUp} className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-700 shadow-lg">
                <Icon n="phone" size={14} />{t('End Call')}
              </button>
            ) : (
              <button onClick={() => { clearAll(); speech.stop(); onClose(); }} className="inline-flex items-center gap-1.5 rounded-xl bg-forest px-5 py-2.5 text-xs font-bold text-white hover:bg-green-800">
                {t('Close')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InboundCallModal({ incoming, onClose, onSaveLog }: any) {
  const { t, profile, speech, toast, alerts, schemes, risk, w } = useApp();
  const [callLang, setCallLang] = useState(incoming.lang || 'ta');
  const ta = callLang === 'ta';
  const [state, setState] = useState<'ringing' | 'active' | 'ended'>('ringing');
  const [secs, setSecs] = useState(0);
  const [muted, setMuted] = useState(false);
  const [listening, setListening] = useState(false);
  const [inputTxt, setInputTxt] = useState('');
  const [transcript, setTranscript] = useState<any[]>([]);
  const [callbackReq, setCallbackReq] = useState(false);
  const [topics, setTopics] = useState<string[]>([]);
  const tickRef = useRef<any>(null);
  const savedRef = useRef(false);
  const recRef = useRef<any>(null);

  const stopAll = () => {
    if (tickRef.current) { clearInterval(tickRef.current); tickRef.current = null; }
    try { recRef.current && recRef.current.abort(); } catch (e) {}
    speech.stop();
  };

  useEffect(() => () => stopAll(), []);

  const getGreeting = (lang: string) => {
    const nm = incoming.farmerName || (lang === 'ta' ? 'விவசாயி' : 'Farmer');
    if (lang === 'ta') return `வணக்கம் ${nm}. ClimateCrop AI விவசாயிகள் உதவி மையத்திற்கு வரவேற்கிறோம். மழை மற்றும் வானிலை எச்சரிக்கைக்கு 1 அழுத்தவும். பயிர் பாதுகாப்புக்கு 2 அழுத்தவும். அரசு திட்டங்கள் மற்றும் விண்ணப்பிக்கும் முறைக்கு 3 அழுத்தவும். விவசாய அதிகாரியின் திரும்ப அழைப்பிற்கு 4 அழுத்தவும். அல்லது உங்கள் கேள்வியைப் பேசுங்கள்.`;
    if (lang === 'hi') return `नमस्ते ${nm}। ClimateCrop AI किसान हेल्पलाइन में आपका स्वागत है। बारिश अलर्ट के लिए 1, फसल जोखिम के लिए 2, सरकारी योजनाओं के लिए 3, और अधिकारी कॉलबैक के लिए 4 दबाएँ।`;
    return `Hello ${nm}. Welcome to the ClimateCrop AI Farmer Helpline. Press 1 for rain and weather alerts, 2 for crop risk protection, 3 for government schemes and how to apply, or 4 to request an officer callback. You can also speak or type your question.`;
  };

  const getIvrReply = (digit: string, lang: string) => {
    const al = alerts[0];
    const sch = schemes.slice(0, 2);
    if (digit === '1') {
      setTopics(p => [...new Set([...p, 'Weather & Rain Alert'])]);
      if (lang === 'ta') return `வானிலை எச்சரிக்கை (${locLabel(incoming.district || 'Coimbatore', 'ta')}): ${al ? `${al.taTitle || al.title}. ${al.taBody || al.body} உடனடி நடவடிக்கை: ${al.taAction || al.action}` : `நாளை மழை வாய்ப்பு ${w[1].prob}%, சுமார் ${w[1].rain} மி.மீ.`}`;
      return `Weather alert for ${incoming.district || 'your district'}: ${al ? `${al.enTitle || al.title}. ${al.enBody || al.body} Action: ${al.enAction || al.action}` : `${w[1].prob}% rain chance tomorrow, around ${w[1].rain} mm.`}`;
    }
    if (digit === '2') {
      setTopics(p => [...new Set([...p, 'Crop Risk & Protection'])]);
      const crop = incoming.crop || profile.crop;
      if (lang === 'ta') return `உங்கள் ${t(crop)} பயிருக்கு அதிக ஆபத்து: ${TA[RISK_EN[risk.top.key]] || risk.top.key} (${risk.top.value}%). நடவடிக்கை: ${ACT_TA[risk.top.key]} ${CROP_TIP_TA[crop] || ''}`;
      return `Top risk for your ${crop}: ${RISK_EN[risk.top.key]} (${risk.top.value}%). Action: ${ACT[risk.top.key]} ${CROP_TIP[crop] || ''}`;
    }
    if (digit === '3') {
      setTopics(p => [...new Set([...p, 'Government Schemes & How to Apply'])]);
      if (lang === 'ta') {
        const list = sch.map((s: any, i: number) => `திட்டம் ${i + 1}: ${s.taName || s.name}. பயன்: ${s.taBenefit || s.benefit}. இணையதளம்: ${s.portal}. உதவி எண்: ${s.helpline}.`).join(' ');
        return `உங்களுக்குப் பொருந்தும் அரசு திட்டங்கள்: ${list} விவசாயி அடையாள அட்டை, ஆதார் மற்றும் வங்கி பாஸ்புக் உடன் அருகிலுள்ள விவசாயிகள் அலுவலக மையத்தில் விண்ணப்பிக்கலாம்.`;
      }
      const list = sch.map((s: any, i: number) => `Scheme ${i + 1}: ${s.name}. Benefit: ${s.benefit}. Apply at ${s.portal} or helpline ${s.helpline}.`).join(' ');
      return `Available government schemes: ${list} Carry your Farmer ID, Aadhaar, and bank passbook to your Farmer Office Center.`;
    }
    if (digit === '4') {
      setCallbackReq(true);
      setTopics(p => [...new Set([...p, 'Officer Callback Request'])]);
      if (lang === 'ta') return `உங்கள் திரும்ப அழைப்பு கோரிக்கை பதிவு செய்யப்பட்டது. எங்கள் விவசாய அதிகாரி விரைவில் +91 ${incoming.phone} எண்ணிற்குத் தொடர்பு கொள்வார். நன்றி.`;
      return `Your callback request has been saved. A Farmer Officer will call you back soon on +91 ${incoming.phone}. Thank you.`;
    }
    return getGreeting(lang);
  };

  const speakAi = (text: string, lang: string) => {
    setTranscript(tr => [...tr, { r: 'a', x: text }]);
    if (!muted) {
      speech.speak(text, lang, { id: 'inbound-call-ai', onWarn: (m: string) => toast(m) });
    }
  };

  const answerCall = () => {
    setState('active');
    tickRef.current = setInterval(() => setSecs(s => s + 1), 1000);
    speakAi(getGreeting(callLang), callLang);
  };

  const pressKey = (k: string) => {
    if (state !== 'active') return;
    setTranscript(tr => [...tr, { r: 'u', x: ta ? `விசை ${k} அழுத்தப்பட்டது` : `Pressed ${k}` }]);
    speakAi(getIvrReply(k, callLang), callLang);
  };

  const askInbound = (q: string) => {
    const clean = (q || '').trim();
    if (!clean || state !== 'active') return;
    setTranscript(tr => [...tr, { r: 'u', x: clean }]);
    setInputTxt('');
    const eff = detectTextLang(clean, callLang);
    if (/callback|officer|call me|அதிகாரி|திரும்ப அழை/i.test(clean)) {
      speakAi(getIvrReply('4', eff), eff);
      return;
    }
    if (/scheme|pm-kisan|pmfby|insur|subsid|திட்டம்|மானிய|காப்பீ/i.test(clean)) {
      speakAi(getIvrReply('3', eff), eff);
      return;
    }
    setTopics(p => [...new Set([...p, 'Custom Voice Question'])]);
    speakAi(voiceReply(clean, eff, { profile, w, risk, publishedBroadcast: null }), eff);
  };

  const toggleMic = () => {
    if (listening) { try { recRef.current && recRef.current.stop(); } catch (e) {} setListening(false); return; }
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { toast(ta ? 'இந்த உலாவியில் மைக் ஆதரவு இல்லை — கீழே தட்டச்சு செய்யவும்.' : 'Mic not supported here — type or use keypad.'); return; }
    try {
      const r = new SR();
      r.lang = (VOICE_LANGS[callLang] || VOICE_LANGS.ta).bcp47;
      r.interimResults = false;
      let got = '';
      r.onresult = (ev: any) => { got = Array.from(ev.results).map((q: any) => q[0].transcript).join(' ').trim(); };
      r.onend = () => { setListening(false); if (got) askInbound(got); };
      r.onerror = () => { setListening(false); toast(ta ? 'பேச்சு கிடைக்கவில்லை. விசைப்பலகையைப் பயன்படுத்தவும்.' : 'Could not hear speech. Use the keypad or type.'); };
      recRef.current = r;
      setListening(true);
      r.start();
    } catch (e) { setListening(false); }
  };

  const saveAndClose = (declined = false) => {
    stopAll();
    if (!savedRef.current) {
      savedRef.current = true;
      onSaveLog({
        id: 'INB-' + Date.now().toString().slice(-6),
        time: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        farmerName: incoming.farmerName || 'Unregistered Caller',
        farmerId: incoming.farmerId || 'UNREGISTERED',
        phone: incoming.phone,
        village: incoming.village || '',
        district: incoming.district || '',
        lang: callLang,
        durationSec: secs,
        status: declined ? 'Missed / Declined' : callbackReq ? 'Callback Requested' : 'Answered by AI',
        topic: topics.join(', ') || (declined ? 'Declined' : 'Helpline Menu'),
        callbackRequested: callbackReq,
        resolved: false,
        mode: 'demo-inbound',
        transcript,
      });
    }
    onClose();
  };

  const fmtTime = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
  const langInfo = VOICE_LANGS[callLang] || VOICE_LANGS.ta;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={t('Incoming Farmer Call')}>
      <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => saveAndClose(state === 'ringing')} />
      <div className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl bg-white page-in max-h-[92vh] flex flex-col">
        <div className="leafbg text-white p-5 text-center relative shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/25 border border-sky-300/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-100">
            <Icon n="phoneCall" size={12} /> {state === 'ringing' ? t('Incoming Farmer Call') : `${t('DEMO CALL')} · ${langInfo.native}`}
          </span>
          <h3 className="font-display font-extrabold text-xl mt-2">{incoming.farmerName || 'Farmer Caller'}</h3>
          <p className="text-xs text-green-100 font-mono mt-0.5">+91 {incoming.phone} · {incoming.farmerId || 'UNREGISTERED'}</p>
          <p className="text-sm font-bold text-amber-200 mt-1 flex items-center justify-center gap-2">
            {state === 'active' && speech.speaking && !muted && <AudioWave active color="#FDE68A" />}
            {state === 'ringing' ? (ta ? 'விவசாயி அழைக்கிறார்…' : 'Incoming call ringing…') : `${ta ? 'இணைந்தது' : 'Connected'} · ${fmtTime(secs)}`}
          </p>
          {state === 'active' && (
            <div className="mt-2.5 flex flex-wrap justify-center gap-1">
              {[['ta', 'தமிழ்'], ['en', 'English'], ['hi', 'हिन्दी'], ['te', 'తెలుగు'], ['kn', 'ಕನ್ನಡ'], ['ml', 'മലയാളം']].map(([k, lbl]) => (
                <button key={k} onClick={() => { setCallLang(k); speakAi(getGreeting(k), k); }} className={'px-2 py-0.5 rounded-full text-[10px] font-bold ' + (callLang === k ? 'bg-amber-300 text-ink' : 'bg-white/15 text-white hover:bg-white/25')}>{lbl}</button>
              ))}
            </div>
          )}
        </div>

        {state === 'ringing' ? (
          <div className="p-8 text-center space-y-5">
            <div className="relative mx-auto h-24 w-24 grid place-items-center">
              <span className="absolute inset-0 rounded-full bg-fresh/40 ring-pulse" />
              <span className="absolute inset-0 rounded-full bg-fresh/25 ring-pulse" style={{ animationDelay: '.6s' }} />
              <span className="relative h-20 w-20 rounded-full bg-forest text-white grid place-items-center shadow-xl"><Icon n="phoneCall" size={32} /></span>
            </div>
            <p className="text-xs text-stone-600">{incoming.village ? `${incoming.village}, ${locLabel(incoming.district, profile.lang)} · ${t(incoming.crop || 'Paddy')}` : (ta ? 'பதிவு செய்யப்படாத விவசாயி எண்' : 'Unregistered caller number')}</p>
            <div className="flex items-center justify-center gap-4">
              <button onClick={() => saveAndClose(true)} className="inline-flex items-center gap-2 rounded-2xl bg-red-600 px-6 py-3 text-sm font-bold text-white hover:bg-red-700 shadow-lg"><Icon n="x" size={18} />{t('Decline')}</button>
              <button onClick={answerCall} className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-7 py-3 text-sm font-bold text-white hover:bg-emerald-700 shadow-lg"><Icon n="phone" size={18} />{t('Answer')}</button>
            </div>
          </div>
        ) : (
          <div className="p-4 flex-1 overflow-y-auto space-y-3">
            {/* IVR Keypad */}
            <div className="grid grid-cols-5 gap-1.5">
              {[
                ['1', ta ? 'மழை' : 'Rain'],
                ['2', ta ? 'ஆபத்து' : 'Risk'],
                ['3', ta ? 'திட்டம்' : 'Schemes'],
                ['4', ta ? 'அதிகாரி' : 'Officer'],
                ['0', ta ? 'மீண்டும்' : 'Repeat'],
              ].map(([k, lbl]) => (
                <button key={k} onClick={() => pressKey(k)} className="rounded-xl border border-stone-200 bg-green-50/70 hover:bg-green-100 py-2 text-center transition">
                  <span className="block font-display font-extrabold text-sm text-forest">{k}</span>
                  <span className="block text-[10px] font-semibold text-stone-700">{lbl}</span>
                </button>
              ))}
            </div>

            {/* Live two-way transcript */}
            <div className="rounded-2xl bg-stone-50 border border-stone-200 p-3 max-h-48 overflow-y-auto space-y-2">
              {transcript.map((m, idx) => (
                <div key={idx} className={'flex ' + (m.r === 'u' ? 'justify-end' : 'justify-start')}>
                  <div className={'max-w-[88%] rounded-2xl px-3 py-1.5 text-xs leading-relaxed ' + (m.r === 'u' ? 'bg-forest text-white rounded-br-md' : 'bg-white border border-stone-200 text-ink rounded-bl-md')}>{m.x}</div>
                </div>
              ))}
            </div>

            {/* Farmer mic / text input */}
            <form onSubmit={e => { e.preventDefault(); askInbound(inputTxt); }} className="flex gap-2">
              <button type="button" onClick={toggleMic} className={'h-10 w-10 shrink-0 rounded-xl grid place-items-center text-white ' + (listening ? 'bg-red-600' : 'bg-emerald-600 hover:bg-emerald-700')} aria-label="Speak">
                <Icon n={listening ? 'stop' : 'mic'} size={17} />
              </button>
              <input value={inputTxt} onChange={e => setInputTxt(e.target.value)} placeholder={ta ? 'விவசாயி கேள்வி (எ.கா. மழை, திட்டம், அதிகாரி)…' : 'Farmer question (rain, scheme, callback)…'} className={selCls + ' py-2 text-xs'} />
              <button className="h-10 px-3 rounded-xl bg-forest text-white grid place-items-center" aria-label="Send"><Icon n="send" size={16} /></button>
            </form>

            <div className="flex items-center justify-center gap-3 pt-1">
              <button onClick={() => { if (!muted) { setMuted(true); speech.stop(); } else setMuted(false); }} className={'inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold border ' + (muted ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-white border-stone-300 text-ink')}>
                <Icon n={muted ? 'volumeX' : 'volume'} size={14} />{muted ? t('Unmute') : t('Mute')}
              </button>
              <button onClick={() => saveAndClose(false)} className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-5 py-2 text-xs font-bold text-white hover:bg-red-700">
                <Icon n="phone" size={14} />{t('End Call')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function OfficeCenterPage() {
  const {
    t, toast, w, alerts, profile, speech,
    farmers, addFarmer, updateFarmer, removeFarmer,
    schemes, addScheme,
    publishedBroadcast, publishBroadcast, unpublishBroadcast,
    callLogs, callQueueRunning, replayCallLog, clearCallLogs,
    callConfig, refreshCallConfig,
    inboundLogs, addInboundLog, resolveInboundLog, clearInboundLogs, refreshInboundLogs,
  } = useApp();

  const [tab, setTab] = useState<'publish' | 'register' | 'logs' | 'receive'>('publish');
  const [selectedAlertIds, setSelectedAlertIds] = useState<string[]>(() => alerts.slice(0, 2).map((a: any) => a.id));
  const [selectedSchemeIds, setSelectedSchemeIds] = useState<string[]>(() => ['pm-kisan', 'pmfby']);
  const [targetDistrict, setTargetDistrict] = useState('ALL');
  const [customAlertTitle, setCustomAlertTitle] = useState('');
  const [customAlertBody, setCustomAlertBody] = useState('');
  const [customAlertAction, setCustomAlertAction] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [activeTranscript, setActiveTranscript] = useState<any>(null);
  const [viewCardFarmer, setViewCardFarmer] = useState<any>(null);
  const [showAddScheme, setShowAddScheme] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [allowSimFallback, setAllowSimFallback] = useState(false);

  // Editable Exotel Call Content state
  const [useCustomScript, setUseCustomScript] = useState(false);
  const [customScript, setCustomScript] = useState('');
  const [callLangOverride, setCallLangOverride] = useState('ta');
  const [repeatCount, setRepeatCount] = useState(2);

  // In-app Exotel configuration & single-number test call state
  const [exForm, setExForm] = useState({
    sid: '', apiKey: '', apiToken: '', callerId: '',
    subdomain: 'api.in.exotel.com', appUrl: '', publicBaseUrl: '',
  });
  const [exSaving, setExSaving] = useState(false);
  const [exMsg, setExMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [showExSetup, setShowExSetup] = useState(false);
  const [testPhone, setTestPhone] = useState('');
  const [testCalling, setTestCalling] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [demoCallData, setDemoCallData] = useState<any>(null);
  const [incomingCallData, setIncomingCallData] = useState<any>(null);
  const [simCallerPhone, setSimCallerPhone] = useState('');
  const [inbFilter, setInbFilter] = useState<'all' | 'callback'>('all');

  const blankFarmer = { name: '', farmerId: '', age: '', district: profile.location.split(',')[0] || 'Coimbatore', village: '', phone: '', lang: profile.lang === 'ta' ? 'ta' : 'en', crop: profile.crop || 'Paddy' };
  const [fForm, setFForm] = useState<any>(blankFarmer);
  const [fErr, setFErr] = useState('');

  const blankScheme = { name: '', short: '', category: 'Subsidy', benefit: '', docs: 'Farmer ID Card, Aadhaar Card, Bank Passbook', steps: 'Visit Farmer Office Center with Farmer ID and Aadhaar.\nSubmit application form.\nReceive verification SMS and benefit transfer.', helpline: '1800-180-1551', portal: 'myscheme.gov.in' };
  const [sForm, setSForm] = useState<any>(blankScheme);

  const targetFarmers = useMemo(() => farmers.filter((f: any) => targetDistrict === 'ALL' || f.district.toLowerCase() === targetDistrict.toLowerCase()), [farmers, targetDistrict]);
  const selectedAlerts = useMemo(() => {
    const base = alerts.filter((a: any) => selectedAlertIds.includes(a.id));
    if (customAlertTitle.trim()) {
      base.unshift({
        id: 'custom-' + Date.now(), icon: 'rain', sev: 2, title: customAlertTitle.trim(),
        when: 'Officer Advisory', crop: profile.crop, location: targetDistrict === 'ALL' ? 'All Districts' : targetDistrict,
        body: customAlertBody.trim() || 'Official climate advisory issued by Farmer Office Center.',
        action: customAlertAction.trim() || 'Follow instructions from your village agriculture officer.',
      });
    }
    return base;
  }, [alerts, selectedAlertIds, customAlertTitle, customAlertBody, customAlertAction, profile.crop, targetDistrict]);
  const selectedSchemes = useMemo(() => schemes.filter((s: any) => selectedSchemeIds.includes(s.id)), [schemes, selectedSchemeIds]);

  const sampleTargetFarmer = useMemo(() => targetFarmers[0] || {
    name: 'Murugesan K.', farmerId: 'TN-AGR-2026-00412', district: 'Coimbatore', village: 'Sulur',
    lang: profile.lang === 'ta' ? 'ta' : 'en', phone: '9842100112', crop: profile.crop || 'Paddy',
  }, [targetFarmers, profile.lang, profile.crop]);

  const autoTemplateForSample = useMemo(() => {
    const lang = callLangOverride === 'auto' ? (sampleTargetFarmer.lang || 'ta') : callLangOverride;
    return buildCallScript(
      { name: '{name}', farmerId: '{farmerId}', village: '{village}', district: '{district}', phone: '{phone}', crop: '{crop}', lang },
      selectedAlerts.length ? selectedAlerts : [alerts[0]].filter(Boolean),
      selectedSchemes
    );
  }, [sampleTargetFarmer.lang, callLangOverride, selectedAlerts, selectedSchemes, alerts]);

  const activeScriptTemplate = useCustomScript ? customScript : autoTemplateForSample;
  const renderedSampleScript = useMemo(() => applyCallTemplate(
    activeScriptTemplate,
    sampleTargetFarmer,
    selectedAlerts.length ? selectedAlerts : [alerts[0]].filter(Boolean),
    selectedSchemes
  ), [activeScriptTemplate, sampleTargetFarmer, selectedAlerts, selectedSchemes, alerts]);

  const effectivePreviewLang = callLangOverride === 'auto' ? (sampleTargetFarmer.lang || 'ta') : callLangOverride;

  const insertPlaceholder = (token: string) => {
    if (!useCustomScript) {
      setCustomScript(autoTemplateForSample + ' ' + token);
      setUseCustomScript(true);
    } else {
      setCustomScript(prev => prev + (prev.endsWith(' ') || !prev ? '' : ' ') + token);
    }
  };

  const handleSaveExotel = async (e: any) => {
    e.preventDefault();
    setExSaving(true); setExMsg(null);
    try {
      const r = await fetch('/api/exotel-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(exForm),
      });
      const d = await r.json();
      if (r.ok && d.ok) {
        setExMsg({ ok: true, text: d.message || 'Exotel connected!' });
        setExForm(f => ({ ...f, apiToken: '' }));
        toast('Exotel connected! Ready to dial real Indian mobile numbers.');
        await refreshCallConfig();
      } else {
        setExMsg({ ok: false, text: d.error || 'Could not verify Exotel credentials.' });
      }
    } catch (err: any) {
      setExMsg({ ok: false, text: 'Could not reach server.js. Make sure node server.js is running.' });
    }
    setExSaving(false);
  };

  const handleTestCall = async () => {
    const targetNum = (testPhone || sampleTargetFarmer.phone || '').trim();
    if (!targetNum) { setTestResult({ ok: false, text: 'Enter a 10-digit mobile number or +91 number to test.' }); return; }
    setTestCalling(true); setTestResult(null);
    try {
      const r = await fetch('/api/test-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: targetNum,
          lang: effectivePreviewLang,
          repeatCount,
          script: renderedSampleScript,
        }),
      });
      const d = await r.json();
      if (r.ok && d.ok) {
        setTestResult({ ok: true, text: `Test call ringing ${d.e164}! Call SID: ${d.callSid} (Status: ${d.status})` });
        toast(`Test call placed to ${d.e164}!`);
      } else {
        setTestResult({ ok: false, text: d.error || 'Test call failed.' });
      }
    } catch (err: any) {
      setTestResult({ ok: false, text: 'Could not reach server.js. Restart node server.js and retry.' });
    }
    setTestCalling(false);
  };

  const toggleId = (arr: string[], id: string, setter: any) => {
    setter(arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id]);
  };

  const handleSaveFarmer = (e: any) => {
    e.preventDefault();
    const cleanPhone = String(fForm.phone || '').replace(/\D/g, '').slice(-10);
    const ageNum = Number(fForm.age);
    if (!fForm.name.trim() || !fForm.farmerId.trim() || !fForm.district.trim() || !fForm.village.trim()) {
      setFErr('Please fill Farmer Name, Farmer ID, District, and Village.'); return;
    }
    if (!ageNum || ageNum < 18 || ageNum > 100) {
      setFErr('Enter a valid age between 18 and 100.'); return;
    }
    if (cleanPhone.length !== 10) {
      setFErr('Enter a valid 10-digit Indian mobile number.'); return;
    }
    const dup = farmers.find((x: any) => x.farmerId.toLowerCase() === fForm.farmerId.trim().toLowerCase() && x.id !== editingId);
    if (dup) { setFErr('This Farmer ID is already registered.'); return; }
    setFErr('');
    const record = { ...fForm, name: fForm.name.trim(), farmerId: fForm.farmerId.trim().toUpperCase(), age: ageNum, district: fForm.district.trim(), village: fForm.village.trim(), phone: cleanPhone };
    if (editingId) {
      updateFarmer({ ...record, id: editingId });
      setEditingId(null);
      toast('Farmer ID record updated');
    } else {
      addFarmer({ ...record, id: 'f-' + Date.now() });
      toast(`Farmer ${record.name} registered with ID ${record.farmerId}`);
    }
    setFForm(blankFarmer);
  };

  const handleAddScheme = (e: any) => {
    e.preventDefault();
    if (!sForm.name.trim() || !sForm.benefit.trim()) { toast('Enter scheme name and benefit'); return; }
    const newId = 'sch-' + Date.now();
    addScheme({
      id: newId,
      short: sForm.short.trim() || sForm.name.trim().slice(0, 16),
      name: sForm.name.trim(),
      taName: sForm.name.trim(),
      category: sForm.category.trim() || 'Government Scheme',
      benefit: sForm.benefit.trim(),
      eligibility: 'Registered farmers with valid Farmer ID Card',
      docs: sForm.docs.split(',').map((x: string) => x.trim()).filter(Boolean),
      steps: sForm.steps.split('\n').map((x: string) => x.trim()).filter(Boolean),
      helpline: sForm.helpline.trim() || '1800-180-1551',
      portal: sForm.portal.trim() || 'myscheme.gov.in',
      alertTags: ['all'],
    });
    setSelectedSchemeIds(ids => [...ids, newId]);
    setSForm(blankScheme);
    setShowAddScheme(false);
    toast('New government scheme added and selected');
  };

  const openDemoCallFor = (farmer: any, customMsg?: string, langOverride?: string) => {
    const lang = langOverride || (callLangOverride === 'auto' ? (farmer.lang || 'ta') : callLangOverride) || 'ta';
    const alertsUse = selectedAlerts.length ? selectedAlerts : [alerts[0]].filter(Boolean);
    const scriptText = customMsg
      || (useCustomScript && customScript.trim()
        ? applyCallTemplate(customScript, farmer, alertsUse, selectedSchemes)
        : buildCallScript({ ...farmer, lang }, alertsUse, selectedSchemes));
    setDemoCallData({
      key: Date.now(),
      farmerName: farmer.name || 'Farmer',
      farmerId: farmer.farmerId || 'DEMO-ID',
      phone: String(farmer.phone || '9842100112').replace(/\D/g, '').slice(-10),
      lang,
      script: scriptText,
      farmerObj: farmer,
      alertsList: alertsUse,
      schemesList: selectedSchemes,
      lockCustomScript: Boolean(customMsg && useCustomScript),
    });
  };

  const handleConfirmPublish = (forceDemo = false) => {
    setConfirmOpen(false);
    if (!selectedAlerts.length && !selectedSchemes.length) {
      toast('Select at least one climate alert or scheme to publish'); return;
    }
    if (!targetFarmers.length) {
      toast('No registered farmers match the selected district'); return;
    }
    publishBroadcast({
      alerts: selectedAlerts,
      schemes: selectedSchemes,
      targetFarmers,
      targetDistrict,
      allowSimFallback: forceDemo || allowSimFallback,
      customScript: useCustomScript ? customScript : '',
      useCustomScript,
      callLangOverride: callLangOverride === 'auto' ? '' : callLangOverride,
      repeatCount,
    });
    if (forceDemo && sampleTargetFarmer) {
      openDemoCallFor(sampleTargetFarmer, renderedSampleScript, effectivePreviewLang);
    }
    setTab('logs');
  };

  const previewSample = () => {
    setActiveTranscript({
      title: `${useCustomScript ? 'Edited Call Script' : 'Auto Call Script'} Preview — ${sampleTargetFarmer.name}`,
      farmer: { ...sampleTargetFarmer, lang: effectivePreviewLang },
      script: renderedSampleScript,
      isPreview: true,
    });
  };

  const filteredFarmers = farmers.filter((f: any) => {
    const q = searchQ.toLowerCase();
    return !q || f.name.toLowerCase().includes(q) || f.farmerId.toLowerCase().includes(q) || f.district.toLowerCase().includes(q) || f.village.toLowerCase().includes(q) || f.phone.includes(q);
  });

  const districts = [...new Set([...TN_DISTRICTS, ...farmers.map((f: any) => f.district)])];
  const runningCalls = callLogs.filter((c: any) => c.status === 'Queued' || c.status === 'Ringing' || c.status === 'Connected' || c.status === 'Explaining Alert' || c.status === 'Explaining Schemes').length;

  return (
    <div className="space-y-5">
      <Header title={t('Farmer Office Center')} sub={profile.lang === 'ta' ? 'நிர்வாக அதிகாரி மையம் · விவசாயி அடையாள அட்டை, அரசு திட்டங்கள் & Exotel AI அழைப்புகள்' : 'Admin Officer Portal · Farmer ID Registration, Government Schemes & Publish-Gated AI Calls'} tag />

      {/* Admin Officer Banner */}
      <div className="leafbg rounded-3xl text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/25 border border-amber-300/40 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-100">
              <Icon n="shield" size={13} /> {t('Admin Officer Mode')}
            </span>
            <span className={'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ' + (publishedBroadcast ? 'bg-emerald-400/25 text-emerald-100' : 'bg-white/15 text-green-100')}>
              <Icon n={publishedBroadcast ? 'megaphone' : 'lock'} size={12} />
              {publishedBroadcast ? (profile.lang === 'ta' ? `வெளியிடப்பட்டது · ${publishedBroadcast.farmerCount} விவசாயி(கள்)` : `Published · ${publishedBroadcast.farmerCount} farmer(s) notified`) : t('Draft — Waiting for Admin Publish')}
            </span>
          </div>
          <h2 className="font-display font-extrabold text-xl sm:text-2xl mt-2">{t('Approve & Publish Alerts + Schemes to Trigger AI Agent Calls')}</h2>
          <p className="text-green-100/90 text-sm mt-1 max-w-2xl">
            {profile.lang === 'ta'
              ? <>கண்டறியப்பட்ட மழை/வானிலை எச்சரிக்கைகள் மற்றும் அரசு திட்டங்கள் <b>வரைவு</b> நிலையில் இருக்கும். விவசாய அதிகாரி <b>வெளியிடு</b> பட்டனை அழுத்தினால் மட்டுமே அவை விவசாயிகளுக்குக் காட்டப்பட்டு AI அழைப்புகள் அனுப்பப்படும்.</>
              : <>Detected rain/weather alerts and government schemes stay in <b>Draft</b> mode. Only when the Farmer Officer clicks <b>Publish</b> will they appear to farmers and automatically trigger AI voice calls explaining the alert, scheme benefits, and how to apply.</>}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2.5 shrink-0 text-center">
          <div className="rounded-2xl bg-white/12 px-3.5 py-2.5"><div className="font-display text-2xl font-extrabold num">{farmers.length}</div><div className="text-[11px] text-green-100">{t('Farmers')}</div></div>
          <div className="rounded-2xl bg-white/12 px-3.5 py-2.5"><div className="font-display text-2xl font-extrabold num">{schemes.length}</div><div className="text-[11px] text-green-100">{t('Schemes')}</div></div>
          <div className="rounded-2xl bg-white/12 px-3.5 py-2.5"><div className="font-display text-2xl font-extrabold num">{callLogs.length}</div><div className="text-[11px] text-green-100">{t('AI Calls')}</div></div>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Farmer Office Center sections">
          {[
            ['publish', t('Admin Publish & Schemes'), 'megaphone', !publishedBroadcast ? t('Draft').toUpperCase() : 'LIVE'],
            ['register', t('Farmer ID Registration'), 'idCard', String(farmers.length)],
            ['logs', t('AI Agent Call Logs'), 'phoneCall', runningCalls > 0 ? `${runningCalls}` : String(callLogs.length)],
            ['receive', t('Receive Calls'), 'phone', String(inboundLogs.filter((x: any) => x.callbackRequested && !x.resolved).length || inboundLogs.length)],
          ].map(([k, label, ic, badge]: any) => (
            <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
              className={'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold border transition ' + (tab === k ? 'bg-forest text-white border-forest shadow-md shadow-green-900/15' : 'bg-white text-stone-700 border-stone-200 hover:bg-green-50 hover:text-forest')}>
              <Icon n={ic} size={17} />{label}
              <span className={'rounded-full px-2 py-0.5 text-[10px] font-bold ' + (tab === k ? 'bg-white/20 text-white' : badge === t('Draft').toUpperCase() ? 'bg-amber-100 text-amber-800' : badge === 'LIVE' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100 text-stone-600')}>{badge}</span>
            </button>
          ))}
        </div>
        <button onClick={() => setShowGuide(g => !g)} className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-bold text-forest hover:bg-green-50">
          <Icon n="info" size={15} />{showGuide ? t('Hide Instructions') : t('How to Use')}
        </button>
      </div>

      {showGuide && (
        <Card className="p-5 bg-green-50/50 border border-forest/15 page-in">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 text-xs text-stone-700">
            {profile.lang === 'ta' ? (
              <>
                <div><b className="text-forest block mb-1">1. விவசாயி அடையாள அட்டை பதிவு</b><b>விவசாயி அடையாள அட்டை பதிவு</b> பிரிவில் பெயர், ID, வயது, மாவட்டம், கிராமம், 10 இலக்க தொலைபேசி எண் மற்றும் மொழியை உள்ளிடவும்.</div>
                <div><b className="text-forest block mb-1">2. எச்சரிக்கைகள் &amp; திட்டங்கள்</b>தானாகக் கண்டறியப்பட்ட வானிலை/மழை எச்சரிக்கைகள் மற்றும் அரசு திட்டங்களைத் தேர்ந்தெடுக்கவும்.</div>
                <div><b className="text-forest block mb-1">3. நிர்வாக வெளியீட்டு அனுமதி</b><b>வெளியிட்டு விவசாயிகளை அழை</b> என்பதை அழுத்தி உறுதிசெய்யும் வரை எதுவும் அனுப்பப்படாது.</div>
                <div><b className="text-forest block mb-1">4. AI அழைப்புகள் &amp; பிராந்திய குரல்</b>தமிழ் உள்ளிட்ட 6 மொழிகளில் உரை/ஒலி முன்னோட்டம் காணலாம். நேரடி +91 அழைப்புகள் <b>Exotel</b> வழியாகச் செல்லும்.</div>
              </>
            ) : (
              <>
                <div><b className="text-forest block mb-1">1. Register Farmer ID</b>Go to <b>Farmer ID Registration</b>, enter Farmer Name, Farmer ID, Age, District, Village, 10-digit Phone Number, and preferred call language.</div>
                <div><b className="text-forest block mb-1">2. Pick Alerts &amp; Schemes</b>Select auto-detected weather/rain alerts (or add a custom alert) and choose Government Schemes (or click <b>Add Scheme</b>).</div>
                <div><b className="text-forest block mb-1">3. Admin Publish Gate</b>Nothing is broadcast until you click <b>Publish &amp; Call Farmers</b> and confirm. Only then do alerts and scheme steps appear on the Dashboard.</div>
                <div><b className="text-forest block mb-1">4. AI Calls &amp; Regional Voice</b>View live call status, read transcripts, and play audio in Tamil, Hindi, Telugu, Kannada, Malayalam, or English. Real India (+91) calls run through <b>Exotel</b>.</div>
              </>
            )}
          </div>
        </Card>
      )}

      {/* TAB 1: ADMIN PUBLISH & SCHEMES */}
      {tab === 'publish' && (
        <div className="space-y-4">
          {publishedBroadcast && (
            <Card className="p-4 border-l-4 border-l-emerald-600 bg-emerald-50/50">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" /><b className="text-sm text-ink">{t('Currently Published to Farmers')}</b><span className="text-xs text-stone-500">{publishedBroadcast.publishedAt}</span></div>
                  <p className="text-xs text-stone-600 mt-1">{profile.lang === 'ta' ? `${publishedBroadcast.alerts.length} எச்சரிக்கை, ${publishedBroadcast.schemes.length} திட்டம் · ${publishedBroadcast.farmerCount} விவசாயிக்கு அனுப்பப்பட்டது.` : `${publishedBroadcast.alerts.length} alert(s), ${publishedBroadcast.schemes.length} scheme(s) · AI calls dispatched to ${publishedBroadcast.farmerCount} farmer(s).`}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setTab('logs')} className="rounded-xl bg-white border border-emerald-200 text-forest text-xs font-semibold px-3 py-2 hover:bg-emerald-50">{t('View Call Status')}</button>
                  <button onClick={unpublishBroadcast} className="rounded-xl bg-white border border-stone-200 text-stone-600 text-xs font-semibold px-3 py-2 hover:text-red-600">{t('Unpublish')}</button>
                </div>
              </div>
            </Card>
          )}

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Step 1: Select Climate Alerts */}
            <Card className="p-5">
              <CardTitle icon="warn" right={<DemoTag label={t('Auto-detected')} />}>{t('1. Select Climate Alerts')}</CardTitle>
              <div className="space-y-2.5">
                {alerts.map((a: any) => {
                  const checked = selectedAlertIds.includes(a.id);
                  return (
                    <label key={a.id} className={'flex items-start gap-3 rounded-xl border p-3 cursor-pointer transition ' + (checked ? 'border-forest bg-green-50/60' : 'border-stone-200 hover:bg-stone-50')}>
                      <input type="checkbox" checked={checked} onChange={() => toggleId(selectedAlertIds, a.id, setSelectedAlertIds)} className="mt-1 accent-green-700" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap"><span className="text-sm font-semibold text-ink">{a.title}</span><Pill level={a.sev} /></div>
                        <p className="text-xs text-stone-600 mt-0.5">{a.body}</p>
                        <p className="text-[11px] text-forest mt-1"><b>{t('Action:')}</b> {a.action}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
              <div className="mt-4 pt-3 border-t border-stone-100 space-y-2">
                <p className="text-xs font-semibold text-stone-600">{t('Or add custom Rain / Emergency Alert')}</p>
                <input value={customAlertTitle} onChange={e => setCustomAlertTitle(e.target.value)} placeholder="e.g. Heavy Rain Alert — Next 24 Hours" className={selCls} />
                {customAlertTitle.trim() && (
                  <>
                    <input value={customAlertBody} onChange={e => setCustomAlertBody(e.target.value)} placeholder="Alert details (mm of rain, affected blocks…)" className={selCls} />
                    <input value={customAlertAction} onChange={e => setCustomAlertAction(e.target.value)} placeholder="Recommended farmer action…" className={selCls} />
                  </>
                )}
              </div>
            </Card>

            {/* Step 2: Select Government Schemes */}
            <Card className="p-5">
              <CardTitle icon="fileText" right={<button onClick={() => setShowAddScheme(true)} className="inline-flex items-center gap-1 rounded-lg bg-green-50 text-forest text-xs font-semibold px-2.5 py-1 hover:bg-green-100"><Icon n="plus" size={14} />{t('Add Scheme')}</button>}>{t('2. Select Government Schemes')}</CardTitle>
              <div className="space-y-2.5 max-h-[430px] overflow-y-auto pr-1">
                {schemes.map((s: any) => {
                  const checked = selectedSchemeIds.includes(s.id);
                  return (
                    <label key={s.id} className={'block rounded-xl border p-3 cursor-pointer transition ' + (checked ? 'border-forest bg-green-50/60' : 'border-stone-200 hover:bg-stone-50')}>
                      <div className="flex items-start gap-2.5">
                        <input type="checkbox" checked={checked} onChange={() => toggleId(selectedSchemeIds, s.id, setSelectedSchemeIds)} className="mt-1 accent-green-700" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-semibold text-ink">{profile.lang === 'ta' && s.taName ? s.taName : s.name}</span>
                            <span className="rounded-full bg-amber-50 text-amber-800 ring-1 ring-amber-600/20 px-2 py-0.5 text-[10px] font-semibold">{t(s.category)}</span>
                          </div>
                          <p className="text-xs text-stone-600 mt-1">{profile.lang === 'ta' && s.taBenefit ? s.taBenefit : s.benefit}</p>
                          <p className="text-[11px] text-stone-500 mt-1"><b>{t('Portal')}:</b> {s.portal} · <b>{t('Helpline')}:</b> {s.helpline}</p>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Step 3: Edit Call Content */}
          <Card className="p-5 sm:p-6">
            <CardTitle icon="edit" right={
              <div className="flex items-center gap-2">
                {useCustomScript && (
                  <button type="button" onClick={() => { setUseCustomScript(false); setCustomScript(''); }} className="rounded-lg border border-stone-200 px-2.5 py-1 text-xs font-semibold text-stone-600 hover:bg-stone-50">
                    {t('Reset to Auto Script')}
                  </button>
                )}
                <span className={'rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ' + (useCustomScript ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800')}>
                  {useCustomScript ? t('Custom Edited') : t('Auto-Generated')}
                </span>
              </div>
            }>{t('3. Edit Call Content (Exotel Voice Message)')}</CardTitle>

            <div className="grid gap-3 sm:grid-cols-2 mb-3">
              <Field id="cllang" label={t('Call Voice Language')}>
                <select id="cllang" className={selCls} value={callLangOverride} onChange={e => setCallLangOverride(e.target.value)}>
                  <option value="auto">{profile.lang === 'ta' ? 'தானியங்கி (ஒவ்வொரு விவசாயியின் மொழி)' : 'Auto (each farmer’s preferred language)'}</option>
                  {VOICE_LANG_LIST.map(l => <option key={l.code} value={l.code}>{l.native} ({l.bcp47})</option>)}
                </select>
              </Field>
              <Field id="clrep" label={t('Repeat Message on Call')}>
                <select id="clrep" className={selCls} value={repeatCount} onChange={e => setRepeatCount(Number(e.target.value))}>
                  <option value={2}>{t('Repeat twice (2x — recommended)')}</option>
                  <option value={1}>{t('Speak once (1x)')}</option>
                </select>
              </Field>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              <span className="text-[11px] font-semibold text-stone-500 mr-1">{t('Insert field:')}</span>
              {['{name}', '{farmerId}', '{village}', '{district}', '{crop}', '{alertTitle}', '{schemes}'].map(tok => (
                <button key={tok} type="button" onClick={() => insertPlaceholder(tok)}
                  className="rounded-lg bg-green-50 border border-green-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-forest hover:bg-green-100">
                  {tok}
                </button>
              ))}
            </div>

            <textarea
              rows={5}
              value={activeScriptTemplate}
              onChange={e => { setUseCustomScript(true); setCustomScript(e.target.value); }}
              className={selCls + ' leading-relaxed'}
              placeholder="Type the exact voice message you want Exotel to speak to every farmer…"
              aria-label="Editable call content"
            />
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
              <span>{activeScriptTemplate.length} {profile.lang === 'ta' ? 'எழுத்துகள் · ஒவ்வொரு விவசாயிக்கும் தனிப்பயனாக மாற்றப்படும்.' : 'chars · Edits apply to all targeted farmers with each farmer’s details filled in.'}</span>
              <button type="button" onClick={previewSample} className="inline-flex items-center gap-1 font-bold text-forest hover:underline">
                <Icon n="volume" size={14} />{profile.lang === 'ta' ? `${sampleTargetFarmer.name} ஒலி முன்னோட்டம்` : `Preview Audio for ${sampleTargetFarmer.name}`}
              </button>
            </div>

            <div className="mt-3 rounded-xl bg-stone-50 border border-stone-200/80 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">{profile.lang === 'ta' ? `${sampleTargetFarmer.name} (+91 ${sampleTargetFarmer.phone}) செய்தி முன்னோட்டம்` : `Exact Message Preview for ${sampleTargetFarmer.name} (+91 ${sampleTargetFarmer.phone})`}</p>
              <p className="text-xs text-ink leading-relaxed whitespace-pre-wrap">{renderedSampleScript}</p>
            </div>
          </Card>

          {/* Step 4: Publish Gate & Exotel Setup */}
          <Card className="p-5 sm:p-6 border-2 border-forest/20 bg-white">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2"><span className="grid place-items-center h-8 w-8 rounded-lg bg-amber-100 text-amber-800"><Icon n="lock" size={17} /></span><h3 className="font-display font-extrabold text-lg text-ink">{t('4. Admin Publish Gate & Exotel Call Dispatch')}</h3></div>
                <p className="text-sm text-stone-600">
                  {profile.lang === 'ta'
                    ? <>தேர்ந்தெடுக்கப்பட்டது: <b>{selectedAlerts.length} எச்சரிக்கை</b> · <b>{selectedSchemes.length} திட்டம்</b> · இலக்கு: <b>{targetFarmers.length} விவசாயி எண்</b>. வெளியிடு பட்டனை அழுத்தும் வரை எதுவும் அனுப்பப்படாது.</>
                    : <>Selected: <b>{selectedAlerts.length} alert(s)</b> · <b>{selectedSchemes.length} scheme(s)</b> · Target: <b>{targetFarmers.length} registered farmer mobile number(s)</b>. Nothing is dialed until you click Publish below.</>}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-semibold text-stone-500">{t('Target district:')}</span>
                  <select value={targetDistrict} onChange={e => setTargetDistrict(e.target.value)} className="rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink">
                    <option value="ALL">{profile.lang === 'ta' ? `அனைத்து மாவட்டங்கள் (${farmers.length})` : `All Districts (${farmers.length} farmers)`}</option>
                    {districts.map(d => {
                      const c = farmers.filter((f: any) => f.district.toLowerCase() === d.toLowerCase()).length;
                      return c > 0 ? <option key={d} value={d}>{locLabel(d, profile.lang)} ({c})</option> : null;
                    })}
                  </select>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button onClick={() => openDemoCallFor(sampleTargetFarmer, renderedSampleScript, effectivePreviewLang)}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700 shadow-md">
                  <Icon n="phoneCall" size={17} />{t('Try Demo Call')}
                </button>
                <button onClick={previewSample} className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-ink hover:bg-stone-50">
                  <Icon n="volume" size={17} />{t('Preview Script')}
                </button>
                <button onClick={() => setConfirmOpen(true)} disabled={callQueueRunning}
                  className={'inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition ' + (callQueueRunning ? 'bg-stone-400 cursor-not-allowed' : 'bg-forest hover:bg-green-800 shadow-green-900/20')}>
                  <Icon n="megaphone" size={18} />
                  {callQueueRunning ? t('Calling via Exotel…') : t('Publish & Call Farmers')}
                </button>
              </div>
            </div>

            {/* Exotel Connection Status Banner */}
            <div className={'mt-4 rounded-xl border px-4 py-3 text-xs ' + (callConfig?.configured ? 'bg-emerald-50 border-emerald-200 text-emerald-900' : 'bg-red-50 border-red-200 text-red-900')}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span className={'mt-1 h-2.5 w-2.5 rounded-full shrink-0 ' + (callConfig?.configured ? 'bg-emerald-500' : 'bg-red-500')} />
                  <div>
                    <b>{callConfig?.configured ? (profile.lang === 'ta' ? `Exotel இணைக்கப்பட்டது (${callConfig.subdomain || 'api.in.exotel.com'})` : `Exotel Connected (${callConfig.subdomain || 'api.in.exotel.com'}${callConfig.from ? ' · ExoPhone ' + callConfig.from : ''})`) : (profile.lang === 'ta' ? 'Exotel இன்னும் அமைக்கப்படவில்லை — நேரடி அழைப்புகள் அனுப்ப முடியாது!' : 'Exotel Not Configured — No real mobile calls can be sent yet!')}</b>
                    <span className="block opacity-90 mt-0.5">
                      {callConfig?.configured
                        ? (callConfig.hasAppUrl || callConfig.hasPublicUrl
                          ? (profile.lang === 'ta' ? 'Exotel வழியாக +91 நேரடி அழைப்புகள் செயல்படுகின்றன.' : 'Real India (+91) calling is active via Exotel. Use Send 1 Test Call or click Publish & Call Farmers.')
                          : (profile.lang === 'ta' ? 'விவரங்கள் சேமிக்கப்பட்டன; ஆனால் EXOTEL_APP_URL அல்லது PUBLIC_BASE_URL தேவை.' : 'Credentials saved, but add EXOTEL_APP_URL (App Bazaar Flow URL) or PUBLIC_BASE_URL (ngrok) so Exotel plays your message.'))
                        : (profile.lang === 'ta' ? 'கீழே உங்கள் Exotel SID, API Key, Token, ExoPhone மற்றும் Flow/Public URL-ஐ உள்ளிடவும்.' : 'Paste your Exotel Account SID, API Key, API Token, ExoPhone & Flow/Public URL below (saved locally to .env).')}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  <button type="button" onClick={() => setShowExSetup(s => !s)} className="rounded-lg border border-current/30 bg-white px-3 py-1.5 font-bold hover:bg-stone-50">
                    {showExSetup ? t('Hide Setup') : (callConfig?.configured ? t('Update Exotel') : t('Configure Exotel'))}
                  </button>
                  <button type="button" onClick={refreshCallConfig} className="rounded-lg border border-current/25 bg-white/80 px-2.5 py-1.5 font-bold hover:bg-white">{t('Recheck')}</button>
                </div>
              </div>

              {/* Single-Number Live Test Call */}
              {callConfig?.configured && (
                <div className="mt-3 pt-3 border-t border-emerald-200/80 flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="font-bold shrink-0">{t('Quick Test Call:')}</span>
                  <input value={testPhone} onChange={e => setTestPhone(e.target.value)} placeholder={`+91 ${sampleTargetFarmer.phone}`} className="flex-1 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs text-ink num" />
                  <button type="button" onClick={handleTestCall} disabled={testCalling} className="rounded-lg bg-forest text-white px-3.5 py-1.5 font-bold hover:bg-green-800 disabled:bg-stone-400 shrink-0">
                    {testCalling ? t('Dialing…') : t('Send 1 Test Call')}
                  </button>
                </div>
              )}
              {testResult && (
                <p className={'mt-2 font-semibold ' + (testResult.ok ? 'text-emerald-800' : 'text-red-700')}>
                  {testResult.ok ? '✓ ' : '⚠ '}{testResult.text}
                </p>
              )}

              {/* In-App Exotel Credentials Setup Form */}
              {(showExSetup || !callConfig?.configured) && (
                <form onSubmit={handleSaveExotel} className="mt-3 pt-3 border-t border-current/15 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-ink">
                  <input required value={exForm.sid} onChange={e => setExForm({ ...exForm, sid: e.target.value })} placeholder="EXOTEL_ACCOUNT_SID" className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-mono" />
                  <input required value={exForm.apiKey} onChange={e => setExForm({ ...exForm, apiKey: e.target.value })} placeholder="EXOTEL_API_KEY" className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-mono" />
                  <input required type="password" value={exForm.apiToken} onChange={e => setExForm({ ...exForm, apiToken: e.target.value })} placeholder="EXOTEL_API_TOKEN" className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-mono" />
                  <input required value={exForm.callerId} onChange={e => setExForm({ ...exForm, callerId: e.target.value })} placeholder="ExoPhone / Caller ID (e.g. 0444xxxxxxx)" className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-mono" />
                  <select value={exForm.subdomain} onChange={e => setExForm({ ...exForm, subdomain: e.target.value })} className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold">
                    <option value="api.in.exotel.com">India Mumbai (api.in.exotel.com)</option>
                    <option value="api.exotel.com">Singapore (api.exotel.com)</option>
                  </select>
                  <input value={exForm.appUrl} onChange={e => setExForm({ ...exForm, appUrl: e.target.value })} placeholder="EXOTEL_APP_URL (App Bazaar Flow URL)" className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-mono" />
                  <div className="sm:col-span-2 lg:col-span-3">
                    <input value={exForm.publicBaseUrl} onChange={e => setExForm({ ...exForm, publicBaseUrl: e.target.value })} placeholder="Optional PUBLIC_BASE_URL (e.g. https://xxxx.ngrok-free.app) for dynamic edited script via /api/exotel-greeting" className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-mono" />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-3 text-[11px]">
                      <span>Checklist: <b>1.</b> Get SID, API Key &amp; Token from my.exotel.com → API Settings · <b>2.</b> Enter your ExoPhone Caller ID · <b>3.</b> Provide Flow URL or PUBLIC_BASE_URL (ngrok)</span>
                      <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                        <input type="checkbox" checked={allowSimFallback} onChange={e => setAllowSimFallback(e.target.checked)} className="accent-forest" />
                        {t('Browser preview if offline')}
                      </label>
                    </div>
                    <button disabled={exSaving} className="rounded-lg bg-forest text-white px-4 py-2 text-xs font-bold hover:bg-green-800 disabled:bg-stone-400">
                      {exSaving ? t('Verifying…') : t('Save & Connect Exotel')}
                    </button>
                  </div>
                  {exMsg && (
                    <p className={'sm:col-span-2 lg:col-span-3 text-xs font-semibold ' + (exMsg.ok ? 'text-emerald-800' : 'text-red-700')}>
                      {exMsg.ok ? '✓ ' : '⚠ '}{exMsg.text}
                    </p>
                  )}
                </form>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 2: FARMER ID REGISTRATION */}
      {tab === 'register' && (
        <div className="grid gap-5 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-4">
            <Card className="p-5">
              <CardTitle icon="idCard" right={editingId && <button onClick={() => { setEditingId(null); setFForm(blankFarmer); }} className="text-xs font-semibold text-stone-500 hover:text-forest">{t('Cancel edit')}</button>}>
                {editingId ? t('Edit Farmer ID Record') : t('Register Farmer ID Card')}
              </CardTitle>
              <form onSubmit={handleSaveFarmer} className="space-y-3">
                <Field id="rfname" label={t('Farmer Name') + ' *'}><input id="rfname" className={selCls} placeholder="e.g. Selvamani R." value={fForm.name} onChange={e => setFForm({ ...fForm, name: e.target.value })} /></Field>
                <Field id="rfid" label={t('Farmer ID') + ' *'}><input id="rfid" className={selCls + ' font-mono uppercase'} placeholder="TN-AGR-2026-00914" value={fForm.farmerId} onChange={e => setFForm({ ...fForm, farmerId: e.target.value })} /></Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field id="rfage" label={t('Age') + ' *'}><input id="rfage" type="number" min={18} max={100} className={selCls} placeholder="42" value={fForm.age} onChange={e => setFForm({ ...fForm, age: e.target.value })} /></Field>
                  <Field id="rfphone" label={t('Phone Number') + ' *'}><input id="rfphone" type="tel" className={selCls + ' num'} placeholder="9842100123" value={fForm.phone} onChange={e => setFForm({ ...fForm, phone: e.target.value })} /></Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field id="rfdist" label={t('District') + ' *'}>
                    <input id="rfdist" list="tndistlist" className={selCls} value={fForm.district} onChange={e => setFForm({ ...fForm, district: e.target.value })} />
                    <datalist id="tndistlist">{TN_DISTRICTS.map(d => <option key={d} value={d} />)}</datalist>
                  </Field>
                  <Field id="rfvil" label={t('Village') + ' *'}><input id="rfvil" className={selCls} placeholder="e.g. Kinathukadavu" value={fForm.village} onChange={e => setFForm({ ...fForm, village: e.target.value })} /></Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field id="rflang" label={t('AI Call Language')}>
                    <select id="rflang" className={selCls} value={fForm.lang} onChange={e => setFForm({ ...fForm, lang: e.target.value })}>
                      {VOICE_LANG_LIST.map(l => <option key={l.code} value={l.code}>{l.native} ({l.label})</option>)}
                    </select>
                  </Field>
                  <Field id="rfcrop" label={t('Primary crop')}>
                    <select id="rfcrop" className={selCls} value={fForm.crop} onChange={e => setFForm({ ...fForm, crop: e.target.value })}>
                      {CROPS.map(c => <option key={c} value={c}>{t(c)}</option>)}
                    </select>
                  </Field>
                </div>
                {fErr && <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{fErr}</p>}
                <button className="w-full rounded-xl bg-forest text-white font-bold py-2.5 hover:bg-green-800 flex items-center justify-center gap-2">
                  <Icon n={editingId ? 'check' : 'plus'} size={17} />{editingId ? t('Save Changes') : t('Register Farmer')}
                </button>
              </form>
            </Card>
            <div>
              <p className="text-xs font-semibold text-stone-500 mb-2 px-1">{t('Live Farmer ID Card Preview')}</p>
              <FarmerIDCard farmer={fForm} />
            </div>
          </div>

          <Card className="p-5 lg:col-span-3 min-w-0">
            <CardTitle icon="users" right={<DemoTag label={t('Sample + Local DB')} />}>{t('Registered Farmers')} ({farmers.length})</CardTitle>
            <div className="relative mb-4">
              <Icon n="search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input value={searchQ} onChange={e => setSearchQ(e.target.value)} placeholder={profile.lang === 'ta' ? 'பெயர், விவசாயி ID, மாவட்டம், கிராமம் அல்லது எண் தேடு…' : 'Search by name, Farmer ID, district, village, or phone…'} className={selCls + ' pl-9'} />
            </div>
            {filteredFarmers.length === 0 ? <Empty icon="users" title={t('No farmers found')} hint={t('Register a farmer using the form on the left.')} /> : (
              <div className="space-y-2.5">
                {filteredFarmers.map((f: any) => (
                  <div key={f.id} className="rounded-xl border border-stone-200/80 p-3.5 flex flex-col sm:flex-row sm:items-center gap-3 justify-between hover:border-forest/40 transition">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-ink">{f.name}</span>
                        <span className="font-mono text-[11px] bg-green-50 text-forest px-2 py-0.5 rounded-md font-semibold">{f.farmerId}</span>
                        <span className="rounded-full bg-stone-100 text-stone-700 px-2 py-0.5 text-[10px] font-semibold">{(VOICE_LANGS[f.lang] || VOICE_LANGS.en).native}</span>
                      </div>
                      <p className="text-xs text-stone-600 mt-1">{t('Age')} {f.age} · {f.village}, {locLabel(f.district, profile.lang)} · {t(f.crop)}</p>
                      <p className="text-xs font-semibold text-ink mt-0.5 flex items-center gap-1 num"><Icon n="phone" size={12} className="text-forest" />+91 {f.phone}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                      <button onClick={() => openDemoCallFor(f)} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700" title="Simulate live AI call">
                        <Icon n="phoneCall" size={12} />{t('Demo Call')}
                      </button>
                      <a href={`tel:+91${String(f.phone).replace(/\D/g, '').slice(-10)}`} className="inline-flex items-center gap-1 rounded-lg bg-green-50 border border-green-200 px-2.5 py-1.5 text-xs font-semibold text-forest hover:bg-green-100" title="Dial directly from device">
                        <Icon n="phone" size={12} />{t('Dial')}
                      </a>
                      <button onClick={() => setViewCardFarmer(f)} className="rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-semibold text-ink hover:bg-stone-50" title="View ID Card">{t('ID Card')}</button>
                      <button onClick={() => { setEditingId(f.id); setFForm(f); setFErr(''); }} className="h-8 w-8 grid place-items-center rounded-lg border border-stone-200 text-stone-600 hover:text-forest" aria-label="Edit farmer"><Icon n="edit" size={14} /></button>
                      <button onClick={() => { removeFarmer(f.id); toast('Farmer removed'); }} className="h-8 w-8 grid place-items-center rounded-lg border border-stone-200 text-stone-600 hover:text-red-600" aria-label="Delete farmer"><Icon n="trash" size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}

      {/* TAB 3: AI AGENT CALL LOGS */}
      {tab === 'logs' && (
        <Card className="p-5">
          <CardTitle icon="phoneCall" right={callLogs.length > 0 && <button onClick={clearCallLogs} className="text-xs font-semibold text-stone-500 hover:text-red-600">{t('Clear logs')}</button>}>{t('AI Agent Call Queue & Transcripts')}</CardTitle>
          {callLogs.length === 0 ? (
            <Empty icon="phoneCall" title={t('No AI calls triggered yet')} hint={t('Go to Admin Publish & Schemes and click Publish to trigger AI Agent calls to registered farmers.')} />
          ) : (
            <div className="space-y-3">
              {callLogs.map((c: any) => {
                const stLow = String(c.status || '').toLowerCase();
                const isDone = stLow === 'completed';
                const isFailed = stLow === 'failed' || stLow === 'busy' || stLow === 'no-answer' || stLow === 'canceled' || stLow === 'not configured';
                const isActive = !isDone && !isFailed;
                const isLive = c.mode === 'exotel';
                const isSpeakingThis = speech.speaking && speech.speakingId === c.id;
                return (
                  <div key={c.id} className={'rounded-2xl border p-4 transition ' + (isFailed ? 'border-red-200 bg-red-50/40' : isActive ? 'border-emerald-300 bg-emerald-50/40' : 'border-stone-200')}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ' + (isFailed ? 'bg-red-100 text-red-800' : isDone ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800')}>
                            {isActive && <AudioWave active color="#B45309" />}
                            {c.status}
                          </span>
                          <span className={'rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ' + (isLive ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-700')}>
                            {isLive ? `LIVE · ${c.mode}` : c.mode === 'not_configured' ? 'NOT SENT (NO API)' : 'SIMULATED PREVIEW'}
                          </span>
                          <span className="font-bold text-sm text-ink">{c.farmerName}</span>
                          <span className="font-mono text-[11px] text-stone-500">{c.farmerId}</span>
                        </div>
                        <p className="text-xs text-stone-600 mt-1 num">+91 {c.phone} · {c.village}, {c.district} · {(VOICE_LANGS[c.lang] || VOICE_LANGS.en).native} · {c.time}{c.callSid ? ` · SID: ${c.callSid}` : ''}</p>
                        <p className="text-xs text-stone-500 mt-1"><b>Alert:</b> {c.alertTitle} · <b>Schemes:</b> {c.schemeNames.join(', ') || 'None'}</p>
                        {c.error && <p className="text-xs font-semibold text-red-700 mt-1">⚠ {c.error}</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0 flex-wrap">
                        <button onClick={() => openDemoCallFor({ name: c.farmerName, farmerId: c.farmerId, phone: c.phone, lang: c.lang }, c.script, c.lang)}
                          className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700">
                          <Icon n="phoneCall" size={13} />{t('Demo Call')}
                        </button>
                        <a href={`tel:+91${String(c.phone).replace(/\D/g, '').slice(-10)}`} className="inline-flex items-center gap-1 rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-xs font-semibold text-forest hover:bg-green-100">
                          <Icon n="phone" size={13} />{t('Dial')}
                        </a>
                        <button onClick={() => setActiveTranscript({ title: `AI Call Transcript — ${c.farmerName}`, farmer: { name: c.farmerName, farmerId: c.farmerId, lang: c.lang }, script: c.script, id: c.id })}
                          className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-ink hover:bg-stone-50">
                          {t('Read Script')}
                        </button>
                        <button onClick={() => { if (isSpeakingThis) speech.stop(); else replayCallLog(c); }}
                          className={'inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-white ' + (isSpeakingThis ? 'bg-red-600' : 'bg-forest hover:bg-green-800')}>
                          <Icon n={isSpeakingThis ? 'stop' : 'play'} size={13} />{isSpeakingThis ? t('Stop') : t('Play Audio')}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      )}

      {/* TAB 4: RECEIVE CALLS (INBOUND AI HELPLINE) */}
      {tab === 'receive' && (
        <div className="space-y-4">
          <Card className="p-5 border-2 border-sky-200/80 bg-gradient-to-br from-sky-50/60 to-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    {callConfig?.configured ? 'Exotel Inbound Ready' : 'Demo Helpline Ready'}
                  </span>
                  {callConfig?.from && <span className="font-mono text-xs font-bold text-ink">Helpline: {callConfig.from}</span>}
                </div>
                <h3 className="font-display font-extrabold text-lg text-ink mt-1.5">
                  {profile.lang === 'ta' ? 'விவசாயிகள் அழைப்பு உதவி மையம் (Inbound AI Agent)' : 'Farmer Inbound Helpline (Receive Calls)'}
                </h3>
                <p className="text-xs text-stone-600 mt-1 max-w-2xl">
                  {profile.lang === 'ta'
                    ? 'விவசாயிகள் உங்கள் உதவி எண்ணிற்கு அழைக்கும்போது, AI உதவியாளர் தமிழில் பதிலளிக்கும்: 1-மழை எச்சரிக்கை, 2-பயிர் ஆபத்து, 3-அரசு திட்டங்கள் & விண்ணப்பிக்கும் முறை, 4-அதிகாரி திரும்ப அழைப்பு.'
                    : 'When farmers call your helpline, the AI agent answers in Tamil (or any of 6 languages) with IVR keys (1 Rain Alert, 2 Crop Risk, 3 Schemes & How to Apply, 4 Officer Callback) plus voice/text Q&A.'}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <input value={simCallerPhone} onChange={e => setSimCallerPhone(e.target.value)}
                  placeholder={`+91 ${farmers[0]?.phone || '9842100112'}`}
                  className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs text-ink num min-w-[170px]" />
                <button onClick={() => {
                  const clean = String(simCallerPhone || farmers[0]?.phone || '9842100112').replace(/\D/g, '').slice(-10);
                  const found = farmers.find((f: any) => String(f.phone).replace(/\D/g, '').slice(-10) === clean);
                  setIncomingCallData({
                    key: Date.now(),
                    phone: clean,
                    farmerName: found ? found.name : 'Farmer Caller',
                    farmerId: found ? found.farmerId : 'UNREGISTERED',
                    village: found ? found.village : '',
                    district: found ? found.district : profile.location.split(',')[0],
                    crop: found ? found.crop : profile.crop,
                    lang: found ? found.lang : 'ta',
                  });
                }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 shadow-md whitespace-nowrap">
                  <Icon n="phoneCall" size={15} />{t('Simulate Incoming Call')}
                </button>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-sky-200/70 text-[11px] text-stone-700 flex flex-wrap items-center justify-between gap-2">
              <span><b>Exotel Inbound Webhook:</b> <code className="bg-white border border-stone-200 px-1.5 py-0.5 rounded font-mono">{callConfig?.hasPublicUrl ? 'YOUR_PUBLIC_BASE_URL' : 'https://<your-ngrok-url>'}/api/exotel-inbound</code> (point your Exotel ExoPhone App Bazaar Passthru/Greeting URL here to receive real farmer calls live).</span>
              <button onClick={refreshInboundLogs} className="rounded-lg border border-stone-300 bg-white px-2.5 py-1 font-bold hover:bg-stone-50">{t('Recheck')}</button>
            </div>
          </Card>

          <Card className="p-5">
            <CardTitle icon="phone" right={
              <div className="flex items-center gap-2">
                <button onClick={() => setInbFilter('all')} className={'rounded-full px-2.5 py-0.5 text-[11px] font-bold border ' + (inbFilter === 'all' ? 'bg-forest text-white border-forest' : 'bg-white text-stone-600 border-stone-200')}>{t('All')} ({inboundLogs.length})</button>
                <button onClick={() => setInbFilter('callback')} className={'rounded-full px-2.5 py-0.5 text-[11px] font-bold border ' + (inbFilter === 'callback' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-stone-600 border-stone-200')}>{t('Callback Requested')} ({inboundLogs.filter((x: any) => x.callbackRequested && !x.resolved).length})</button>
                {inboundLogs.length > 0 && <button onClick={clearInboundLogs} className="text-xs font-semibold text-stone-500 hover:text-red-600">{t('Clear logs')}</button>}
              </div>
            }>{t('Inbound Call Logs')}</CardTitle>
            {inboundLogs.filter((x: any) => inbFilter === 'all' || (x.callbackRequested && !x.resolved)).length === 0 ? (
              <Empty icon="phone" title={profile.lang === 'ta' ? 'இன்னும் வரும் அழைப்புகள் இல்லை' : 'No received calls yet'} hint={profile.lang === 'ta' ? 'மேலே உள்ள “வரும் அழைப்பை சோதி” பொத்தானை அழுத்தவும்.' : 'Click "Simulate Incoming Call" above to test receiving a farmer call.'} />
            ) : (
              <div className="space-y-3">
                {inboundLogs.filter((x: any) => inbFilter === 'all' || (x.callbackRequested && !x.resolved)).map((c: any) => {
                  const needsCb = c.callbackRequested && !c.resolved;
                  const scriptTxt = (c.transcript || []).map((m: any) => `${m.r === 'u' ? 'Farmer' : 'AI Agent'}: ${m.x}`).join('\n') || `Topic: ${c.topic || 'Helpline Menu'}`;
                  return (
                    <div key={c.id} className={'rounded-2xl border p-4 ' + (needsCb ? 'border-amber-300 bg-amber-50/40' : 'border-stone-200')}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={'rounded-full px-2.5 py-0.5 text-[10px] font-bold ' + (needsCb ? 'bg-amber-200 text-amber-900' : c.resolved ? 'bg-emerald-100 text-emerald-800' : 'bg-sky-100 text-sky-800')}>{c.status}</span>
                            <span className="rounded-full bg-stone-200 text-stone-700 px-2 py-0.5 text-[10px] font-bold uppercase">{c.mode === 'exotel-inbound' ? 'LIVE EXOTEL' : 'DEMO INBOUND'}</span>
                            <span className="font-bold text-sm text-ink">{c.farmerName}</span>
                            <span className="font-mono text-[11px] text-stone-500">{c.farmerId}</span>
                          </div>
                          <p className="text-xs text-stone-600 mt-1 num">+91 {c.phone} · {(VOICE_LANGS[c.lang] || VOICE_LANGS.ta).native} · {c.time}{c.durationSec ? ` · ${c.durationSec}s` : ''}</p>
                          <p className="text-xs text-stone-500 mt-0.5"><b>Topics:</b> {c.topic || 'Helpline Menu'}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 flex-wrap">
                          <button onClick={() => openDemoCallFor({ name: c.farmerName, farmerId: c.farmerId, phone: c.phone, lang: c.lang || 'ta' })} className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700">
                            <Icon n="phoneCall" size={13} />{t('Call Back')}
                          </button>
                          <button onClick={() => setActiveTranscript({ title: `Inbound Transcript — ${c.farmerName}`, farmer: { name: c.farmerName, farmerId: c.farmerId, lang: c.lang || 'ta' }, script: scriptTxt })} className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-ink hover:bg-stone-50">
                            {t('Read Script')}
                          </button>
                          {needsCb && (
                            <button onClick={() => resolveInboundLog(c.id)} className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100">
                              {t('Mark Resolved')}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      )}

      {/* Confirm Publish Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setConfirmOpen(false)} />
          <Card className="relative w-full max-w-md p-6 page-in">
            <div className="flex items-center gap-2.5 text-forest mb-2"><span className="h-10 w-10 rounded-xl bg-green-100 grid place-items-center"><Icon n="megaphone" size={20} /></span><h3 className="font-display font-extrabold text-lg text-ink">{t('Confirm Official Publish')}</h3></div>
            <p className="text-sm text-stone-600">{profile.lang === 'ta' ? 'விவசாய அதிகாரியாக வெளியிடும்போது உடனடியாக:' : 'As Admin Farmer Officer, publishing will immediately:'}</p>
            <ul className="mt-3 space-y-2 text-sm text-ink bg-stone-50 rounded-xl p-3.5">
              {profile.lang === 'ta' ? (
                <>
                  <li>• டாஷ்போர்டில் <b>{selectedAlerts.length} எச்சரிக்கை</b> காட்டப்படும்</li>
                  <li>• விண்ணப்பிக்கும் முறையுடன் <b>{selectedSchemes.length} அரசு திட்டம்</b> காட்டப்படும்</li>
                  <li>• <b>{targetFarmers.length} விவசாயி எண்ணிற்கு</b> அழைப்பு ({repeatCount}x)</li>
                </>
              ) : (
                <>
                  <li>• Post <b>{selectedAlerts.length} climate alert(s)</b> on the farmer Dashboard</li>
                  <li>• Display <b>{selectedSchemes.length} government scheme(s)</b> with how-to-apply steps</li>
                  <li>• Dial <b>{targetFarmers.length} mobile number(s)</b> ({repeatCount}x repeat · {callLangOverride === 'auto' ? 'farmer language' : (VOICE_LANGS[callLangOverride]?.native || callLangOverride)})</li>
                  <li>• Content mode: <b>{useCustomScript ? 'Custom edited call message' : 'Auto-generated per farmer'}</b></li>
                </>
              )}
            </ul>
            {!callConfig?.configured && !allowSimFallback && (
              <p className="mt-3 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {profile.lang === 'ta' ? '⚠ Exotel இன்னும் அமைக்கப்படவில்லை. படி 4-இல் விவரங்களை உள்ளிடவும்.' : '⚠ Exotel is not configured yet. Real calls will fail until you enter Exotel keys in Step 4.'}
              </p>
            )}
            <div className="flex flex-wrap gap-2.5 justify-end mt-5">
              <button onClick={() => setConfirmOpen(false)} className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700">{t('Cancel')}</button>
              {!callConfig?.configured && (
                <button onClick={() => handleConfirmPublish(true)} className="rounded-xl bg-emerald-600 text-white px-4 py-2 text-sm font-bold hover:bg-emerald-700 flex items-center gap-1.5">
                  <Icon n="phoneCall" size={16} />{t('Publish & Run Demo Calls')}
                </button>
              )}
              <button onClick={() => handleConfirmPublish(false)} className="rounded-xl bg-forest text-white px-5 py-2 text-sm font-bold hover:bg-green-800 flex items-center gap-1.5"><Icon n="check" size={16} />{t('Confirm & Publish')}</button>
            </div>
          </Card>
        </div>
      )}

      {/* View Transcript / Audio Modal */}
      {activeTranscript && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink/50" onClick={() => { speech.stop(); setActiveTranscript(null); }} />
          <Card className="relative w-full max-w-lg p-6 page-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <h3 className="font-display font-extrabold text-lg text-ink">{activeTranscript.title}</h3>
                <p className="text-xs text-stone-500">Language: {(VOICE_LANGS[activeTranscript.farmer.lang] || VOICE_LANGS.en).native} · {activeTranscript.isPreview ? 'Draft Preview (no call triggered yet)' : 'Dispatched Call Script'}</p>
              </div>
              <button onClick={() => { speech.stop(); setActiveTranscript(null); }} className="h-8 w-8 grid place-items-center rounded-lg hover:bg-stone-100"><Icon n="x" size={18} /></button>
            </div>
            <div className="rounded-xl bg-stone-50 border border-stone-200 p-4 text-sm text-ink leading-relaxed whitespace-pre-wrap">{activeTranscript.script}</div>
            <div className="flex items-center justify-between gap-3 mt-4">
              <button onClick={() => {
                if (speech.speaking && speech.speakingId === 'modal-call') speech.stop();
                else speech.speak(activeTranscript.script, activeTranscript.farmer.lang || 'en', { id: 'modal-call', onWarn: (m: string) => toast(m) });
              }} className="inline-flex items-center gap-2 rounded-xl bg-forest text-white px-4 py-2 text-sm font-bold hover:bg-green-800">
                <Icon n={speech.speaking && speech.speakingId === 'modal-call' ? 'stop' : 'volume'} size={16} />
                {speech.speaking && speech.speakingId === 'modal-call' ? t('Stop Audio') : t('Listen to AI Call')}
              </button>
              <button onClick={() => { speech.stop(); setActiveTranscript(null); }} className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700">{t('Close')}</button>
            </div>
          </Card>
        </div>
      )}

      {/* Live Incoming Farmer Call Modal */}
      {incomingCallData && (
        <InboundCallModal incoming={incomingCallData} onClose={() => setIncomingCallData(null)} onSaveLog={addInboundLog} />
      )}

      {/* Live Interactive Demo Call Modal */}
      {demoCallData && (
        <DemoCallModal call={demoCallData} onClose={() => setDemoCallData(null)} speech={speech} toast={toast} />
      )}

      {/* View Farmer ID Card Modal */}
      {viewCardFarmer && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setViewCardFarmer(null)} />
          <div className="relative w-full max-w-sm page-in">
            <FarmerIDCard farmer={viewCardFarmer} />
            <button onClick={() => setViewCardFarmer(null)} className="mt-3 w-full rounded-xl bg-white py-2.5 text-sm font-bold text-ink shadow-lg">{t('Close Card')}</button>
          </div>
        </div>
      )}

      {/* Add Scheme Modal */}
      {showAddScheme && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setShowAddScheme(false)} />
          <Card className="relative w-full max-w-lg p-6 page-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-extrabold text-lg text-ink">{t('Add Government Scheme')}</h3>
              <button onClick={() => setShowAddScheme(false)} className="h-8 w-8 grid place-items-center rounded-lg hover:bg-stone-100"><Icon n="x" size={18} /></button>
            </div>
            <form onSubmit={handleAddScheme} className="space-y-3">
              <Field id="schname" label={profile.lang === 'ta' ? 'திட்டப் பெயர் *' : 'Scheme Name *'}><input id="schname" className={selCls} value={sForm.name} onChange={e => setSForm({ ...sForm, name: e.target.value })} placeholder="e.g. Rain Relief Compensation Scheme" /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field id="schshort" label={profile.lang === 'ta' ? 'சுருக்கப் பெயர்' : 'Short Label'}><input id="schshort" className={selCls} value={sForm.short} onChange={e => setSForm({ ...sForm, short: e.target.value })} placeholder="Rain Relief" /></Field>
                <Field id="schcat" label={profile.lang === 'ta' ? 'வகை' : 'Category'}><input id="schcat" className={selCls} value={sForm.category} onChange={e => setSForm({ ...sForm, category: e.target.value })} /></Field>
              </div>
              <Field id="schben" label={profile.lang === 'ta' ? 'வழங்கப்படும் பயன் *' : 'Benefit Offered *'}><input id="schben" className={selCls} value={sForm.benefit} onChange={e => setSForm({ ...sForm, benefit: e.target.value })} placeholder="₹15,000 per hectare relief subsidy" /></Field>
              <Field id="schdocs" label={profile.lang === 'ta' ? 'தேவையான ஆவணங்கள்' : 'Required Documents (comma separated)'}><input id="schdocs" className={selCls} value={sForm.docs} onChange={e => setSForm({ ...sForm, docs: e.target.value })} /></Field>
              <Field id="schsteps" label={profile.lang === 'ta' ? 'விண்ணப்பிக்கும் படிகள்' : 'How to Apply Steps (one per line)'}><textarea id="schsteps" rows={3} className={selCls} value={sForm.steps} onChange={e => setSForm({ ...sForm, steps: e.target.value })} /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field id="schhelp" label={t('Helpline')}><input id="schhelp" className={selCls} value={sForm.helpline} onChange={e => setSForm({ ...sForm, helpline: e.target.value })} /></Field>
                <Field id="schport" label={t('Portal')}><input id="schport" className={selCls} value={sForm.portal} onChange={e => setSForm({ ...sForm, portal: e.target.value })} /></Field>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddScheme(false)} className="rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold">{t('Cancel')}</button>
                <button className="rounded-xl bg-forest text-white px-5 py-2 text-sm font-bold hover:bg-green-800">{t('Add & Select Scheme')}</button>
              </div>
            </form>
          </Card>
        </div>
      )}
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
      <Header title={t('Farm Settings')} sub={t('Saved in this browser only')} />
      <Card className="p-5 sm:p-6">
        <form onSubmit={e => { e.preventDefault(); setProfile({ ...d, name: d.name.trim() || 'Farmer' }); toast(profile.lang === 'ta' ? 'பண்ணை விவரம் சேமிக்கப்பட்டது' : 'Farm profile saved'); }} className="grid gap-4 sm:grid-cols-2">
          <Field id="sname" label={t('Farmer name')}><input id="sname" className={selCls} value={d.name} onChange={e => up('name', e.target.value)} /></Field>
          <Field id="sloc" label={t('Farm location')}><input id="sloc" list="loclist" className={selCls} value={d.location} onChange={e => up('location', e.target.value)} /></Field>
          <Field id="slang" label={t('Preferred language')}><select id="slang" className={selCls} value={d.lang} onChange={e => up('lang', e.target.value)}><option value="en">English</option><option value="ta">தமிழ்</option></select></Field>
          <Field id="scrop" label={t('Primary crop')}><select id="scrop" className={selCls} value={d.crop} onChange={e => up('crop', e.target.value)}>{CROPS.map(c => <option key={c} value={c}>{t(c)}</option>)}</select></Field>
          <Field id="ssize" label={t('Farm size (optional)')}><input id="ssize" className={selCls} placeholder={t('e.g. 2.5 acres')} value={d.size} onChange={e => up('size', e.target.value)} /></Field>
          <Field id="sstage" label={t('Growth stage')}><select id="sstage" className={selCls} value={d.stage} onChange={e => up('stage', e.target.value)}>{STAGES.map(c => <option key={c} value={c}>{t(c)}</option>)}</select></Field>
          <div className="sm:col-span-2 flex flex-wrap gap-3 pt-1">
            <button className="rounded-xl bg-forest text-white font-semibold px-6 py-2.5 hover:bg-green-800 flex items-center gap-2"><Icon n="check" size={18} />{t('Save')}</button>
            <button type="button" onClick={() => { resetAll(); setD(DEFAULT_PROFILE); }} className="rounded-xl border border-stone-300 text-stone-700 font-semibold px-4 py-2.5 hover:bg-stone-50 flex items-center gap-2"><Icon n="reset" size={16} />{t('Reset demo data')}</button>
          </div>
        </form>
      </Card>
      <Card className="p-5 text-sm text-stone-600"><h3 className="font-display font-bold text-ink mb-1">{t('About this prototype')}</h3><p>{t('ClimateCrop AI uses sample weather and a transparent rule-based risk model. Nothing here is a live forecast or professionally verified advice. Tamil translation covers the whole app and regional voice replies.')}</p></Card>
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
          <div><h2 className="font-display font-extrabold text-lg text-ink">{t('Notifications')}</h2><p className="text-xs text-stone-500">{unread} {t('unread')} · <DemoTag label={t('Sample alerts')} /></p></div>
          <button onClick={closeAlerts} aria-label={t('Close')} className="h-9 w-9 grid place-items-center rounded-lg hover:bg-stone-100"><Icon n="x" size={20} /></button>
        </div>
        <div className="px-5 py-3 flex flex-wrap gap-2 items-center">
          {[[-1, t('All')], [3, t('Severe')], [2, t('High')], [1, t('Moderate')], [0, t('Low')]].map(([k, l]: any) => <button key={k} onClick={() => setF(k)} className={'rounded-full px-3 py-1 text-xs font-semibold border transition ' + (f === k ? 'bg-forest text-white border-forest' : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-50')}>{l}</button>)}
          <button onClick={markAll} className="ml-auto text-xs font-semibold text-forest hover:underline">{t('Mark all read')}</button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3">
          {list.length === 0 ? <Empty icon="bell" title={t('No alerts here')} hint={t('Nothing matches this filter, or all alerts have been dismissed.')} /> : list.map((a: any) => (
            <Card key={a.id} className={'p-4 ' + (a.read ? 'opacity-70' : '')} style={{ borderLeft: `4px solid ${LCOL[a.sev]}` }}>
              <div className="flex items-start gap-3">
                <span className="grid place-items-center h-9 w-9 shrink-0 rounded-lg" style={{ background: LCOL[a.sev] + '1A', color: LCOL[a.sev] }}><Icon n={a.icon} size={18} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap"><h3 className="font-semibold text-sm text-ink">{a.title}</h3><Pill level={a.sev} />{!a.read && <span className="h-2 w-2 rounded-full bg-fresh" aria-label="Unread" />}</div>
                  <p className="text-xs text-stone-500 mt-0.5">{a.when} · {t(a.crop)} · {a.location}</p>
                  <p className="text-sm text-stone-700 mt-2">{a.body}</p>
                  <p className="text-sm mt-1.5"><b className="text-ink">{t('Action:')} </b><span className="text-stone-600">{a.action}</span></p>
                  <div className="flex gap-3 mt-3 text-xs font-semibold">
                    {!a.read && <button onClick={() => markRead(a.id)} className="text-forest hover:underline">{t('Mark as read')}</button>}
                    <button onClick={() => dismiss(a.id)} className="text-stone-500 hover:text-red-600">{t('Dismiss')}</button>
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
const NAV = [
  ['dashboard', 'Dashboard', 'dashboard'],
  ['weather', 'Weather Forecast', 'sun'],
  ['risk', 'Crop Risk', 'leaf'],
  ['advisor', 'Crop Advisor', 'sparkle'],
  ['insights', 'Climate Insights', 'globe'],
  ['office', 'Farmer Office Center', 'office'],
  ['voice', 'Voice Assistant', 'mic'],
  ['farm-settings', 'Settings', 'sliders'],
];
const PAGES: any = { dashboard: Dashboard, weather: WeatherPage, risk: RiskPage, advisor: AdvisorPage, insights: InsightsPage, office: OfficeCenterPage, voice: VoicePage, 'farm-settings': SettingsPage };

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
  const [farmers, setFarmers] = useState<any[]>(() => loadRaw('cc_farmers', DEFAULT_FARMERS));
  const [schemes, setSchemes] = useState<any[]>(() => {
    const saved = loadRaw('cc_schemes', DEFAULT_SCHEMES);
    return Array.isArray(saved) ? saved.map((s: any) => {
      const def = DEFAULT_SCHEMES.find(d => d.id === s.id);
      return def ? { ...def, ...s, taName: s.taName || def.taName, taBenefit: s.taBenefit || def.taBenefit, taDocs: s.taDocs || def.taDocs, taSteps: s.taSteps || def.taSteps } : s;
    }) : DEFAULT_SCHEMES;
  });
  const [publishedBroadcast, setPublishedBroadcast] = useState<any>(() => loadRaw('cc_published', null));
  const [callLogs, setCallLogs] = useState<any[]>(() => loadRaw('cc_call_logs', []));
  const [inboundLogs, setInboundLogs] = useState<any[]>(() => loadRaw('cc_inbound_logs', []));
  const [callQueueRunning, setCallQueueRunning] = useState(false);
  const [callConfig, setCallConfig] = useState<any>({ configured: false, provider: 'none', from: '' });
  const callTimersRef = useRef<any[]>([]);
  const speech = useRegionalVoices();

  const refreshCallConfig = useCallback(async () => {
    try {
      const r = await fetch('/api/call-config');
      if (r.ok) {
        const d = await r.json();
        setCallConfig(d);
      }
    } catch (e) {
      setCallConfig({ configured: false, provider: 'none', from: '' });
    }
  }, []);

  useEffect(() => { refreshCallConfig(); }, [refreshCallConfig]);

  useEffect(() => { const x = setTimeout(() => setReady(true), 700); return () => clearTimeout(x); }, []);
  useEffect(() => { const f = () => { const h = (location.hash || '').replace('#', ''); if (PAGES[h]) setPage(h); }; window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  useEffect(() => { save('cc_profile', profile); }, [profile]);
  useEffect(() => { save('cc_alerts', alertSt); }, [alertSt]);
  useEffect(() => { save('cc_farmers', farmers); }, [farmers]);
  useEffect(() => { save('cc_schemes', schemes); }, [schemes]);
  useEffect(() => { save('cc_published', publishedBroadcast); }, [publishedBroadcast]);
  useEffect(() => { save('cc_call_logs', callLogs); }, [callLogs]);
  useEffect(() => { save('cc_inbound_logs', inboundLogs); }, [inboundLogs]);

  const refreshInboundLogs = useCallback(async () => {
    try {
      const r = await fetch('/api/inbound-calls');
      if (r.ok) {
        const d = await r.json();
        if (d && Array.isArray(d.calls) && d.calls.length > 0) {
          setInboundLogs(prev => {
            const seen = new Set(prev.map((x: any) => x.callSid || x.id));
            const fresh = d.calls.filter((x: any) => !seen.has(x.callSid || x.id)).map((x: any) => {
              const found = farmers.find((f: any) => String(f.phone).replace(/\D/g, '').slice(-10) === String(x.phone).replace(/\D/g, '').slice(-10));
              return { ...x, farmerName: found ? found.name : 'Farmer Caller', farmerId: found ? found.farmerId : 'UNREGISTERED' };
            });
            return fresh.length ? [...fresh, ...prev] : prev;
          });
        }
      }
    } catch (e) {}
  }, [farmers]);
  useEffect(() => { refreshInboundLogs(); }, [refreshInboundLogs]);

  const addInboundLog = (rec: any) => setInboundLogs(list => [rec, ...list]);
  const resolveInboundLog = async (id: string) => {
    setInboundLogs(list => list.map(x => x.id === id ? { ...x, resolved: true, status: 'Resolved' } : x));
    try { await fetch('/api/inbound-resolve', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, resolved: true }) }); } catch (e) {}
    toast('Callback marked as resolved');
  };
  const clearInboundLogs = () => { setInboundLogs([]); toast('Inbound logs cleared'); };
  useEffect(() => () => { callTimersRef.current.forEach(clearTimeout); }, []);

  const toast = useCallback((m: string) => { const id = Math.random(); setToasts(x => [...x, { id, m }]); setTimeout(() => setToasts(x => x.filter(y => y.id !== id)), 2800); }, []);
  const t = useCallback((s: any) => (s == null ? '' : profile.lang === 'ta' ? (TA[s] || s) : s), [profile.lang]);
  const patch = (p: any) => setProfileRaw((x: any) => ({ ...x, ...p }));
  const go = (p: string) => { setPage(p); setNav(false); try { location.hash = p; } catch (e) {} window.scrollTo({ top: 0 }); };
  const w = useMemo(() => getWeather(profile.location), [profile.location]);
  const risk = useMemo(() => computeRisk(w, profile.crop, profile.stage), [w, profile.crop, profile.stage]);
  const alerts = useMemo(() => ALERT_T.filter(a => !alertSt.dismissed.includes(a.id)).map(a => ({
    ...a,
    enTitle: a.title,
    taTitle: a.taTitle || a.title,
    enAction: a.action,
    taAction: a.taAction || a.action,
    enBody: a.text(w),
    taBody: a.taText ? a.taText(w) : a.text(w),
    title: profile.lang === 'ta' && a.taTitle ? a.taTitle : a.title,
    action: profile.lang === 'ta' && a.taAction ? a.taAction : a.action,
    read: alertSt.read.includes(a.id),
    crop: a.crop || profile.crop,
    location: locLabel(profile.location.split(',')[0], profile.lang),
    when: `${dayName(a.d, profile.lang)} ${dateNum(a.d)}, ${a.time}`,
    body: profile.lang === 'ta' && a.taText ? a.taText(w) : a.text(w),
  })), [alertSt, profile.crop, profile.location, profile.lang, w]);
  const unread = alerts.filter((a: any) => !a.read).length;
  const markRead = (id: string) => setAlertSt((s: any) => ({ ...s, read: [...new Set([...s.read, id])] }));
  const dismiss = (id: string) => { setAlertSt((s: any) => ({ ...s, dismissed: [...s.dismissed, id] })); toast('Alert dismissed'); };
  const markAll = () => { setAlertSt((s: any) => ({ ...s, read: ALERT_T.map(a => a.id) })); toast('All alerts marked as read'); };
  const addFarmer = (f: any) => setFarmers(list => [f, ...list]);
  const updateFarmer = (f: any) => setFarmers(list => list.map(x => x.id === f.id ? f : x));
  const removeFarmer = (id: string) => setFarmers(list => list.filter(x => x.id !== id));
  const addScheme = (sc: any) => setSchemes(list => [sc, ...list]);

  const replayCallLog = useCallback((log: any) => {
    speech.speak(log.script, log.lang || 'en', {
      id: log.id,
      onWarn: (msg: string) => toast(msg),
    });
  }, [speech, toast]);

  const publishBroadcast = useCallback(async ({ alerts: pubAlerts, schemes: pubSchemes, targetFarmers, targetDistrict, allowSimFallback = false, customScript = '', useCustomScript = false, callLangOverride = '', repeatCount = 2 }: any) => {
    const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    const batchId = 'PUB-' + Date.now().toString().slice(-5);
    setPublishedBroadcast({
      id: batchId,
      publishedAt: nowStr,
      targetDistrict,
      alerts: pubAlerts,
      schemes: pubSchemes,
      farmerCount: targetFarmers.length,
    });
    const newLogs = targetFarmers.map((f: any, idx: number) => {
      const effectiveLang = callLangOverride || f.lang || 'ta';
      const scriptText = useCustomScript && customScript.trim()
        ? applyCallTemplate(customScript, f, pubAlerts, pubSchemes)
        : buildCallScript({ ...f, lang: effectiveLang }, pubAlerts, pubSchemes);
      return {
        id: `${batchId}-${idx}-${f.id}`,
        batchId,
        time: nowStr,
        farmerName: f.name,
        farmerId: f.farmerId,
        phone: String(f.phone || '').replace(/\D/g, '').slice(-10),
        district: f.district,
        village: f.village,
        lang: effectiveLang,
        alertTitle: pubAlerts[0]?.title || 'Government Schemes Notice',
        schemeNames: pubSchemes.map((s: any) => s.short),
        script: scriptText,
        status: 'Sending…',
        mode: 'pending',
        callSid: '',
        error: '',
      };
    });
    setCallLogs(prev => [...newLogs, ...prev]);
    setCallQueueRunning(true);

    // Cancel any previous pending simulation timers
    callTimersRef.current.forEach(clearTimeout);
    callTimersRef.current = [];

    const patchLog = (callId: string, patchObj: any) => {
      setCallLogs(prev => prev.map(item => item.id === callId ? { ...item, ...patchObj } : item));
    };

    // 1. Try REAL mobile phone calling via server.js (/api/publish-calls)
    try {
      const resp = await fetch('/api/publish-calls', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batchId,
          repeatCount,
          calls: newLogs.map((l: any) => ({
            logId: l.id,
            farmerId: l.farmerId,
            name: l.farmerName,
            phone: l.phone,
            lang: l.lang,
            langOverride: callLangOverride,
            script: l.script,
          })),
        }),
      });
      const data = await resp.json().catch(() => null);
      if (resp.ok && data && data.configured) {
        setCallConfig((prev: any) => ({ ...prev, configured: true, provider: 'exotel' }));
        const callSids: { logId: string; sid: string }[] = [];
        for (const r of (data.results || [])) {
          patchLog(r.logId, {
            status: r.status || (r.ok ? 'queued' : 'Failed'),
            mode: 'exotel',
            callSid: r.callSid || '',
            error: r.error || '',
          });
          if (r.ok && r.callSid) {
            callSids.push({ logId: r.logId, sid: r.callSid });
          }
        }
        toast(`Live calls placed to ${data.dispatched}/${data.total} mobile number(s) via EXOTEL!`);

        // Poll Exotel call status so UI reflects real ringing / completed status
        if (callSids.length > 0) {
          const terminal = new Set(['completed', 'failed', 'busy', 'no-answer', 'canceled']);
          let tries = 0;
          const poll = () => {
            tries++;
            if (tries > 20 || callSids.length === 0) { setCallQueueRunning(false); return; }
            Promise.all(callSids.map(async (item) => {
              try {
                const sr = await fetch(`/api/call-status?sid=${encodeURIComponent(item.sid)}`);
                const sd = await sr.json();
                if (sd && sd.ok && sd.status) {
                  patchLog(item.logId, { status: sd.status });
                  return terminal.has(sd.status);
                }
              } catch (e) {}
              return false;
            })).then((doneFlags) => {
              const allDone = doneFlags.every(Boolean);
              if (allDone) { setCallQueueRunning(false); toast('Live call statuses updated!'); }
              else callTimersRef.current.push(setTimeout(poll, 4000));
            });
          };
          callTimersRef.current.push(setTimeout(poll, 3000));
        } else {
          setCallQueueRunning(false);
        }
        return;
      }
    } catch (e) {
      // Server offline or unreachable; fall through to honest notice below
    }

    // 2. Real telephony is NOT configured yet
    if (!allowSimFallback) {
      newLogs.forEach((l: any) => patchLog(l.id, {
        status: 'Not Configured',
        mode: 'not_configured',
        error: 'Exotel not configured yet: click "Configure Exotel" in Step 4 of Farmer Office Center (or add keys to .env) and retry.',
      }));
      setCallQueueRunning(false);
      toast('Exotel not configured — enter your Exotel keys in Step 4 to place real calls');
      return;
    }

    // 3. Clearly labeled browser-only audio preview fallback
    toast('Telephony API not configured — running browser audio preview only (no real phone dialed)');
    newLogs.forEach((l: any) => patchLog(l.id, { status: 'Queued', mode: 'simulated' }));
    const stages = ['Ringing', 'Connected', 'Explaining Alert', 'Explaining Schemes', 'Completed'];
    newLogs.forEach((log: any, idx: number) => {
      const baseDelay = idx * 4500;
      stages.forEach((st, si) => {
        callTimersRef.current.push(setTimeout(() => {
          patchLog(log.id, { status: st });
          if (idx === 0 && si === 1) {
            speech.speak(log.script, log.lang || 'ta', {
              id: log.id,
              onWarn: (msg: string) => toast(msg),
            });
          }
          if (idx === newLogs.length - 1 && si === stages.length - 1) {
            setCallQueueRunning(false);
            toast('Browser audio preview completed. Add .env keys for real mobile calls.');
          }
        }, baseDelay + (si + 1) * 850));
      });
    });
  }, [speech, toast]);

  const unpublishBroadcast = () => {
    callTimersRef.current.forEach(clearTimeout);
    callTimersRef.current = [];
    setCallQueueRunning(false);
    speech.stop();
    setPublishedBroadcast(null);
    toast('Broadcast unpublished — returned to Draft mode');
  };
  const clearCallLogs = () => { speech.stop(); setCallLogs([]); toast('Call logs cleared'); };

  const resetAll = () => {
    callTimersRef.current.forEach(clearTimeout);
    callTimersRef.current = [];
    setCallQueueRunning(false);
    speech.stop();
    setProfileRaw(DEFAULT_PROFILE);
    setAlertSt({ read: [], dismissed: [] });
    setFarmers(DEFAULT_FARMERS);
    setSchemes(DEFAULT_SCHEMES);
    setPublishedBroadcast(null);
    setCallLogs([]);
    toast('Demo data reset');
  };
  const ctx = {
    profile, patch, setProfile: setProfileRaw, t, w, risk, go, toast,
    alerts, alertsOpen, openAlerts: () => setAlertsOpen(true), closeAlerts: () => setAlertsOpen(false), markRead, dismiss, markAll, resetAll,
    speech, farmers, addFarmer, updateFarmer, removeFarmer, schemes, addScheme,
    publishedBroadcast, publishBroadcast, unpublishBroadcast,
    callLogs, callQueueRunning, replayCallLog, clearCallLogs,
    inboundLogs, addInboundLog, resolveInboundLog, clearInboundLogs, refreshInboundLogs,
    callConfig, refreshCallConfig,
  };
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
                <Icon n={ic} size={19} /><span className="truncate flex-1 text-left">{t(label)}</span>
                {id === 'office' && !publishedBroadcast && <span className={'rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase ' + (page === id ? 'bg-white/25 text-white' : 'bg-amber-100 text-amber-800')}>{t('Admin')}</span>}
                {id === 'office' && publishedBroadcast && <span className={'h-2 w-2 rounded-full ' + (page === id ? 'bg-amber-300' : 'bg-emerald-500')} aria-label="Published" />}
              </button>
            ))}
          </nav>
          <div className="p-4 m-3 rounded-2xl bg-green-50">
            <button onClick={() => go('farm-settings')} className="flex items-center gap-3 w-full text-left">
              <span className="grid place-items-center h-10 w-10 rounded-full bg-forest text-white font-display font-bold">{(profile.name || 'F').charAt(0).toUpperCase()}</span>
              <span className="min-w-0"><span className="block text-sm font-bold text-ink truncate">{profile.name === 'Farmer' ? t('Farmer') : profile.name}</span><span className="block text-xs text-stone-500 truncate">{t(profile.crop)} · {locLabel(profile.location.split(',')[0], profile.lang)}</span></span>
            </button>
            <p className="text-[10px] text-stone-500 mt-3 leading-snug">{t('From Weather Warnings to Smarter Crop Decisions.')}</p>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <header className="sticky z-30 bg-cream/90 backdrop-blur border-b border-stone-200/60" style={{ top: 'env(safe-area-inset-top, 0px)' }}>
            <div className="gutter py-3 flex items-center gap-2 sm:gap-3 max-w-[1280px] mx-auto">
              <button onClick={() => setNav(true)} className="lg:hidden h-10 w-10 grid place-items-center rounded-xl bg-white border border-stone-200" aria-label="Open menu"><Icon n="menu" size={20} /></button>
              <div className="hidden sm:block lg:hidden"><Logo /></div>
              <div className="hidden md:flex lg:flex items-center gap-1.5 rounded-xl bg-white border border-stone-200 px-3 py-2 text-sm font-semibold text-ink min-w-0"><Icon n="pin" size={15} className="text-forest shrink-0" /><span className="truncate">{locLabel(profile.location, profile.lang)}</span></div>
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
