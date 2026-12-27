/**
 * 9AHWAJI X — Standalone Portfolio Configuration
 * Auto-syncs live prices, socials, WhatsApp, product count & featured drops from 9ahwaji Store.
 */
window.PORTFOLIO_CONFIG = {
  // Live 9ahwaji Store URL (GitHub Pages)
  storeUrl: "https://9ahwaji-shop.github.io/9ahwaji-Shop/",
  githubOwner: "9ahwaji-shop",
  githubStoreRepo: "9ahwaji-Shop",

  // Live sync enabled: every update published in Staff App updates Portfolio automatically too
  enableLiveStoreSync: true,

  creatorName: "9AHWAJI X",
  fullName: "MOHAMED KSIKSI",
  whatsappNumberRaw: "21627844449",
  whatsappDisplay: "+216 27 844 449",
  currency: "DT",
  statsProducts: "53+",
  minPrice: 4,

  socials: {
    instagram: "https://www.instagram.com/mohamedxixi1?cnvx=MXQ3N2hpM3NrYmR6NQ%3D%3D&utm_source=qr",
    tiktok: "https://www.tiktok.com/@mohamedxixi",
    discord: "https://discord.gg/ZfwSKbhXDu",
    youtube: "https://www.youtube.com/@9ahawajiyt",
    facebook: "https://www.facebook.com/mohamed.ksiksi001?mibextid=wwXIfr&mibextid=wwXIfr"
  },

  featuredDrops: [
    { title: "Conjunto Completo NARUTO", badge: "HOT COLLAB", price: 79, image: "./assets/megaluck-naruto.jpg" },
    { title: "Top Criminal Azul", badge: "MYTHIC OG", price: 65, image: "./assets/top-criminal-azul.jpg" },
    { title: "AK Dragão Flamejante", badge: "DANO ++", price: 34, image: "./assets/ak-dragao-flamejante.jpg" },
    { title: "Quality CC • Topaz • Mobilador", badge: "MONTAGE", price: 10, image: "./assets/montage-quality-cc.jpg" }
  ]
};
