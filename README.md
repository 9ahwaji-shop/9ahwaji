# 9AHWAJI X — Official Portfolio

Standalone static creator portfolio for **Mohamed Ksiksi (`9AHWAJI X`)**, ready for 1-click hosting on **GitHub Pages** (no build step, no backend required).

## Features
- Editorial esports dossier design (desktop + mobile responsive, `0px` overflow)
- 4 languages (`EN` default, `TN`, `FR`, `AR` RTL)
- Direct official channels index: Store, TikTok, Instagram, Discord, YouTube, Facebook, WhatsApp
- Featured Drops showcase + optional live sync with the separate `9ahwaji-store` backend via `config.js`

## Structure
```
9ahwaji-portfolio/
├── index.html       # Main page (repo root for GitHub Pages)
├── portfolio.css    # Styling
├── portfolio.js     # Language engine & live sync logic
├── config.js        # Easy configuration (Store URL, socials, featured drops)
├── assets/          # Portfolio logo, banner & featured drop artwork
├── .nojekyll
└── .gitignore
```

## Connect to Your Deployed Store
Open [config.js](./config.js) and set `storeUrl` to your deployed `9ahwaji-store` URL:
```js
storeUrl: "https://your-9ahwaji-store.onrender.com",
enableLiveStoreSync: true,
```

## Deploy to GitHub Pages (1 Click)
1. Upload this folder to its own GitHub repository (e.g. `9ahwaji-portfolio`).
2. Go to **Repository Settings -> Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch** -> **Branch: `main`** -> **Folder: `/ (root)`** -> **Save**.
4. Your live Portfolio will be published at `https://<YOUR_USERNAME>.github.io/9ahwaji-portfolio/`.

## Push to GitHub
```bash
cd 9ahwaji-portfolio
git init -b main
git add .
git commit -m "Initial commit: 9AHWAJI X Portfolio"
git remote add origin https://github.com/<YOUR_USERNAME>/9ahwaji-portfolio.git
git push -u origin main
```
