const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 8080);
const ROOT = __dirname;
const ENV_PATH = path.join(ROOT, '.env');

// In-memory store for dynamic edited call messages (used by Exotel Greeting/ExoML webhook)
const MESSAGE_STORE = new Map();
const MAX_MESSAGES = 500;

// In-memory store for inbound calls received via Exotel ExoPhone webhook
const INBOUND_LOGS = [];
const MAX_INBOUND = 200;

function recordInboundCall(entry) {
  const existing = INBOUND_LOGS.find((x) => entry.callSid && x.callSid === entry.callSid);
  if (existing) {
    Object.assign(existing, entry, { updatedAt: new Date().toISOString() });
    return existing;
  }
  const rec = {
    id: 'INB-' + crypto.randomBytes(4).toString('hex').toUpperCase(),
    time: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    resolved: false,
    mode: 'exotel-inbound',
    ...entry,
  };
  INBOUND_LOGS.unshift(rec);
  if (INBOUND_LOGS.length > MAX_INBOUND) INBOUND_LOGS.pop();
  return rec;
}

function readRawBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 512 * 1024) req.destroy();
    });
    req.on('end', () => resolve(raw));
    req.on('error', () => resolve(''));
  });
}

function storeCallMessage(entry) {
  const id = crypto.randomBytes(8).toString('hex');
  if (MESSAGE_STORE.size >= MAX_MESSAGES) {
    const oldest = MESSAGE_STORE.keys().next().value;
    if (oldest) MESSAGE_STORE.delete(oldest);
  }
  MESSAGE_STORE.set(id, { ...entry, createdAt: Date.now() });
  return id;
}

// Load local .env file (can be refreshed safely after saving Exotel config)
function loadDotEnv(override = false) {
  if (!fs.existsSync(ENV_PATH)) return;
  try {
    const lines = fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/);
    for (const raw of lines) {
      const line = raw.trim();
      if (!line || line.startsWith('#')) continue;
      const eq = line.indexOf('=');
      if (eq < 1) continue;
      const key = line.slice(0, eq).trim();
      const val = line.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
      if (override || !(key in process.env)) process.env[key] = val;
    }
  } catch (e) {
    console.warn('Could not read .env:', e.message);
  }
}
loadDotEnv();

function saveExotelEnv(updates) {
  const existingLines = fs.existsSync(ENV_PATH) ? fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/) : [];
  const seen = new Set();
  const out = existingLines.map((line) => {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=/);
    if (m && Object.prototype.hasOwnProperty.call(updates, m[1])) {
      seen.add(m[1]);
      return `${m[1]}=${updates[m[1]]}`;
    }
    return line;
  });
  for (const [k, v] of Object.entries(updates)) {
    if (!seen.has(k)) out.push(`${k}=${v}`);
  }
  fs.writeFileSync(ENV_PATH, out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n', 'utf8');
  for (const [k, v] of Object.entries(updates)) process.env[k] = v;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.tsx': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.md': 'text/markdown; charset=utf-8',
};

const EXOTEL_LANG_MAP = {
  en: 'en-IN',
  ta: 'ta-IN',
  hi: 'hi-IN',
  te: 'te-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
};

function getExotelConfig() {
  const sid = (process.env.EXOTEL_ACCOUNT_SID || '').trim();
  const apiKey = (process.env.EXOTEL_API_KEY || '').trim();
  const apiToken = (process.env.EXOTEL_API_TOKEN || '').trim();
  const callerId = (process.env.EXOTEL_CALLER_ID || '').trim();
  const subdomain = (process.env.EXOTEL_SUBDOMAIN || 'api.in.exotel.com').trim().replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const appUrl = (process.env.EXOTEL_APP_URL || '').trim();
  const publicBaseUrl = (process.env.PUBLIC_BASE_URL || '').trim().replace(/\/+$/, '');
  const configured = Boolean(sid && apiKey && apiToken && callerId);
  return {
    configured,
    provider: configured ? 'exotel' : 'none',
    sid,
    apiKey,
    apiToken,
    callerId,
    from: callerId,
    subdomain,
    appUrl,
    publicBaseUrl,
  };
}

function normalizeIndianPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  const last10 = digits.length >= 10 ? digits.slice(-10) : digits;
  if (!/^[6-9]\d{9}$/.test(last10)) return null;
  return { local10: last10, e164: '+91' + last10, exotelTo: '0' + last10 };
}

function xmlEscape(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatExotelError(status, message, subdomain) {
  const msg = message || `Exotel HTTP ${status}`;
  if (status === 401 || status === 403) {
    return `Exotel Auth Error (${status}): Check your EXOTEL_API_KEY, EXOTEL_API_TOKEN, EXOTEL_ACCOUNT_SID, and API Subdomain (${subdomain} vs api.exotel.com). (${msg})`;
  }
  if (/callerid|exophone|virtual/i.test(msg)) {
    return `Invalid ExoPhone / Caller ID: Use your active Exotel virtual number (e.g. 0444xxxxxxx or 0804xxxxxxx). (${msg})`;
  }
  if (/url|applet|flow/i.test(msg)) {
    return `Missing/Invalid Exotel Flow URL: Provide EXOTEL_APP_URL (from Exotel App Bazaar) or set PUBLIC_BASE_URL for dynamic greeting audio. (${msg})`;
  }
  if (/dnd|ndnc|trai/i.test(msg)) {
    return `Exotel DND/TRAI Block: Use CallType "trans" with an approved transactional template/flow in Exotel. (${msg})`;
  }
  return `Exotel Error (${status}): ${msg}`;
}

function httpsFormPost(options, formObj, authHeader) {
  return new Promise((resolve, reject) => {
    const body = new URLSearchParams(formObj).toString();
    const req = https.request({
      ...options,
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(body),
        Authorization: authHeader,
      },
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try { resolve({ status: res.statusCode || 0, json: JSON.parse(data), raw: data }); }
        catch (e) { resolve({ status: res.statusCode || 0, json: null, raw: data }); }
      });
    });
    req.on('error', reject);
    req.setTimeout(15000, () => { req.destroy(new Error('Exotel request timed out')); });
    req.write(body);
    req.end();
  });
}

function httpsGetJson(options, authHeader) {
  return new Promise((resolve, reject) => {
    const req = https.request({
      ...options,
      method: 'GET',
      headers: { Authorization: authHeader },
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try { resolve({ status: res.statusCode || 0, json: JSON.parse(data), raw: data }); }
        catch (e) { resolve({ status: res.statusCode || 0, json: null, raw: data }); }
      });
    });
    req.on('error', reject);
    req.setTimeout(10000, () => { req.destroy(new Error('Exotel request timed out')); });
    req.end();
  });
}

function exotelAuthHeader(cfg) {
  return 'Basic ' + Buffer.from(`${cfg.apiKey}:${cfg.apiToken}`).toString('base64');
}

async function verifyExotelAccount(cfg) {
  const auth = exotelAuthHeader(cfg);
  const resp = await httpsGetJson(
    { hostname: cfg.subdomain, path: `/v1/Accounts/${encodeURIComponent(cfg.sid)}/Calls.json?PageSize=1` },
    auth
  );
  if (resp.status >= 200 && resp.status < 300) {
    return { ok: true };
  }
  const msg = resp.json?.RestException?.Message || resp.json?.message || `HTTP ${resp.status}`;
  return { ok: false, error: formatExotelError(resp.status, msg, cfg.subdomain) };
}

