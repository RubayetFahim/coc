# ⚔️ CoC Upgrade Tracker

A free, live website that shows a Clash of Clans player's upgrade completion percentage — troops, spells, heroes, and builder base — by entering their player tag.

## 🚀 Deploy in 5 Minutes (Free)

### Step 1 — Get a CoC API Key (free)

1. Go to [developer.clashofclans.com](https://developer.clashofclans.com)
2. Create an account and log in
3. Click **My Account** → **Create New Key**
4. For the IP whitelist, enter `0.0.0.0/0` (allows all IPs — fine for a public site)
5. Copy your API key

---

### Step 2 — Push to GitHub

```bash
# In this folder:
git init
git add .
git commit -m "Initial commit"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/coc-tracker.git
git branch -M main
git push -u origin main
```

---

### Step 3 — Deploy on Netlify (free)

1. Go to [netlify.com](https://netlify.com) and sign up (free)
2. Click **Add new site** → **Import an existing project**
3. Choose **GitHub** and select your `coc-tracker` repo
4. Build settings are auto-detected from `netlify.toml`:
   - **Publish directory:** `public`
   - **Functions directory:** `netlify/functions`
5. Click **Deploy site**

---

### Step 4 — Add your API key

1. In Netlify dashboard → **Site configuration** → **Environment variables**
2. Click **Add a variable**
3. Key: `COC_API_KEY`
4. Value: *(paste your key from Step 1)*
5. Click **Save** → then **Trigger deploy** → **Deploy site**

✅ Your site is now live at `https://your-site-name.netlify.app`

---

## 📁 Project Structure

```
coc-tracker/
├── public/
│   └── index.html              ← The frontend website
├── netlify/
│   └── functions/
│       └── player.js           ← Serverless proxy for CoC API
├── netlify.toml                ← Netlify config (routes /api/* to function)
└── README.md
```

## How It Works

```
Browser  →  /api/player?tag=ABC123
               ↓
         netlify/functions/player.js  (serverless, has your secret API key)
               ↓
         api.clashofclans.com/v1/players/%23ABC123
               ↓
         JSON response back to browser
```

The Netlify Function acts as a proxy so your API key is never exposed in the browser, and the CoC API's CORS restrictions are bypassed.

## Features

- 🏰 Overall upgrade % bar with shimmer animation
- ⚔️ Troops / 🧪 Spells / 🦸 Heroes / 🔨 Builder Base breakdown
- Per-item level list with colored status dots
- Town Hall level, player level, clan name
- Mobile responsive
- Dark fantasy theme

## Customization

- Change colors in the `:root` block in `public/index.html`
- To add Builder Base overall stats, the `builderTroops` section in `renderResult()` already handles it
- To add equipment/pets, filter `data.heroEquipment` and `data.troops` where `village === 'home'`

## Troubleshooting

| Problem | Fix |
|---|---|
| "API key not configured" | Add `COC_API_KEY` env var in Netlify dashboard |
| "404 not found" for player | Double-check the tag — try with and without `#` |
| "403 Forbidden" | Your API key IP whitelist may be wrong. Set it to `0.0.0.0/0` |
| Functions not working locally | Use `netlify dev` (install Netlify CLI: `npm i -g netlify-cli`) |

## Local Development

```bash
npm install -g netlify-cli
netlify dev
# Runs at http://localhost:8888 with functions working
```

Set your API key locally:
```bash
# Create a .env file (gitignored):
echo "COC_API_KEY=your_key_here" > .env
```

---

Not affiliated with Supercell. Data from the official [Clash of Clans API](https://developer.clashofclans.com).
