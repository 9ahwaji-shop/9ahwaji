/**
 * 9AHWAJI X — Standalone Cinematic Esports Dossier Portfolio
 * 4-Language Engine (English Default) + Configurable External Store Link & Optional Live Sync
 */

(() => {
  const STORAGE_LANG_KEY = "9ahwaji_store_lang_v2";
  const CFG = window.PORTFOLIO_CONFIG || {};

  const I18N = {
    tn: {
      dir: "ltr",
      loc_tag: "// TUNISIA",
      nav_store: "STORE",
      hero_kicker: "9AHWAJI X // OFFICIEL",
      cta_store: "OUVRIR 9AHWAJI STORE",
      tele_catalog: "PACKS & SKINS",
      tele_editions: "BOTH EDITIONS + MONTAGE",
      tele_safe: "UID ONLY • NO PASSWORD",
      tele_support: "DIRECT WHATSAPP",
      sec_links_code: "INDEX // 07 PLATFORMS",
      sec_links_title: "OFFICIAL CHANNELS",
      row_store_desc: "Diamonds FF 2019 & 2026, VIP, Skinet OG, Armes & Montage",
      row_tt_desc: "Clips Free Fire, headshots & highlights",
      row_ig_desc: "Stories, drops exclusifs & news",
      row_dc_desc: "Communauté 9ahwaji, rooms & tournois",
      row_yt_desc: "Gameplay, MegaLuck & lives complets",
      row_fb_desc: "Profil officiel & actualités",
      row_wa_desc: "Commandes express, support 24/7 & collabs",
      sec_drops_code: "STORE // LIVE FEATURED",
      sec_drops_title: "FEATURED DROPS",
      btn_all_store: "ALL CATEGORIES ↗",
      closing_code: "DIRECT ACCESS // 9AHWAJI STORE",
      closing_title: "DIAMONDS, SKINS & MONTAGE — DELIVERED IN MINUTES.",
      from_label: "MEN"
    },
    fr: {
      dir: "ltr",
      loc_tag: "// TUNISIE",
      nav_store: "STORE",
      hero_kicker: "9AHWAJI X // OFFICIEL",
      cta_store: "OUVRIR 9AHWAJI STORE",
      tele_catalog: "PACKS & SKINS",
      tele_editions: "FF 2019, FF 2026 & MONTAGE",
      tele_safe: "UID UNIQUEMENT • 100% SAFE",
      tele_support: "WHATSAPP DIRECT",
      sec_links_code: "INDEX // 07 PLATEFORMES",
      sec_links_title: "RÉSEAUX OFFICIELS",
      row_store_desc: "Diamants FF 2019 & 2026, VIP, Skins OG, Armes & Montage",
      row_tt_desc: "Clips Free Fire, headshots et highlights",
      row_ig_desc: "Stories, offres exclusives et nouveautés",
      row_dc_desc: "Communauté 9ahwaji, rooms et tournois",
      row_yt_desc: "Gameplay, MegaLuck et lives complets",
      row_fb_desc: "Profil officiel et actualités",
      row_wa_desc: "Commandes express, support 24/7 et collabs",
      sec_drops_code: "STORE // EN DIRECT",
      sec_drops_title: "TOP DROPS DU MOMENT",
      btn_all_store: "TOUTES LES CATÉGORIES ↗",
      closing_code: "ACCÈS DIRECT // 9AHWAJI STORE",
      closing_title: "DIAMANTS, SKINS & MONTAGE — LIVRÉS EN QUELQUES MINUTES.",
      from_label: "DÈS"
    },
    en: {
      dir: "ltr",
      loc_tag: "// TUNISIA",
      nav_store: "STORE",
      hero_kicker: "9AHWAJI X // OFFICIAL",
      cta_store: "OPEN 9AHWAJI STORE",
      tele_catalog: "PACKS & SKINS",
      tele_editions: "FF 2019, FF 2026 & MONTAGE",
      tele_safe: "UID ONLY • NO PASSWORD",
      tele_support: "DIRECT WHATSAPP",
      sec_links_code: "INDEX // 07 PLATFORMS",
      sec_links_title: "OFFICIAL CHANNELS",
      row_store_desc: "FF 2019 & 2026 Diamonds, VIP, OG Skins, Guns & Montage",
      row_tt_desc: "Daily Free Fire clips, headshots & highlights",
      row_ig_desc: "Stories, store promos & drops",
      row_dc_desc: "9ahwaji community, rooms & tournaments",
      row_yt_desc: "Gameplay, MegaLuck & full livestreams",
      row_fb_desc: "Official profile & updates",
      row_wa_desc: "Fast orders, 24/7 support & collabs",
      sec_drops_code: "STORE // LIVE FEATURED",
      sec_drops_title: "FEATURED DROPS",
      btn_all_store: "ALL CATEGORIES ↗",
      closing_code: "DIRECT ACCESS // 9AHWAJI STORE",
      closing_title: "DIAMONDS, SKINS & MONTAGE — DELIVERED IN MINUTES.",
      from_label: "FROM"
    },
    ar: {
      dir: "rtl",
      loc_tag: "// تونس",
      nav_store: "المتجر",
      hero_kicker: "9AHWAJI X // الحساب الرسمي",
      cta_store: "افتح 9AHWAJI STORE",
      tele_catalog: "باقة وسكن",
      tele_editions: "FF 2019 و FF 2026 ومونتاج",
      tele_safe: "بالـ UID فقط • بدون كلمة سر",
      tele_support: "واتساب مباشر",
      sec_links_code: "الدليل // 07 منصات",
      sec_links_title: "القنوات الرسمية",
      row_store_desc: "جواهر FF 2019 و 2026، VIP، سكنات OG، أسلحة ومونتاج",
      row_tt_desc: "مقاطع فري فاير، هيدشوت ولقطات يومية",
      row_ig_desc: "ستوريات وعروض حصرية للمتجر",
      row_dc_desc: "مجتمع 9ahwaji، رومات وبطولات",
      row_yt_desc: "لعب، عروض MegaLuck وبثوث مباشرة",
      row_fb_desc: "الحساب الرسمي والأخبار",
      row_wa_desc: "طلبات سريعة، دعم 24/7 وتعاونات",
      sec_drops_code: "المتجر // عروض مباشرة",
      sec_drops_title: "أقوى العروض المتوفرة",
      btn_all_store: "كل الأقسام ↗",
      closing_code: "دخول مباشر // 9AHWAJI STORE",
      closing_title: "جواهر، سكنات ومونتاج — توصيل فوري خلال دقائق.",
      from_label: "من"
    }
  };

  const DEFAULT_DROPS = Array.isArray(CFG.featuredDrops) && CFG.featuredDrops.length
    ? CFG.featuredDrops
    : [
        { title: "Conjunto Completo NARUTO", badge: "HOT COLLAB", price: 79, image: "./assets/megaluck-naruto.jpg" },
        { title: "Top Criminal Azul", badge: "MYTHIC OG", price: 65, image: "./assets/top-criminal-azul.jpg" },
        { title: "AK Dragão Flamejante", badge: "DANO ++", price: 34, image: "./assets/ak-dragao-flamejante.jpg" },
        { title: "Quality CC • Topaz • Mobilador", badge: "MONTAGE", price: 10, image: "./assets/montage-quality-cc.jpg" }
      ];

  const GH_OWNER = CFG.githubOwner || "9ahwaji-shop";
  const GH_STORE_REPO = CFG.githubStoreRepo || "9ahwaji-Shop";
  const GH_STORE_OVERRIDE_KEY = "9ahwaji_gh_store_override_v1";
  const IS_CLOUD_LIVE = Boolean(window.FirebaseLive);
  const CLOUD_IMG_PLACEHOLDER =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Crect fill='%2311131A' width='64' height='64'/%3E%3C/svg%3E";
  let lastGhApiProbe = 0;

  function isCloudImg(src) {
    return Boolean(window.FirebaseLive && window.FirebaseLive.isFsImageRef(src));
  }

  function fsImgAttr(src) {
    return isCloudImg(src) ? ` data-fs-img="${escapeHtml(String(src))}"` : "";
  }

  function pickNewerStore(a, b) {
    if (!a) return b;
    if (!b) return a;
    const ta = a.updatedAt ? Date.parse(a.updatedAt) || 0 : 0;
    const tb = b.updatedAt ? Date.parse(b.updatedAt) || 0 : 0;
    return tb > ta ? b : a;
  }

  function toRawGitHubAssetUrl(src) {
    const val = String(src || "").trim();
    if (!val || isCloudImg(val) || /^data:/i.test(val)) return "";
    const match = val.match(/\/assets\/([^?#]+)/i);
    if (!match) return "";
    return `https://raw.githubusercontent.com/${GH_OWNER}/${GH_STORE_REPO}/main/assets/${match[1]}`;
  }

  let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || "en";
  if (!I18N[currentLang]) currentLang = "en";
  let liveStoreCache = null;

  function getStoreBaseUrl() {
    return String(CFG.storeUrl || "").trim().replace(/\/+$/, "");
  }

  function getStoreTargetHref() {
    const base = getStoreBaseUrl();
    if (base) return `${base}/`;
    const waRaw = String(CFG.whatsappNumberRaw || "21627844449").replace(/[^0-9]/g, "");
    return `https://wa.me/${waRaw}?text=${encodeURIComponent("Hello 9ahwaji Store! I'd like to place an order.")}`;
  }

  function assetUrl(src, remoteBase = "") {
    if (!src) return "./assets/logo.jpg";
    if (isCloudImg(src)) return window.FirebaseLive.getCachedImage(src) || CLOUD_IMG_PLACEHOLDER;
    if (/^(https?:|data:)/i.test(src)) return src;
    if (src.startsWith("./")) return src;
    if (src.startsWith("/")) {
      return remoteBase ? `${remoteBase}${src}` : `.${src}`;
    }
    return `./${src}`;
  }

  function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function setHref(id, url) {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  }

  function applyStaticConfig() {
    const dict = I18N[currentLang] || I18N.en;
    const storeHref = getStoreTargetHref();
    const isExternal = /^https?:\/\//i.test(storeHref);

    document.querySelectorAll('[data-route="store"]').forEach((a) => {
      a.setAttribute("href", storeHref);
      if (isExternal) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }
    });

    if (CFG.creatorName) {
      const up = String(CFG.creatorName).toUpperCase();
      const full = String(CFG.fullName || "MOHAMED KSIKSI").toUpperCase();
      const nameEl = document.getElementById("pf-name");
      const navBrand = document.getElementById("pf-nav-brand");
      const ftBrand = document.getElementById("pf-footer-brand");
      if (nameEl) nameEl.textContent = up;
      if (navBrand) navBrand.textContent = up;
      if (ftBrand) ftBrand.textContent = `${up} // ${full}`;
    }

    const statEl = document.getElementById("stat-products");
    if (statEl && CFG.statsProducts) statEl.textContent = String(CFG.statsProducts);

    const badgeEl = document.getElementById("pf-store-badge");
    if (badgeEl) badgeEl.textContent = `${dict.from_label} ${CFG.minPrice || 4} ${CFG.currency || "DT"}`;

    const socials = CFG.socials || {};
    setHref("social-instagram", socials.instagram);
    setHref("ft-ig", socials.instagram);
    setHref("social-tiktok", socials.tiktok);
    setHref("ft-tt", socials.tiktok);
    setHref("social-discord", socials.discord);
    setHref("ft-dc", socials.discord);
    setHref("social-youtube", socials.youtube);
    setHref("ft-yt", socials.youtube);
    setHref("social-facebook", socials.facebook);
    setHref("ft-fb", socials.facebook);

    if (CFG.whatsappNumberRaw) {
      const waHref = `https://wa.me/${CFG.whatsappNumberRaw}?text=${encodeURIComponent("Hello 9ahwaji! I'd like to get in touch.")}`;
      setHref("social-whatsapp", waHref);
      setHref("hero-wa-btn", waHref);
    }
    if (CFG.whatsappDisplay) {
      const waHandle = document.getElementById("handle-whatsapp");
      const heroWaNum = document.getElementById("hero-wa-num");
      if (waHandle) waHandle.textContent = CFG.whatsappDisplay;
      if (heroWaNum) heroWaNum.textContent = CFG.whatsappDisplay;
    }
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    localStorage.setItem(STORAGE_LANG_KEY, lang);

    const dict = I18N[lang];
    document.documentElement.dir = dict.dir || "ltr";
    document.documentElement.lang = lang === "tn" ? "fr" : lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });

    document.querySelectorAll(".lang-chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    applyStaticConfig();

    if (liveStoreCache) {
      applyLiveStore(liveStoreCache);
    } else {
      renderDrops(DEFAULT_DROPS, CFG.currency || "DT", "");
    }
  }

  function renderDrops(items, currency, remoteBase = "") {
    const grid = document.getElementById("pf-drops-grid");
    if (!grid || !items.length) return;
    const storeHref = getStoreTargetHref();
    const targetAttrs = /^https?:\/\//i.test(storeHref) ? ' target="_blank" rel="noopener noreferrer"' : "";

    const first = items[0];
    const rest = items.slice(1, 4);

    grid.innerHTML = `
      <a href="${escapeHtml(storeHref)}"${targetAttrs} class="drop-feature">
        <img src="${escapeHtml(assetUrl(first.image, remoteBase))}"${fsImgAttr(first.image)} alt="${escapeHtml(first.title)}" loading="lazy" decoding="async" />
        <div class="drop-feature-shade"></div>
        <div class="drop-feature-body">
          <span class="drop-tag">${escapeHtml(first.badge || "FEATURED")}</span>
          <h3>${escapeHtml(first.title)}</h3>
          <div class="drop-price-line">
            <span>${Number(first.price || 0)} ${escapeHtml(currency)}</span>
            <span>STORE ↗</span>
          </div>
        </div>
      </a>
      <div class="drop-stack">
        ${rest
          .map(
            (d) => `
          <a href="${escapeHtml(storeHref)}"${targetAttrs} class="drop-mini">
            <img src="${escapeHtml(assetUrl(d.image, remoteBase))}"${fsImgAttr(d.image)} alt="${escapeHtml(d.title)}" loading="lazy" decoding="async" />
            <div class="drop-mini-info">
              <small>${escapeHtml(d.badge || "HOT")}</small>
              <h3>${escapeHtml(d.title)}</h3>
            </div>
            <span class="drop-mini-price">${Number(d.price || 0)} ${escapeHtml(currency)}</span>
          </a>
        `
          )
          .join("")}
      </div>
    `;
    if (window.FirebaseLive) window.FirebaseLive.hydrateImages(grid);
  }

  function applyLiveStore(store) {
    const cfg = store.config || {};
    const pf = cfg.portfolio || {};
    const cur = cfg.currency || CFG.currency || "DT";
    const dict = I18N[currentLang] || I18N.en;
    const remoteBase = getStoreBaseUrl();

    const visibleDiamonds = (store.diamonds || []).filter((i) => !i.hidden);
    const visibleCodes = (store.codes || []).filter((i) => !i.hidden);
    const visibleSkins = (store.skins || []).filter((i) => !i.hidden);
    const totalProds = visibleDiamonds.length + visibleCodes.length + visibleSkins.length;

    const statEl = document.getElementById("stat-products");
    if (statEl && totalProds > 0) statEl.textContent = `${totalProds}+`;

    const allPrices = [...visibleDiamonds, ...visibleCodes, ...visibleSkins]
      .map((p) => Number(p.price))
      .filter((n) => n > 0);
    const minPrice = allPrices.length ? Math.min(...allPrices) : CFG.minPrice || 4;
    const badgeEl = document.getElementById("pf-store-badge");
    if (badgeEl) badgeEl.textContent = `${dict.from_label} ${minPrice} ${cur}`;

    if (cfg.brandName) {
      const stTitle = document.getElementById("pf-store-title");
      if (stTitle) stTitle.textContent = cfg.brandName.toUpperCase();
    }

    if (pf.creatorName) {
      const up = pf.creatorName.toUpperCase();
      const full = String(CFG.fullName || "MOHAMED KSIKSI").toUpperCase();
      const nameEl = document.getElementById("pf-name");
      const navBrand = document.getElementById("pf-nav-brand");
      const ftBrand = document.getElementById("pf-footer-brand");
      if (nameEl) nameEl.textContent = up;
      if (navBrand) navBrand.textContent = up;
      if (ftBrand) ftBrand.textContent = `${up} // ${full}`;
    }

    setHref("social-instagram", pf.instagramUrl);
    setHref("ft-ig", pf.instagramUrl);
    setHref("social-tiktok", pf.tiktokUrl);
    setHref("ft-tt", pf.tiktokUrl);
    setHref("social-discord", pf.discordUrl);
    setHref("ft-dc", pf.discordUrl);
    setHref("social-youtube", pf.youtubeUrl);
    setHref("ft-yt", pf.youtubeUrl);
    setHref("social-facebook", pf.facebookUrl);
    setHref("ft-fb", pf.facebookUrl);

    if (cfg.whatsappNumberRaw) {
      const waHref = `https://wa.me/${cfg.whatsappNumberRaw}?text=${encodeURIComponent("Hello 9ahwaji! I'd like to get in touch.")}`;
      setHref("social-whatsapp", waHref);
      setHref("hero-wa-btn", waHref);
    }
    if (cfg.whatsappDisplay) {
      const waHandle = document.getElementById("handle-whatsapp");
      const heroWaNum = document.getElementById("hero-wa-num");
      if (waHandle) waHandle.textContent = cfg.whatsappDisplay;
      if (heroWaNum) heroWaNum.textContent = cfg.whatsappDisplay;
    }

    const allProds = [...visibleDiamonds, ...visibleCodes, ...visibleSkins];
    const byId = new Map(allProds.map((p) => [p.id, p]));
    const liveDrops = (store.featuredSlides || [])
      .map((s) => {
        const p = byId.get(s.productId);
        if (!p) return null;
        return {
          title: p.name || s.title,
          badge: p.rarity || s.badge || "HOT",
          price: p.price,
          image: p.image || s.image
        };
      })
      .filter(Boolean);

    renderDrops(liveDrops.length ? liveDrops : DEFAULT_DROPS, cur, liveDrops.length ? remoteBase : "");
  }

  async function syncLiveConfig() {
    const base = getStoreBaseUrl();
    if (!CFG.enableLiveStoreSync || !base) return;
    try {
      if (IS_CLOUD_LIVE) {
        try {
          const cloudCatalog = await window.FirebaseLive.getCatalog();
          if (cloudCatalog && typeof cloudCatalog === "object") {
            liveStoreCache = cloudCatalog;
            applyLiveStore(liveStoreCache);
            return;
          }
        } catch {
          // Fall back cleanly if Firestore is temporarily unreachable
        }
      }

      let best = null;
      // Same-origin local override (works immediately on github.io when Staff App saves locally)
      try {
        const localRaw = localStorage.getItem(GH_STORE_OVERRIDE_KEY);
        if (localRaw) best = JSON.parse(localRaw);
      } catch {
        // Ignore malformed localStorage
      }

      const fetches = [
        fetch(`https://raw.githubusercontent.com/${GH_OWNER}/${GH_STORE_REPO}/main/data/store-data.json?t=${Date.now()}`, {
          cache: "no-store"
        })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
        fetch(`${base}/data/store-data.json?t=${Date.now()}`, { cache: "no-store" })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null)
      ];

      if (Date.now() - lastGhApiProbe > 25000) {
        lastGhApiProbe = Date.now();
        fetches.push(
          fetch(`https://api.github.com/repos/${GH_OWNER}/${GH_STORE_REPO}/contents/data/store-data.json?ref=main`, {
            headers: { Accept: "application/vnd.github.raw+json" },
            cache: "no-store"
          })
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null)
        );
      }

      const results = await Promise.all(fetches);
      results.forEach((c) => {
        if (c && typeof c === "object") best = pickNewerStore(best, c);
      });

      if (best) {
        liveStoreCache = best;
        applyLiveStore(liveStoreCache);
      }
    } catch {
      // Keep static config fallback gracefully
    }
  }

  // Fallback to GitHub raw for newly uploaded product images in featured drops
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!img || img.tagName !== "IMG" || img.dataset.ghFallbackTried) return;
      const ghRaw = toRawGitHubAssetUrl(img.getAttribute("src") || "");
      if (ghRaw && img.src !== ghRaw) {
        img.dataset.ghFallbackTried = "1";
        img.src = ghRaw;
      }
    },
    true
  );

  document.querySelectorAll(".lang-chip").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Auto-sync when returning to Portfolio tab or receiving live Staff updates on same origin
  let lastRefresh = Date.now();
  const refreshPortfolio = () => {
    if (document.visibilityState === "hidden" || Date.now() - lastRefresh < 2000) return;
    lastRefresh = Date.now();
    syncLiveConfig();
  };
  document.addEventListener("visibilitychange", refreshPortfolio);
  window.addEventListener("focus", refreshPortfolio);
  window.addEventListener("storage", (e) => {
    if (e.key === GH_STORE_OVERRIDE_KEY) syncLiveConfig();
  });

  if (typeof BroadcastChannel !== "undefined") {
    try {
      const ch = new BroadcastChannel("9ahwaji_live_sync");
      ch.addEventListener("message", (e) => {
        if (e.data && (e.data.type === "store_updated" || e.data.type === "store_reset")) {
          if (e.data.payload) {
            liveStoreCache = e.data.payload;
            applyLiveStore(liveStoreCache);
          } else {
            syncLiveConfig();
          }
        }
      });
    } catch {
      // Ignore
    }
  }

  applyLanguage(currentLang);
  syncLiveConfig();
})();
