# ClimateCrop AI — User & Admin Instructions

A climate-aware crop risk dashboard, regional AI voice assistant, and **Farmer Office Center** admin portal with publish-gated AI agent calling.

## How to Run Locally

Because `ClimateCrop AI.html` loads `app.tsx` via Babel in the browser, run it over HTTP (not `file://`):

```powershell
# Using Node (built-in, no extra packages needed)
node server.js
```

Then open **http://localhost:8080** in **Chrome** or **Microsoft Edge** (recommended for best Indian regional voices).

---

## Feature Instructions

### 1. Farmer Office Center (Admin Portal & AI Calling)
Open **Farmer Office Center** in the left sidebar.

1. **Register Farmer ID Cards** (*Farmer ID Registration* tab)
   - Enter the fields from the Indian Government Farmer ID Card:
     - **Farmer Name**
     - **Farmer ID** (unique, e.g. `TN-AGR-2026-00914`)
     - **Age** (18–100)
     - **District** & **Village**
     - **Phone Number** (10-digit Indian mobile)
     - **AI Call Language** (Tamil, Hindi, Telugu, Kannada, Malayalam, or English) & **Primary Crop**
   - Preview the live digital **Farmer ID Card**, then click **Register Farmer**.
   - Search, view the ID card popup, edit, or delete registered farmers anytime. All data saves in `localStorage`.

2. **Review Climate Alerts & Government Schemes** (*Admin Publish & Schemes* tab)
   - Select one or more auto-detected weather/rain alerts (or add a custom rain/emergency alert).
   - Select the **Government Schemes** to include (PM-KISAN, PMFBY Crop Insurance, KCC Loan, TN Micro Irrigation, PM-KUSUM Solar Pump) or click **Add Scheme** to create a new one with documents, step-by-step **How to Apply**, portal, and helpline.
   - Choose target district (`All Districts` or a specific district).
   - Click **Preview Call Script** to read and listen to the personalized regional AI call script before publishing.

3. **Admin Publish Gate (Triggers Broadcast & AI Calls)**
   - Everything remains in **DRAFT** mode until the Admin Farmer Officer clicks **`Publish & Call Farmers`** and confirms.
   - Once published:
     - The **Official Broadcast** banner appears on the **Dashboard** with expandable **How to Apply** steps for every allocated scheme and a **Listen Announcement** button.
     - The sequential **AI Agent Call Queue** starts (`Queued → Ringing → Connected → Explaining Alert → Explaining Schemes → Completed`) in the **AI Agent Call Logs** tab.
   - Click **Unpublish** at any time to return to Draft mode.

4. **AI Agent Call Logs** (*AI Agent Call Logs* tab)
   - Inspect every dispatched call's status, Farmer ID, phone number, language, alert, and schemes.
   - Click **Read Script** to view the full transcript or **Play AI Call / Stop** to listen in the farmer's regional language.

### 2. Regional AI Voice Assistant
Open **Voice Assistant** in the left sidebar.

- Choose from **6 Indian languages**: English (`en-IN`), தமிழ் (`ta-IN`), हिन्दी (`hi-IN`), తెలుగు (`te-IN`), ಕನ್ನಡ (`kn-IN`), and മലയാളം (`ml-IN`).
- The status bar shows whether an OS speech voice is installed for that language and lets you pick between multiple voices when available.
- Tap the microphone to speak (or click a sample question / type below). Auto-speak reads the answer aloud automatically with chunked playback so long regional explanations do not cut off.
- **If a regional voice is missing on Windows:** Go to **Windows Settings → Time & Language → Speech → Manage voices → Add voices**, install Tamil / Hindi / Telugu / Kannada / Malayalam, then reload the page. Microsoft Edge also provides natural online Indian voices out of the box.

---

## Connecting Real Mobile Phone Calls (Exotel — India `+91`)

A browser cannot dial real mobile numbers on its own. `server.js` includes a built-in, zero-dependency **Exotel** calling API:
- `GET /api/call-config` — checks whether Exotel is configured (`?verify=1` checks credentials live)
- `POST /api/exotel-config` — saves & verifies Exotel keys locally into `.env` (localhost-only)
- `POST /api/test-call` — dials one `+91` mobile number immediately to verify setup
- `POST /api/publish-calls` — dials every targeted farmer's Indian mobile number via Exotel (`CallType: trans`)
- `GET /api/call-status?sid=...` — polls live Exotel call status (`queued` → `in-progress` → `completed`)
- `GET /api/exotel-greeting?id=...` — returns the exact **edited call message** in ExoML XML (or `?format=text` plain text) for dynamic Exotel voice playback

### Quick Setup (Exotel)
1. Sign up / log in at https://my.exotel.com
2. Go to **Settings → API Settings** and copy:
   - `EXOTEL_ACCOUNT_SID`
   - `EXOTEL_API_KEY`
   - `EXOTEL_API_TOKEN`
   - `EXOTEL_SUBDOMAIN` (`api.in.exotel.com` for Mumbai/India or `api.exotel.com` for Singapore)
3. Copy your **ExoPhone / Virtual Number** (`EXOTEL_CALLER_ID`, e.g. `0444xxxxxxx` or `0804xxxxxxx`).
4. Provide **one** message URL so Exotel plays your call message:
   - **Option A (App Bazaar Flow):** Set `EXOTEL_APP_URL` (e.g. `http://my.exotel.com/YOUR_SID/exoml/start_voice/APP_ID`).
   - **Option B (Dynamic Edited Script):** Run `ngrok http 8080`, copy the `https://...` URL into `PUBLIC_BASE_URL`, and Exotel automatically reads each farmer's edited script from `/api/exotel-greeting?id=<msgId>`.
5. Open **Farmer Office Center → Step 4**, click **Configure Exotel**, paste your details, and click **Save & Connect Exotel** (or put them in `.env` and restart `node server.js`).
6. Use **Send 1 Test Call** to confirm your mobile rings, then click **Publish & Call Farmers**.

> **Safety:** `.env` is listed in `.gitignore` and blocked from being served over HTTP by `server.js`. Never share or commit your API tokens.
