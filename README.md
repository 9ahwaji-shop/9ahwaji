# 9ahwaji Store — Free Fire Store, Portfolio & Staff App

Projet web complet et autonome (Node.js pur, 0 dépendances externes) organisé par dossiers :

```text
9ahwaji Store/
├── store/      # Storefront client (index.html, styles.css, app.js)
├── portfolio/  # Page Portfolio 9AHWAJI X (index.html, portfolio.css, portfolio.js)
├── staff/      # Application privée Staff (index.html, staff.css, staff.js)
├── server/     # Serveur Node.js & API (server.js)
├── data/       # Catalogue & stockage JSON (data.js, store-data.json, staff-config.json, users.json)
├── assets/     # Logo, bannière Portfolio & visuels Free Fire
├── scripts/    # Raccourcis Windows (start-localhost.bat, open-staff.bat)
└── README.md
```

## Fonctionnalités
- **Store Public (`/`)** — Design sombre épuré & or, tarifs officiels par ID (`110`, `583`, `1,188`, `2,420 💎`, `VIP 7j` & `VIP 30j`) avec bascule **D17 / Flouci** et **Ooredoo / Orange**, Codet & Combos, Skinet OG, Armes Attributées, MegaLuck, **Comptes Clients (Login / Inscription / UID sauvegardé / Historique commandes)** et paiement direct WhatsApp (`+216 27 844 449`).
- **Portfolio Créateur (`/portfolio`)** — Design dark & gold `9AHWAJI X` avec liens Store, TikTok, Instagram, Discord (`https://discord.gg/ZfwSKbhXDu`), YouTube (`9ahawajiyt`), Facebook & WhatsApp.
- **Staff App Privé (`/staff`)** — Gestion en direct des produits, doubles prix, promos, upload d'images, textes du site (4 langues), FAQ, réseaux sociaux et clients inscrits.

## Lancer le projet
Double-cliquez sur `scripts\start-localhost.bat` ou lancez depuis la racine :
```bash
node server/server.js
```
- Storefront : `http://localhost:3000`
- Portfolio : `http://localhost:3000/portfolio`
- Staff App : `http://localhost:3000/staff`