async function placeExotelCall(cfg, farmer, script, opts = {}) {
  const phone = normalizeIndianPhone(farmer.phone);
  if (!phone) {
    return {
      ok: false,
      farmerId: farmer.farmerId,
      phone: farmer.phone,
      status: 'Failed',
      mode: 'exotel',
      error: `Invalid Indian mobile number: ${farmer.phone} (expected 10 digits starting with 6–9).`,
    };
  }

  const lang = opts.langOverride || farmer.lang || 'ta';
  const repeatCount = Number(opts.repeatCount) === 1 ? 1 : 2;
  const msgId = storeCallMessage({
    farmerId: farmer.farmerId,
    name: farmer.name || 'Farmer',
    phone: phone.local10,
    lang,
    repeatCount,
    script: String(script || '').trim(),
  });

  // Choose Exotel Flow URL: prefer dynamic greeting URL when PUBLIC_BASE_URL is set, otherwise EXOTEL_APP_URL
  const dynamicUrl = cfg.publicBaseUrl ? `${cfg.publicBaseUrl}/api/exotel-greeting?id=${msgId}` : '';
  const flowUrl = cfg.appUrl || dynamicUrl;

  if (!flowUrl) {
    return {
      ok: false,
      farmerId: farmer.farmerId,
      phone: phone.local10,
      e164: phone.e164,
      status: 'Failed',
      mode: 'exotel',
      error: 'Exotel requires a Flow/App URL (EXOTEL_APP_URL from Exotel App Bazaar) or a PUBLIC_BASE_URL (e.g. ngrok) to speak your edited message.',
    };
  }

  const payload = {
    From: phone.exotelTo,
    CallerId: cfg.callerId,
    CallType: 'trans',
    Url: flowUrl,
    CustomField: JSON.stringify({ msgId, farmerId: farmer.farmerId, lang, repeatCount }),
  };

  const resp = await httpsFormPost(
    { hostname: cfg.subdomain, path: `/v1/Accounts/${encodeURIComponent(cfg.sid)}/Calls/connect.json` },
    payload,
    exotelAuthHeader(cfg)
  );
  const callObj = resp.json?.Call;
  if (resp.status >= 200 && resp.status < 300 && callObj?.Sid) {
    return {
      ok: true,
      farmerId: farmer.farmerId,
      phone: phone.local10,
      e164: phone.e164,
      callSid: callObj.Sid,
      status: callObj.Status || 'queued',
      mode: 'exotel',
      msgId,
      greetingUrl: dynamicUrl || '',
    };
  }
  const errMsg = resp.json?.RestException?.Message || resp.json?.message || `HTTP ${resp.status}`;
  return {
    ok: false,
    farmerId: farmer.farmerId,
    phone: phone.local10,
    e164: phone.e164,
    status: 'Failed',
    mode: 'exotel',
    error: formatExotelError(resp.status, errMsg, cfg.subdomain),
  };
}

