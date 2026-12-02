/* Swoonfolk native bridge.
   Inside the iOS / Android app (Capacitor) this talks to the phone:
   notifications, haptics and in-app purchases. On the website every call is a
   harmless no-op, and add-on packs stay free toggles. */
(() => {
  'use strict';
  const Cap = window.Capacitor;
  const isNative = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  const P = isNative ? Cap.Plugins : {};
  const platform = isNative ? Cap.getPlatform() : 'web';

  /* ---- In-app purchases (RevenueCat) ----
     RevenueCat's *public* SDK keys are safe to ship in the app. Paste them in
     after creating the RevenueCat project (see APP_STORE.md). Until then the
     packs show "Coming soon" in the app. */
  const RC_KEYS = Object.assign({ ios: '', android: '' }, window.SWOON_RC_KEYS); // (override is for testing)
  // RevenueCat entitlement id -> store product id (same ids in App Store Connect and Google Play)
  const PACKS = {
    datePack:    { entitlement: 'date_pack',    product: 'swoonfolk.datepack' },
    monsterPack: { entitlement: 'monster_pack', product: 'swoonfolk.monsterpack' },
    darkPack:    { entitlement: 'dark_pack',    product: 'swoonfolk.darkpack' },
    gamesPack:   { entitlement: 'games_pack',   product: 'swoonfolk.gamespack' },
    courtPack:   { entitlement: 'court_pack',   product: 'swoonfolk.courtpack' },
  };

  const Native = {
    isNative, platform,
    storeReady: false,

    haptic(style) {
      if (P.Haptics) P.Haptics.impact({ style: String(style || 'light').toUpperCase() }).catch(() => {});
    },

    /* ---- local notifications ---- */
    async askNotifications() {
      if (!P.LocalNotifications) return false;
      try {
        const cur = await P.LocalNotifications.checkPermissions();
        if (cur.display === 'granted') return true;
        if (cur.display === 'denied') return false;
        return (await P.LocalNotifications.requestPermissions()).display === 'granted';
      } catch (e) { return false; }
    },
    notifyAt(id, title, body, at) {
      if (!P.LocalNotifications) return;
      P.LocalNotifications.schedule({ notifications: [{ id, title, body, schedule: { at: new Date(at), allowWhileIdle: true } }] }).catch(() => {});
    },
    cancelNotify(ids) {
      if (!P.LocalNotifications || !ids.length) return;
      P.LocalNotifications.cancel({ notifications: ids.map(id => ({ id })) }).catch(() => {});
    },
    onPause(fn) { if (P.App) P.App.addListener('pause', fn); },
    onResume(fn) { if (P.App) P.App.addListener('resume', fn); },
    onBack(fn) { if (P.App && platform === 'android') P.App.addListener('backButton', fn); },
    minimize() { if (P.App && P.App.minimizeApp) P.App.minimizeApp().catch(() => {}); },

    /* ---- purchases ---- */
    async initStore() {
      if (!isNative || !P.Purchases || !RC_KEYS[platform]) return false;
      try {
        await P.Purchases.configure({ apiKey: RC_KEYS[platform] });
        this.storeReady = true;
      } catch (e) { this.storeReady = false; }
      return this.storeReady;
    },
    _owned(info) {
      const active = (info && info.entitlements && info.entitlements.active) || {};
      return Object.keys(PACKS).filter(k => active[PACKS[k].entitlement]);
    },
    async owned() {
      if (!this.storeReady) return [];
      try { return this._owned((await P.Purchases.getCustomerInfo()).customerInfo); } catch (e) { return []; }
    },
    async prices() {
      if (!this.storeReady) return {};
      try {
        const ids = Object.values(PACKS).map(p => p.product);
        const { products } = await P.Purchases.getProducts({ productIdentifiers: ids });
        const out = {};
        for (const [k, p] of Object.entries(PACKS)) {
          const prod = products.find(x => x.identifier === p.product);
          if (prod) out[k] = prod.priceString;
        }
        return out;
      } catch (e) { return {}; }
    },
    // resolves to true if the pack is now owned; false if cancelled or failed
    async buy(pack) {
      if (!this.storeReady) return false;
      try {
        const { products } = await P.Purchases.getProducts({ productIdentifiers: [PACKS[pack].product] });
        if (!products.length) return false;
        const { customerInfo } = await P.Purchases.purchaseStoreProduct({ product: products[0] });
        return this._owned(customerInfo).includes(pack);
      } catch (e) { return false; } // includes the player cancelling
    },
    /* ---- consumables (sparkle packs): bought as often as you like, not restored ---- */
    async productPrices(productIds) {
      if (!this.storeReady || !productIds.length) return {};
      try {
        const { products } = await P.Purchases.getProducts({ productIdentifiers: productIds, type: 'NON_SUBSCRIPTION' });
        return Object.fromEntries(products.map(p => [p.identifier, p.priceString]));
      } catch (e) { return {}; }
    },
    // resolves true once the store confirms payment; false if cancelled or failed
    async buyProduct(productId) {
      if (!this.storeReady) return false;
      try {
        const { products } = await P.Purchases.getProducts({ productIdentifiers: [productId], type: 'NON_SUBSCRIPTION' });
        if (!products.length) return false;
        await P.Purchases.purchaseStoreProduct({ product: products[0] });
        return true;
      } catch (e) { return false; }
    },
    async restore() {
      if (!this.storeReady) return [];
      try { return this._owned((await P.Purchases.restorePurchases()).customerInfo); } catch (e) { return []; }
    },
  };

  if (isNative) {
    document.documentElement.classList.add('native', 'native-' + platform);
    if (window.SWOON_TEST_STORE) document.documentElement.classList.add('test-store'); // shows a TEST STORE badge
    if (P.StatusBar) {
      P.StatusBar.setOverlaysWebView({ overlay: true }).catch(() => {});
      // light icons on dark theme, dark icons on light theme
      const dark = () => document.documentElement.dataset.theme === 'dark' ||
        (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
      const sync = () => P.StatusBar.setStyle({ style: dark() ? 'DARK' : 'LIGHT' }).catch(() => {});
      new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
      matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync);
      setTimeout(sync, 0);
    }
    if (P.SplashScreen) window.addEventListener('load', () => P.SplashScreen.hide().catch(() => {}));
  }
  window.Native = Native;
})();
