/**
 * 9AHWAJI X — Standalone Portfolio Configuration
 * Edit `storeUrl` below once you deploy the `9ahwaji-store` repository.
 */
window.PORTFOLIO_CONFIG = {
  // Paste your deployed 9ahwaji Store URL here (e.g. "https://9ahwaji-store.onrender.com")
  // Leave empty ("") to fall back cleanly to WhatsApp Store checkout until deployed.
  storeUrl: "",

  // Set to true once `storeUrl` is live to auto-sync prices, product count & featured drops from `${storeUrl}/api/store`
  enableLiveStoreSync: false,

  creatorName: "9AHWAJI X",
  fullName: "MOHAMED KSIKSI",
  whatsappNumberRaw: "21627844449",
  whatsappDisplay: "+216 27 844 449",
  currency: "DT",
  statsProducts: "49+",
  minPrice: 4,

  socials: {
    instagram: "https://www.instagram.com/mohamedxixi1?cnvx=MXQ3N2hpM3NrYmR6NQ%3D%3D&utm_source=qr",
    tiktok: "https://www.tiktok.com/@mohamedxixi",
    discord: "https://discord.gg/ZfwSKbhXDu",
    youtube: "https://www.youtube.com/@9ahawajiyt",
    facebook: "https://www.facebook.com/mohamed.ksiksi001?mibextid=wwXIfr&mibextid=wwXIfr"
  },

  featuredDrops: [
    { title: "Conjunto Completo NARUTO", badge: "HOT COLLAB", price: 79, image: "./assets/IMG-20261220-WA0021.jpg" },
    { title: "Top Criminal Azul", badge: "MYTHIC OG", price: 65, image: "./assets/IMG-20261220-WA0018.jpg" },
    { title: "AK Dragão Flamejante", badge: "DANO ++", price: 34, image: "./assets/IMG-20261220-WA0000.jpg" },
    { title: "Quality CC • Topaz • Mobilador", badge: "MONTAGE", price: 10, image: "./assets/montage-quality-cc.jpg" }
  ]
};