function isLoopback(req) {
  const addr = (req.socket && req.socket.remoteAddress) || '';
  return addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) { req.destroy(); reject(new Error('Body too large')); }
    });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch (e) { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

http.createServer(async (req, res) => {
  const fullUrl = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const urlPath = decodeURIComponent(fullUrl.pathname);

  // Exotel Inbound Call Webhook (point your ExoPhone / App Bazaar Passthru or Greeting URL here)
  if (urlPath === '/api/exotel-inbound' && (req.method === 'GET' || req.method === 'POST')) {
    const params = Object.fromEntries(fullUrl.searchParams.entries());
    if (req.method === 'POST') {
      const raw = await readRawBody(req);
      try {
        if (raw.trim().startsWith('{')) Object.assign(params, JSON.parse(raw));
        else for (const [k, v] of new URLSearchParams(raw).entries()) params[k] = v;
      } catch (e) {}
    }
    const callSid = String(params.CallSid || params.call_sid || '').trim();
    const rawFrom = String(params.CallFrom || params.From || params.caller || '').trim();
    const norm = normalizeIndianPhone(rawFrom);
    const digits = String(params.digits || params.Digits || '').replace(/\D/g, '').trim();
    const lang = EXOTEL_LANG_MAP[params.lang] ? params.lang : 'ta';
    const langCode = EXOTEL_LANG_MAP[lang] || 'ta-IN';

    const topicMap = {
      '1': 'Weather & Rain Alert',
      '2': 'Crop Risk & Protection',
      '3': 'Government Schemes & How to Apply',
      '4': 'Officer Callback Request',
    };
    const callbackRequested = digits === '4';
    recordInboundCall({
      callSid: callSid || ('EXO-' + Date.now()),
      phone: norm ? norm.local10 : rawFrom,
      to: String(params.CallTo || params.To || ''),
      status: callbackRequested ? 'Callback Requested' : (params.CallStatus || 'Received'),
      digits,
      topic: topicMap[digits] || 'Helpline Menu',
      callbackRequested,
      lang,
    });

    const taReplies = {
      '': 'வணக்கம். ClimateCrop AI விவசாயிகள் உதவி மையத்திற்கு வரவேற்கிறோம். மழை மற்றும் வானிலை எச்சரிக்கைக்கு 1 அழுத்தவும். பயிர் பாதுகாப்பு ஆலோசனைக்கு 2 அழுத்தவும். அரசு திட்டங்கள் மற்றும் விண்ணப்பிக்கும் முறைக்கு 3 அழுத்தவும். விவசாய அதிகாரியின் திரும்ப அழைப்பிற்கு 4 அழுத்தவும்.',
      '1': 'வானிலை எச்சரிக்கை: அடுத்த சில நாட்களில் கனமழை பெய்ய வாய்ப்புள்ளது. மருந்து தெளிப்பதைத் தவிர்த்து, வடிகால் வாய்க்கால்களைச் சுத்தம் செய்யுங்கள்.',
      '2': 'பயிர் பாதுகாப்பு: தாழ்வான வயல்களில் நீர் தேங்காமல் பாதுகாக்கவும். அதிகாலை அல்லது மாலை 5 மணிக்குப் பிறகு பாசனம் செய்யுங்கள்.',
      '3': 'அரசு திட்டங்கள்: பிஎம்-கிசான் ஆண்டுக்கு 6000 ரூபாய், மற்றும் பயிர் காப்பீடு திட்டம் உள்ளது. உங்கள் விவசாயி அடையாள அட்டை, ஆதார், வங்கி பாஸ்புக் உடன் அருகிலுள்ள விவசாயிகள் அலுவலக மையத்தில் விண்ணப்பிக்கவும். உதவி எண் 1800 180 1551.',
      '4': 'உங்கள் திரும்ப அழைப்பு கோரிக்கை பதிவு செய்யப்பட்டது. எங்கள் விவசாய அதிகாரி விரைவில் உங்கள் எண்ணிற்குத் தொடர்பு கொள்வார். நன்றி.',
    };
    const replyText = taReplies[digits] || taReplies[''];
    const format = String(params.format || 'xml').toLowerCase();
    if (format === 'text') {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(replyText);
    }
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<Response>\n  <Say language="${langCode}">${xmlEscape(replyText)}</Say>\n</Response>`;
    res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(xml);
  }

  // List received Exotel inbound calls
  if (urlPath === '/api/inbound-calls' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true, calls: INBOUND_LOGS });
  }

  // Mark inbound callback request as resolved
  if (urlPath === '/api/inbound-resolve' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req);
      const item = INBOUND_LOGS.find((x) => x.id === body.id);
      if (!item) return sendJson(res, 404, { ok: false, error: 'Inbound call not found.' });
      item.resolved = Boolean(body.resolved !== false);
      if (item.resolved) item.status = 'Resolved';
      return sendJson(res, 200, { ok: true, call: item });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // Exotel Greeting / ExoML webhook (serves the exact edited script for dynamic voice playback)
  if (urlPath === '/api/exotel-greeting' && (req.method === 'GET' || req.method === 'POST')) {
    const id = (fullUrl.searchParams.get('id') || '').trim();
    const format = (fullUrl.searchParams.get('format') || 'xml').toLowerCase();
    const entry = MESSAGE_STORE.get(id);
    const text = entry
      ? entry.script
      : 'Hello from ClimateCrop AI Farmer Office Center. Please check your dashboard for the latest weather alert and government schemes.';
    const repeatCount = entry?.repeatCount === 1 ? 1 : 2;
    const langCode = EXOTEL_LANG_MAP[entry?.lang] || 'en-IN';
    if (format === 'text') {
      res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(repeatCount === 2 ? `${text} ... ${text}` : text);
    }
    const safeText = xmlEscape(text);
    const blocks = [];
    for (let i = 0; i < repeatCount; i++) {
      blocks.push(`  <Say language="${langCode}">${safeText}</Say>`);
      if (i < repeatCount - 1) blocks.push('  <Pause length="1"/>');
    }
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<Response>\n${blocks.join('\n')}\n</Response>`;
    res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'no-store' });
    return res.end(xml);
  }

  // Get Exotel config status (never exposes API key/token)
  if (urlPath === '/api/call-config' && req.method === 'GET') {
    loadDotEnv(true);
    const cfg = getExotelConfig();
    const out = {
      configured: cfg.configured,
      provider: cfg.provider,
      from: cfg.callerId ? cfg.callerId.replace(/(\d{2,3})\d+(\d{2})/, '$1******$2') : '',
      subdomain: cfg.subdomain,
      hasAppUrl: Boolean(cfg.appUrl),
      hasPublicUrl: Boolean(cfg.publicBaseUrl),
      envExists: fs.existsSync(ENV_PATH),
      message: cfg.configured
        ? `Live Exotel calling active (${cfg.subdomain}${cfg.appUrl ? ' · Flow URL ready' : cfg.publicBaseUrl ? ' · Dynamic greeting URL ready' : ' · Add EXOTEL_APP_URL or PUBLIC_BASE_URL'}).`
        : 'Exotel credentials not found yet. Enter your Exotel Account SID, API Key, API Token & ExoPhone below (or add them to .env) to place real mobile calls.',
    };
    if (cfg.configured && fullUrl.searchParams.get('verify') === '1') {
      try {
        const acct = await verifyExotelAccount(cfg);
        out.verified = acct.ok;
        out.accountError = acct.ok ? '' : acct.error;
      } catch (e) {
        out.verified = false;
        out.accountError = e.message;
      }
    }
    return sendJson(res, 200, out);
  }

  // Save & verify Exotel credentials locally into .env (localhost-only)
  if (urlPath === '/api/exotel-config' && req.method === 'POST') {
    if (!isLoopback(req)) return sendJson(res, 403, { ok: false, error: 'Only allowed from localhost.' });
    try {
      const body = await readJsonBody(req);
      const sid = String(body.sid || '').trim();
      const apiKey = String(body.apiKey || '').trim();
      const apiToken = String(body.apiToken || '').trim();
      const callerId = String(body.callerId || '').replace(/[\s()-]/g, '').trim();
      const subdomain = String(body.subdomain || 'api.in.exotel.com').trim().replace(/^https?:\/\//, '').replace(/\/+$/, '');
      const appUrl = String(body.appUrl || '').trim();
      const publicBaseUrl = String(body.publicBaseUrl || '').trim().replace(/\/+$/, '');

      if (!sid) return sendJson(res, 400, { ok: false, error: 'Enter your EXOTEL_ACCOUNT_SID from my.exotel.com.' });
      if (!apiKey || !apiToken) return sendJson(res, 400, { ok: false, error: 'Enter both EXOTEL_API_KEY and EXOTEL_API_TOKEN.' });
      if (!callerId) return sendJson(res, 400, { ok: false, error: 'Enter your Exotel Virtual Number (ExoPhone / EXOTEL_CALLER_ID).' });
      if (!['api.in.exotel.com', 'api.exotel.com'].includes(subdomain)) {
        return sendJson(res, 400, { ok: false, error: 'Use api.in.exotel.com (Mumbai) or api.exotel.com (Singapore).' });
      }
      if (appUrl && !/^https?:\/\//i.test(appUrl)) {
        return sendJson(res, 400, { ok: false, error: 'EXOTEL_APP_URL must start with http:// or https://.' });
      }
      if (publicBaseUrl && !/^https?:\/\//i.test(publicBaseUrl)) {
        return sendJson(res, 400, { ok: false, error: 'PUBLIC_BASE_URL must start with https:// (e.g. ngrok URL).' });
      }

      const testCfg = { sid, apiKey, apiToken, callerId, subdomain, appUrl, publicBaseUrl };
      const check = await verifyExotelAccount(testCfg);
      if (!check.ok) {
        return sendJson(res, 401, { ok: false, error: check.error });
      }

      saveExotelEnv({
        EXOTEL_ACCOUNT_SID: sid,
        EXOTEL_API_KEY: apiKey,
        EXOTEL_API_TOKEN: apiToken,
        EXOTEL_CALLER_ID: callerId,
        EXOTEL_SUBDOMAIN: subdomain,
        EXOTEL_APP_URL: appUrl,
        PUBLIC_BASE_URL: publicBaseUrl,
      });

      return sendJson(res, 200, {
        ok: true,
        configured: true,
        provider: 'exotel',
        subdomain,
        hasAppUrl: Boolean(appUrl),
        hasPublicUrl: Boolean(publicBaseUrl),
        from: callerId.replace(/(\d{2,3})\d+(\d{2})/, '$1******$2'),
        message: appUrl || publicBaseUrl
          ? 'Exotel connected & verified! Ready to dial real Indian mobile numbers.'
          : 'Exotel credentials verified & saved! Add your EXOTEL_APP_URL (App Bazaar Flow URL) or PUBLIC_BASE_URL to start placing calls.',
      });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // Send 1 test call via Exotel
  if (urlPath === '/api/test-call' && req.method === 'POST') {
    loadDotEnv(true);
    const cfg = getExotelConfig();
    if (!cfg.configured) {
      return sendJson(res, 503, { ok: false, error: 'Exotel is not configured yet. Save your Exotel credentials first.' });
    }
    try {
      const body = await readJsonBody(req);
      const r = await placeExotelCall(
        cfg,
        { farmerId: 'TEST-CALL', name: body.name || 'Farmer', phone: body.phone || '', lang: body.lang || 'ta' },
        body.script || 'Hello, this is a test call from ClimateCrop AI Farmer Office Center.',
        { repeatCount: body.repeatCount || 1, langOverride: body.lang || '' }
      );
      return sendJson(res, r.ok ? 200 : 400, r);
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // Publish & call all targeted farmers via Exotel
  if (urlPath === '/api/publish-calls' && req.method === 'POST') {
    try {
      loadDotEnv(true);
      const cfg = getExotelConfig();
      const body = await readJsonBody(req);
      const calls = Array.isArray(body.calls) ? body.calls : [];
      const repeatCount = Number(body.repeatCount) === 1 ? 1 : 2;
      if (!calls.length) return sendJson(res, 400, { ok: false, error: 'No farmers/calls provided.' });
      if (!cfg.configured) {
        return sendJson(res, 503, {
          ok: false,
          configured: false,
          provider: 'none',
          error: 'Exotel credentials are not set yet. Use "Configure Exotel" in Step 4 of Farmer Office Center or add keys to .env and retry.',
        });
      }
      const results = [];
      for (const item of calls) {
        try {
          const r = await placeExotelCall(cfg, item, item.script || '', {
            repeatCount,
            langOverride: item.langOverride || '',
          });
          results.push({ logId: item.logId, ...r });
        } catch (err) {
          results.push({ logId: item.logId, farmerId: item.farmerId, phone: item.phone, ok: false, status: 'Failed', mode: 'exotel', error: err.message });
        }
      }
      const successCount = results.filter(r => r.ok).length;
      return sendJson(res, 200, { ok: true, configured: true, provider: 'exotel', dispatched: successCount, total: results.length, results });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // Poll live Exotel call status
  if (urlPath === '/api/call-status' && req.method === 'GET') {
    const sid = (fullUrl.searchParams.get('sid') || '').trim();
    const cfg = getExotelConfig();
    if (!sid || !cfg.configured) {
      return sendJson(res, 400, { ok: false, error: 'Status polling requires a configured Exotel Call SID.' });
    }
    try {
      const resp = await httpsGetJson(
        { hostname: cfg.subdomain, path: `/v1/Accounts/${encodeURIComponent(cfg.sid)}/Calls/${encodeURIComponent(sid)}.json` },
        exotelAuthHeader(cfg)
      );
      if (resp.status >= 200 && resp.status < 300 && resp.json?.Call) {
        return sendJson(res, 200, {
          ok: true,
          sid,
          status: resp.json.Call.Status,
          duration: resp.json.Call.Duration,
        });
      }
      const msg = resp.json?.RestException?.Message || 'Exotel status lookup failed.';
      return sendJson(res, resp.status || 500, { ok: false, error: formatExotelError(resp.status, msg, cfg.subdomain) });
    } catch (err) {
      return sendJson(res, 500, { ok: false, error: err.message });
    }
  }

  // Static files
  const target = urlPath === '/' ? 'ClimateCrop AI.html' : urlPath.replace(/^\/+/, '');
  const fullPath = path.join(ROOT, target);
  if (!fullPath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
  if (path.basename(fullPath).startsWith('.env')) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(fullPath, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found: ' + target); }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(PORT, '127.0.0.1', () => {
  const cfg = getExotelConfig();
  console.log(`ClimateCrop AI running at http://localhost:${PORT}`);
  console.log(cfg.configured
    ? `Live Exotel calling: ENABLED (${cfg.subdomain})`
    : 'Live Exotel calling: NOT CONFIGURED (enter Exotel keys in Farmer Office Center or .env)');
});
