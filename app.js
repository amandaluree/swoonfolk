/* Swoonfolk — a little romance simulator. No build step, no dependencies. */
(() => {
  'use strict';

  const SAVE_KEY = 'swoonfolk.v1';
  const OLD_KEYS = ['meetcute.v2', 'meetcute.v1']; // saves from before the rename
  const PACK = typeof HEAT_PACK !== 'undefined' ? HEAT_PACK : null;
  const MONSTERS = typeof MONSTER_PACK !== 'undefined' && Array.isArray(MONSTER_PACK.creatures) ? MONSTER_PACK : null;
  const DATES = typeof DATE_PACK !== 'undefined' && DATE_PACK.venues ? DATE_PACK : null;
  const GPACK = typeof GAMES_PACK !== 'undefined' && GAMES_PACK.games ? GAMES_PACK : null;
  let gpRun = null; // the Games Pack game on screen: { view, el, inst }
  // phone features from native.js; everything no-ops on the website
  const NATIVE = window.Native || { isNative: false, storeReady: false, haptic() {}, askNotifications: async () => false };
  // Date Pack venues join VENUES (so past dates always resolve) but are only offered once unlocked
  if (DATES) Object.entries(DATES.venues).forEach(([k, v]) => { VENUES[k] = { ...v, pack: true }; });
  const venueOpen = ([, v]) => !v.special && (!v.pack || state.datePack);
  // special dates (special-dates.js): bigger nights booked with sparkles; they live in VENUES so dates just work
  const SPECIALS = typeof SPECIAL_DATES !== 'undefined' ? SPECIAL_DATES : {};
  Object.entries(SPECIALS).forEach(([k, v]) => { VENUES[k] = { ...v, special: true }; });
  // bonus chapters (bonus-*.js): unlocked with sparkles once a character's main story is done
  const BONUS = { ...(typeof BONUS_A !== 'undefined' ? BONUS_A : {}), ...(typeof BONUS_B !== 'undefined' ? BONUS_B : {}) };
  const BONUS_BY_TYPE = typeof BONUS_PACKS !== 'undefined' ? BONUS_PACKS : {};
  const BONUS_COST = 40;
  const FIRST_STORY_GIFT = 200; // one-time sparkles for finishing your first main story, toward a dating pack
  const STORY = { ...(typeof STORIES !== 'undefined' ? STORIES : {}) };
  const DARK = typeof DARK_PACK !== 'undefined' && Array.isArray(DARK_PACK.creatures) ? DARK_PACK : null;
  const COURT_LIST = [...(typeof COURT_A !== 'undefined' ? COURT_A : []), ...(typeof COURT_B !== 'undefined' ? COURT_B : [])];
  const COURT = COURT_LIST.length ? { creatures: COURT_LIST } : null;
  /* Cast packs (Monster Pack, Dark Romance Pack): each character type comes in
     male / female / nonbinary versions that share a personality and story.
     Each version becomes its own character; the player picks one per type. */
  const CAST_PACKS = [
    { key: 'monsterPack', name: 'Monster Pack', cls: 'mp', data: MONSTERS, minAge: 0,
      blurb: n => `${n} creatures to date: ${n_list(MONSTERS, 's')}. Each with their own story.`,
      pickHint: "Pick who you'd like to meet: ♂ male, ♀ female or ⚲ non-binary. You can swap anyone you haven't messaged yet.",
      unlocked: '🐺 Monster Pack unlocked', joining: n => `${n} creature${n > 1 ? 's are' : ' is'} checking out your profile…` },
    { key: 'darkPack', name: 'Dark Romance Pack', cls: 'kp', data: DARK, minAge: 16,
      blurb: n => `${n} dangerous hearts: ${n_list(DARK)}. Loyal, protective, and trouble in the best way.`,
      pickHint: "Pick who you'd like to meet: ♂ male, ♀ female or ⚲ non-binary. Skip 🔪 Danger & crime under topics to keep it lighter.",
      unlocked: '🌹 Dark Romance Pack unlocked', joining: n => `${n} dangerous match${n > 1 ? 'es are' : ' is'} checking out your profile…` },
    { key: 'courtPack', name: 'Fantasy Court Pack', cls: 'fc', data: COURT, minAge: 0,
      blurb: n => `${n} courtiers from the Court of Aurelle: ${n_list(COURT)}. They found the app through a magic mirror.`,
      pickHint: "Pick who you'd like to meet: ♂ male, ♀ female or ⚲ non-binary. You can swap anyone you haven't messaged yet.",
      unlocked: '👑 Fantasy Court Pack unlocked', joining: n => `${n} courtier${n > 1 ? 's are' : ' is'} stepping through the Mirror…` },
  ].filter(p => p.data);
  function n_list(pack, s = '') { // lower-case, but keep acronyms like "MC"
    return pack.creatures.map(t => t.creature.split(' ').map(w => w === w.toUpperCase() ? w : w.toLowerCase()).join(' ') + s).join(', ');
  }
  const CAST_BY_KEY = Object.fromEntries(CAST_PACKS.map(p => [p.key, p]));
  const CREATURE_TYPES = CAST_PACKS.flatMap(p => p.data.creatures.map(t => Object.assign(t, { pack: p.key })));
  const CREATURES = [];
  CREATURE_TYPES.forEach(t => Object.entries(t.variants).forEach(([g, v]) => {
    const id = `${t.type}_${g}`, pr = PRONOUN_SETS[v.prUse || v.pronouns] || PRONOUN_SETS['they/them'];
    const own = s => s.replace(/\{(name|[cC]they|[cC]them|[cC]their|[cC]theyre)\}/g, (m, k) => {
      if (k === 'name') return v.name;
      const val = pr[k.slice(1).toLowerCase()];
      return k[0] === 'C' ? val.charAt(0).toUpperCase() + val.slice(1) : val;
    });
    CREATURES.push({ id, type: t.type, name: v.name, age: t.age, gender: g, pronouns: v.pronouns, prUse: v.prUse,
      archetype: t.archetype, creature: v.creature || t.creature, hobbies: t.hobbies, venue: t.venue, emoji: v.emoji || t.emoji,
      colors: v.colors || t.colors, job: own(t.job), bio: own(t.bio), opener: t.opener, chat: t.chat || null,
      addon: t.addon || (typeof TYPE_ADDONS !== 'undefined' ? TYPE_ADDONS[t.type] : null) });
    LOOKS[id] = v.look || {};
    FAV_GIFTS[id] = t.favGift;
    STORY[id] = t.stories;
  }));
  // pack types can carry their bonus chapters inline (Fantasy Court)
  CREATURE_TYPES.forEach(t => { if (t.bonus && !BONUS_BY_TYPE[t.type]) BONUS_BY_TYPE[t.type] = t.bonus; });
  const $screen = document.getElementById('screen');
  const $toast = document.getElementById('toast');
  // avatars are drawn on the device (vendor/avatars.js); the DiceBear web API is only a fallback
  const avatarSrc = params => window.SwoonAvatar ? window.SwoonAvatar(params) : AVATAR_API + '?' + new URLSearchParams(params);
  const CHAR = Object.fromEntries([...CHARACTERS, ...CREATURES].map(c => [c.id, {
    ...c,
    pr: PRONOUN_SETS[c.prUse || c.pronouns],
    get img() {
      if (this._img) return this._img;
      const look = { ...AVATAR_BASE, ...(LOOKS[c.id] || {}) };
      // an eyewear add-on (goggles, mask) replaces the avatar's own glasses, so nobody wears two pairs
      if (c.addon && typeof AVATAR_ADDONS !== 'undefined' && AVATAR_ADDONS[c.addon]?.eyewear) look.accessoriesProbability = '0';
      let src = avatarSrc({ seed: c.id, ...look });
      // pack creatures wear an add-on piece (wolf ears, fangs...) from addons.js
      if (c.addon && typeof withAddon === 'function') src = withAddon(src, c.addon, look);
      return (this._img = src);
    },
  }]));
  // the main cast's own early replies and reaction lines (cast-chat-*.js); pack characters carry theirs inline
  const CAST_CHAT = { ...(typeof CAST_CHAT_A !== 'undefined' ? CAST_CHAT_A : {}), ...(typeof CAST_CHAT_B !== 'undefined' ? CAST_CHAT_B : {}) };
  Object.entries(CAST_CHAT).forEach(([id, v]) => { if (CHAR[id] && !CHAR[id].chat) CHAR[id].chat = v; });
  // how they react to a reply: their own lines most of the time, their archetype's shared pool otherwise
  const lastReact = {}; // never the same reaction twice in a row from one person
  function reactLine(c, lvl) {
    const own = c.chat && c.chat.reactions && c.chat.reactions[lvl];
    const pool = own && own.length && Math.random() < 0.65 ? own : ARCHETYPES[c.archetype].reactions[lvl];
    const fresh = pool.filter(l => l !== lastReact[c.id]);
    return (lastReact[c.id] = pick(fresh.length ? fresh : pool));
  }
  const HOBBY = Object.fromEntries(HOBBIES.map(h => [h.id, h]));
  const POINTS = { love: 2, ok: 1, meh: 0 };
  const ONBOARD = ['welcome', 'name', 'gender', 'pronouns', 'avatar', 'interests', 'hobbies', 'vibe', 'details', 'spice'];
  const GIFT = Object.fromEntries(GIFTS.map(g => [g.id, g]));
  /* Sparkle shop (phone apps only). Consumable in-app purchases; the starter bundle is once per device. */
  const SPARKLE_PACKS = [
    { id: 'starter', product: 'swoonfolk.starter', sparkles: 300, wish: 1, once: true, emoji: '🎁', name: 'Starter Bundle', tag: '3× value · one time only', fallback: '$0.99' },
    { id: 'small', product: 'swoonfolk.sparkles120', sparkles: 120, emoji: '✨', name: 'Handful of Sparkles', fallback: '$0.99' },
    { id: 'medium', product: 'swoonfolk.sparkles400', sparkles: 400, emoji: '🫙', name: 'Jar of Sparkles', tag: 'Popular', fallback: '$2.99' },
    { id: 'large', product: 'swoonfolk.sparkles900', sparkles: 900, emoji: '🌠', name: 'Sparkle Shower', tag: 'Best value', fallback: '$4.99' },
  ];
  // a special gift that comes with the starter bundle: counts triple and they never forget it
  GIFT.wish = { id: 'wish', name: 'Wish in a Jar', emoji: '💫', cost: 0, boost: 6, special: true };
  const WISH_REACTIONS = [
    'A wish in a jar?? Okay, I\'m keeping this on my nightstand forever. What do I wish for? ...Already came true, honestly. 💫',
    'You gave me a WISH. Nobody\'s ever given me a wish. I\'m saving it for something really, really good. Maybe us. 🥹',
    'It\'s glowing. Why is it glowing? Why am I crying? Thank you. 💫',
  ];
  const HINT_COST = 5, UNDO_COST = 10;
  // when you type your own reply they can't predict it, so they answer warmly but vaguely
  const TYPED_REPLIES = [
    "Ha, okay. Not sure what I expected, but I like that you said it.",
    "Interesting. You're full of surprises, aren't you? 😄",
    "Hm. I'm going to be thinking about that one for a while.",
    "Okay, that is a very you answer. Noted. Filed. Treasured.",
    "Not what I saw coming, but honestly? I'm into it.",
    "I genuinely don't know what to say to that, and I mean it as a compliment.",
    "Ha! Fair enough. You keep me on my toes.",
    "Well. Now I have follow-up questions. Later. 😏",
  ];
  const TALK_BY_ID = {};
  TALK.forEach((tier, i) => tier.forEach(q => { q.tier = i; q.topics = TALK_TOPICS[q.id] || []; TALK_BY_ID[q.id] = q; }));
  if (PACK) PACK.talk.forEach(q => { q.tier = 5; q.pack = true; q.topics = q.topics || []; TALK_BY_ID[q.id] = q; });

  /* ---------- state ----------
     The save holds device-wide settings (sparkles, spice, age check, theme)
     plus up to MAX_PROFILES "slots". Each slot is one persona with its own
     matches. state.profile / matches / order / queue always point at the
     active slot. */
  const MAX_PROFILES = 3;
  let state = hydrate(load() || freshState());
  let view = state.profile ? { screen: 'home' } : { screen: 'onboard', step: 0, draft: freshDraft() };
  let busy = false;
  let dripTimer = null;

  function freshSlot() { return { profile: null, matches: {}, order: [], queue: [] }; }
  function freshState() {
    return { slots: [freshSlot()], active: 0, sparkles: SPARKLE_REWARDS.start, spice: 1, ageOk: false, theme: 'auto',
      heatPack: false, textSize: 'm', reduceMotion: false, streak: { last: null, count: 0 }, lastActive: Date.now() };
  }
  function hydrate(s) {
    if (!s.slots) { // migrate the old single-profile save
      const old = s;
      s = freshState();
      s.slots[0] = { profile: old.profile || null, matches: old.matches || {}, order: old.order || [], queue: old.queue || [] };
      ['sparkles', 'spice', 'ageOk', 'theme'].forEach(k => { if (old[k] != null) s[k] = old[k]; });
    }
    if (!s.slots[s.active]) s.active = 0;
    if (!s.streak) s.streak = { last: null, count: 0 };
    if (!s.textSize) s.textSize = 'm';
    if (s.age == null && s.ageOk) s.age = 18; // older saves only had an 18+ yes/no
    if (s.spice > 4) s.spice = 4;              // level 5 (Heat Pack) isn't out yet
    s.slots.forEach(sl => { if (sl.profile && !sl.profile.skipTopics) sl.profile.skipTopics = []; });
    for (const k of ['profile', 'matches', 'order', 'queue']) {
      Object.defineProperty(s, k, {
        get() { return this.slots[this.active][k]; },
        set(v) { this.slots[this.active][k] = v; },
        enumerable: false, configurable: true,
      });
    }
    return s;
  }
  function freshDraft() {
    return { look: randomLook(), name: '', gender: null, genderText: '', pronouns: null, c_they: '', c_them: '', c_their: '', interests: [], hobbies: [], vibe: null, details: {} };
  }
  function load() {
    try {
      let s = localStorage.getItem(SAVE_KEY);
      for (const k of OLD_KEYS) if (!s) s = localStorage.getItem(k);
      return s ? JSON.parse(s) : null;
    } catch (e) { return null; }
  }
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } }

  /* ---------- helpers ---------- */
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  function fill(str, ctx) {
    return str.replace(/\{(\w+)\}/g, (m, k) => {
      if (k in ctx) return ctx[k];
      const lower = k.charAt(0).toLowerCase() + k.slice(1);
      return lower in ctx ? cap(String(ctx[lower])) : m;
    });
  }
  function sharedHobbies(c) { return c.hobbies.filter(h => state.profile.hobbies.includes(h)); }
  const hobbyId = c => sharedHobbies(c)[0] || state.profile.hobbies[0]; // the hobby their first question is about
  function hobbyFor(c) { return HOBBY[hobbyId(c)].phrase; }
  // your answers to that question: a character's own lines are written for their first hobby
  function hobbyAnswers(c) {
    const own = c.chat && c.chat.hobbyReplies, h = hobbyId(c);
    if (own && h === c.hobbies[0]) return own;
    return CHAT.hobbyByType[h] || own || CHAT.hobbyReplies;
  }
  function ctxFor(c) {
    const p = state.profile;
    return {
      name: c.name, pname: p.name, hobby: hobbyFor(c), venue: VENUES[c.venue].name.toLowerCase(),
      they: p.pr.they, them: p.pr.them, their: p.pr.their, theyre: p.pr.theyre,
      cthey: c.pr.they, cthem: c.pr.them, ctheir: c.pr.their, ctheyre: c.pr.theyre,
    };
  }
  const say = (c, str) => esc(fill(str, ctxFor(c)));

  // small stable hash, so the same character + question always behaves the same way
  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  const TONES = ['sweet', 'witty', 'bold'];
  // With a question key, about 4 in 10 questions get a different favorite tone than the
  // character's personality, so nobody only ever likes 🔥 (or 💗, or 😏) answers.
  function toneTaste(c, key) {
    const a = ARCHETYPES[c.archetype];
    const h = key ? hashStr(c.id + '|' + key) : 0;
    if (!key || h % 10 >= 4) return { loves: a.loves, dislikes: a.dislikes, shifted: false };
    const loves = TONES.filter(t => t !== a.loves)[(h >> 4) % 2];
    return { loves, dislikes: TONES.find(t => t !== loves && t !== a.loves), shifted: true };
  }
  function toneLevel(c, tone, key) {
    const t = toneTaste(c, key);
    return tone === t.loves ? 'love' : tone === t.dislikes ? 'meh' : 'ok';
  }
  // reaction lines are flavored by the tone they answer ("adorably earnest" fits a sweet reply),
  // so on a shifted question borrow the lines of the personality that reacts to that tone the same way
  function toneReactions(c, tone, lvl, key) {
    if (!toneTaste(c, key).shifted || lvl === 'ok') return null;
    const a = Object.values(ARCHETYPES).find(x => (lvl === 'love' ? x.loves : x.dislikes) === tone);
    return a ? a.reactions[lvl] : null;
  }
  // which question a plain chat reply is answering (the key for toneLevel)
  const qKey = m => m.step >= 3 && m.pendingQ ? 'q:' + m.pendingQ : 'step' + m.step;
  const hobbyQ = c => { const list = sharedHobbies(c).length ? CHAT.hobbyShared : CHAT.hobbyOther; return list[hashStr(c.id) % list.length]; };
  function avatar(c, size = 48) {
    // emoji shows underneath as a fallback if the avatar image can't load (e.g. offline)
    // pack characters get a pack-colored frame (their add-on piece shows what they are)
    const t = c.creature && CREATURE_TYPES.find(x => x.type === c.type);
    const pk = t && CAST_BY_KEY[t.pack] ? ' pk pk-' + CAST_BY_KEY[t.pack].cls : '';
    return `<div class="av${pk}" style="--a:${c.colors[0]};--b:${c.colors[1]};--s:${size}px"${t ? ` title="${esc(c.creature)}"` : ''}><span>${c.emoji}</span>` +
      `<img src="${esc(c.img)}" alt="" loading="lazy" onerror="this.remove()"></div>`;
  }
  function hearts(aff) {
    const n = Math.max(0, Math.min(5, Math.round(aff / 5)));
    return `<span class="hearts" title="Affection" role="img" aria-label="Affection ${n} of 5 hearts">` + '♥'.repeat(n) + '<span class="dim">' + '♥'.repeat(5 - n) + '</span></span>';
  }
  /* ----- player avatar ----- */
  const OPT = Object.fromEntries(AVATAR_OPTIONS.map(o => [o.key, o]));
  const THUMB_BASE = { skinColor: 'edb98a', top: 'shortFlat', hairColor: '4a312c', clothing: 'hoodie', clothesColor: '65c9ff', eyes: 'happy', mouth: 'smile' };
  function randomLook() {
    const look = Object.fromEntries(AVATAR_OPTIONS.map(o => [o.key, pick(o.values.filter(v => v !== 'none'))]));
    look.facialHair = Math.random() < 0.3 ? look.facialHair : 'none';
    look.accessories = Math.random() < 0.3 ? look.accessories : 'none';
    look.eyes = 'happy'; look.mouth = 'smile';
    return look;
  }
  function lookUrl(look, seed = 'player') {
    const p = { seed, eyebrows: 'defaultNatural' };
    for (const [k, v] of Object.entries(look)) {
      if (v === 'none') {
        if (k === 'top') p.topProbability = '0';
        if (k === 'facialHair') p.facialHairProbability = '0';
        if (k === 'accessories') p.accessoriesProbability = '0';
      } else {
        p[k] = v;
        if (k === 'facialHair') p.facialHairProbability = '100';
        if (k === 'accessories') p.accessoriesProbability = '100';
        if (k === 'top') p.topProbability = '100';
      }
    }
    if (!('facialHair' in look)) p.facialHairProbability = '0';
    if (!('accessories' in look)) p.accessoriesProbability = '0';
    return avatarSrc(p);
  }
  function playerAvatar(size = 48, p = state.profile) {
    const img = p && p.look ? `<img src="${esc(lookUrl(p.look))}" alt="" onerror="this.remove()">` : '';
    return `<div class="av me-av-sm" style="--a:#ff8fb1;--b:#a98bff;--s:${size}px"><span class="initial">${esc((p ? p.name : '?').charAt(0).toUpperCase())}</span>${img}</div>`;
  }
  function renderBuilder(look) {
    return `
      <div class="builder">
        <div class="b-preview">
          <div class="av big" style="--a:#ff8fb1;--b:#a98bff;--s:150px"><img src="${esc(lookUrl(look))}" alt="Your avatar"></div>
          <button class="btn soft" data-act="randomLook">🎲 Surprise me</button>
        </div>
        ${AVATAR_OPTIONS.map(o => `
          <h4>${o.label}</h4>
          <div class="b-opts ${o.kind}">${o.values.map(v => {
            const on = look[o.key] === v ? 'on' : '';
            if (o.kind === 'color') return `<button class="sw ${on}" style="background:#${v}" data-act="look" data-arg="${o.key}:${v}" aria-label="${o.label} #${v}"></button>`;
            const thumb = v === 'none' ? '<span class="none">✕</span>'
              : `<img src="${esc(lookUrl({ ...THUMB_BASE, [o.key]: v }, 'thumb'))}" alt="" loading="lazy">`;
            return `<button class="th ${on}" data-act="look" data-arg="${o.key}:${v}" aria-label="${o.label}: ${v}">${thumb}</button>`;
          }).join('')}</div>`).join('')}
      </div>`;
  }
  function renderAvatarEdit() {
    return `
      <header class="chat-head"><button class="back" data-act="me" aria-label="Back">‹</button>
        <div class="who"><b>Edit avatar</b></div><button class="btn primary" data-act="saveLook">Save</button></header>
      <div class="pad">${renderBuilder(view.look)}</div>`;
  }

  function wallet() { return `<button class="wallet" data-act="earn" aria-label="Earn sparkles">✨ ${state.sparkles} <b>+</b></button>`; }

  /* relationships & heat: 0 sweet, 1 flirty, 2 spicy */
  const REL = Object.fromEntries(RELATIONSHIPS.map(r => [r.id, r]));
  const relOf = m => REL[m.rel] || REL.strangers;
  /* spice: the player's 0–5 pepper setting; above 1 only counts once they've confirmed 18+ */
  /* the highest level the player's age allows (age is asked once); level 5 is the Heat Pack */
  function ageMax() {
    const a = state.age || 0;
    return SPICE_LEVELS.reduce((mx, l, i) => (!l.pack || (state.heatPack && PACK)) && a >= l.age ? i : mx, 0);
  }
  function spice() { return Math.min(state.spice, ageMax()); }
  function relAvailable(r, m) {
    if (r.adult && spice() < 3) return false;
    // a polycule needs at least one other person you're already together with
    if (r.poly) return Object.values(state.matches).some(x => x !== m && isActive(x) && POLY_OK.includes(x.rel));
    return true;
  }
  function relUnlocked(m, r) { return m.affection >= r.min && m.dates >= r.dates; }
  function heat(m) { return Math.min(relOf(m).heat, spice()); } // the ceiling for this match
  /* warmth: how far the conversation has actually gone. It rises when you flirt back
     boldly and cools with sweet answers, one level at a time, and never passes
     what they've checked in about by more than one step (that triggers a check-in). */
  const warmthOf = m => m.warmth != null ? m.warmth : Math.min(heat(m), Math.max(1, m.consented || 0));
  function warm(m, d) { m.warmth = Math.max(0, Math.min(heat(m), (m.consented || 0) + 1, warmthOf(m) + d)); }
  function curHeat(m) { return Math.min(heat(m), Math.floor(warmthOf(m)), m.consented || 0); }
  const peppers = n => n > 0 ? '🌶️'.repeat(n) : '🌱';
  function spicePicker() {
    const s = spice();
    const v = view.ageAsk != null ? SPICE_LEVELS[view.ageAsk] : view.ageNote != null ? SPICE_LEVELS[view.ageNote] : null;
    const ask = view.ageAsk != null ? `
      <div class="age-card">
        <b>How old are you?</b>
        <p>${v.label} is for ${v.age}+. We'll only ask once, and it decides which levels you can pick.</p>
        <div class="btn-row wrap">${AGE_OPTIONS.map(o => `<button class="btn soft" data-act="setAge" data-arg="${o.age}">${o.label}</button>`).join('')}</div>
      </div>` : view.ageNote != null ? `
      <div class="age-card"><b>🔒 ${v.label} is for ${v.age}+</b><p>You can go up to ${SPICE_LEVELS[ageMax()].label} (${ageMax()} ${ageMax() === 1 ? 'pepper' : 'peppers'}).</p></div>` : '';
    return `
      <div class="peppers">${SPICE_LEVELS.map((l, i) => {
        if (l.pack && !(state.heatPack && PACK)) return ''; // the Heat Pack level only shows once it exists
        const badge = l.age && (state.age || 0) < l.age ? `<i>${l.age}+</i>` : '';
        return `<button class="pep ${i === s ? 'cur' : ''} ${i > 0 && i <= s ? 'on' : ''}" data-act="setSpice" data-arg="${i}"
          aria-label="Spice level ${i}: ${l.label}" aria-pressed="${i === s}">
          ${i === 0 ? '🌱' : l.pack ? '🔥' : '🌶️'}${badge}</button>`;
      }).join('')}</div>
      <p class="pep-label"><b>${s} ${s === 1 ? 'pepper' : 'peppers'} · ${SPICE_LEVELS[s].label}</b><br>${SPICE_LEVELS[s].desc}</p>
      ${ask}`;
  }
  function setSpice(n) {
    const lvl = SPICE_LEVELS[n];
    view.ageAsk = null; view.ageNote = null;
    if (lvl.pack && !(state.heatPack && PACK)) return; // Heat Pack isn't out
    if (lvl.age && state.age == null) { view.ageAsk = n; render(); return; }
    if ((state.age || 0) < lvl.age) { view.ageNote = n; render(); return; }
    state.spice = n;
    // adult-only relationships fall back to Dating if spice drops below 3
    if (spice() < 3) Object.values(state.matches).forEach(m => { if (REL[m.rel] && REL[m.rel].adult) m.rel = 'dating'; });
    save(); render();
  }
  function unlockedCount(m) { return RELATIONSHIPS.filter(r => relAvailable(r, m) && relUnlocked(m, r)).map(r => r.id); }
  function addAffection(id, n) {
    const m = state.matches[id];
    const before = unlockedCount(m);
    m.affection += n;
    notifyUnlocks(id, before);
    checkStory(id);
  }
  function notifyUnlocks(id, before) {
    const m = state.matches[id], c = CHAR[id];
    const fresh = unlockedCount(m).filter(r => !before.includes(r));
    if (!fresh.length) return;
    const newest = REL[fresh[fresh.length - 1]];
    const text = `🔓 You can now be "${newest.label}" with ${c.name}`;
    m.log.push({ from: 'sys', text });
    toast(c, text, 'Visit their profile to change what you two are.', () => go({ screen: 'char', id }));
  }
  function earn(n) { state.sparkles += n; save(); }
  /* Earn-page activities only pay out a few times an hour (per device), so sparkles can't be farmed.
     You can always keep playing; extra rounds just don't pay. Solo pack puzzles use 'solo:<id>'. */
  const EARN_LIMITS = { memory: 1, scramble: 5, game: 3, solo: 1 }; // paid rounds per hour
  const EARN_WINDOW = 60 * 60 * 1000;
  function earnTimes(key) {
    const log = state.earnLog || (state.earnLog = {});
    const t = Date.now();
    return (log[key] = (log[key] || []).filter(x => t - x < EARN_WINDOW && x <= t));
  }
  const earnLeft = key => Math.max(0, (EARN_LIMITS[key.split(':')[0]] || 1) - earnTimes(key).length);
  function earnWaitMin(key) { // minutes until the next paid round opens up
    const times = earnTimes(key);
    return times.length ? Math.max(1, Math.ceil((times[0] + EARN_WINDOW - Date.now()) / 60000)) : 0;
  }
  function takeEarn(key) { if (!earnLeft(key)) return false; earnTimes(key).push(Date.now()); return true; }
  const earnCost = (key, label) => earnLeft(key) ? label : `⏳ ${earnWaitMin(key)} min`;
  const cappedNote = key => `<p class="hint center">That round was just for fun. Sparkles come back in ${earnWaitMin(key)} min.</p>`;

  /* ----- time gate: per-person energy, then a rest ----- */
  const now = () => Date.now();
  function resting(m) { return !!(m && m.restUntil && now() < m.restUntil); }
  function energyOf(m) { return m.energy == null ? TIME_GATE.energy : m.energy; }
  function spend(id, kind) {
    const m = state.matches[id];
    if (!m) return;
    m.energy = energyOf(m) - TIME_GATE.costs[kind];
    if (m.energy <= 0) m.tired = true; // they'll sign off once this activity wraps up
    save();
  }
  function settle(id, m = state.matches[id]) {
    if (!m || !m.tired) return;
    m.tired = false;
    m.energy = TIME_GATE.energy;
    m.restUntil = now() + TIME_GATE.restMinutes * 60000;
    m.log.push({ from: 'them', text: pick(TIME_GATE.signoff) });
    if (NATIVE.isNative && !state.notifyAsked) { // the first time someone heads off, offer a heads-up when they're back
      state.notifyAsked = true;
      NATIVE.askNotifications().then(ok => { state.notify = ok; save(); });
    }
    save();
    if (state.matches[id] === m) { refreshChat(id); if (view.screen === 'home') render(); }
  }
  function restLeft(m) {
    const s = Math.max(0, Math.ceil((m.restUntil - now()) / 1000));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }
  const restClock = m => `<span data-until="${m.restUntil}">${restLeft(m)}</span>`;
  function restBanner(c, m) {
    return `<div class="rest">
      <b>💤 ${c.name} is away</b>
      <span>Back in ${restClock(m)}. Chat with someone else, or send a 🎁 gift in the meantime.</span>
      <div class="btn-row"><button class="btn soft" data-act="home">Other matches</button>
        ${state.sparkles >= TIME_GATE.skipCost || !shopOpen()
          ? `<button class="btn primary" data-act="skipRest" ${state.sparkles >= TIME_GATE.skipCost ? '' : 'disabled'}>⏩ Skip · ✨${TIME_GATE.skipCost}</button>`
          : '<button class="btn primary" data-act="earn">✨ Get sparkles</button>'}</div>
    </div>`;
  }
  // tick every second: update countdowns, and let the player know when someone's back
  setInterval(() => {
    document.querySelectorAll('[data-until]').forEach(el => { el.textContent = restLeft({ restUntil: Number(el.dataset.until) }); });
    if (!state.profile) return;
    for (const [id, m] of Object.entries(state.matches)) {
      if (m.restUntil && now() >= m.restUntil) {
        m.restUntil = 0; save();
        toast(CHAR[id], `${CHAR[id].name} is back 💬`, 'Free to chat again.', () => openChat(id));
        if (['home', 'gamePick'].includes(view.screen) || (view.screen === 'chat' && view.id === id)) render();
      }
    }
  }, 1000);

  /* ----- memory scrapbook ----- */
  function remember(id, emoji, title, text) {
    const m = state.matches[id];
    if (!m) return;
    (m.memories = m.memories || []).push({ emoji, title, text, at: now() });
  }
  const fmtDate = t => new Date(t).toLocaleDateString([], { month: 'short', day: 'numeric' });

  /* ----- boundaries & consent ----- */
  const skips = () => (state.profile && state.profile.skipTopics) || [];
  const okTopics = topics => !(topics || []).some(t => skips().includes(t));
  const consented = m => m.consented || 0;
  function talkTier(m) { return curHeat(m); }
  // they check in once your flirting has warmed things past what you've agreed to
  function needsConsent(m) { return Math.min(heat(m), Math.floor(warmthOf(m))) > consented(m) && !m.declined; }
  function tierPool(t) {
    const base = t === 5 && state.heatPack && PACK && PACK.talk.length ? PACK.talk : TALK[t];
    return base.filter(q => okTopics(q.topics));
  }

  /* ----- storylines ----- */
  const isActive = m => m && !m.ended;
  function storyNext(id) {
    const m = state.matches[id], chs = STORY[id] || [];
    if (!m || m.ended || m.storyDone) return null;
    const done = m.chapters || [];
    const left = chs.map((ch, i) => i).filter(i => !done.includes(i) && okTopics(chs[i].topics));
    if (!left.length) return null;
    const idx = left[0];
    const g = STORY_GATES[Math.min(done.length, STORY_GATES.length - 1)];
    return { idx, ch: chs[idx], num: done.length + 1, gate: g, last: left.length === 1,
      open: m.affection >= g.affection && m.dates >= g.dates };
  }
  function checkStory(id) {
    const s = storyNext(id), m = state.matches[id];
    if (!s || !s.open) return;
    m.storyNoted = m.storyNoted || [];
    if (m.storyNoted.includes(s.idx)) return;
    m.storyNoted.push(s.idx);
    m.log.push({ from: 'sys', text: `📖 New chapter with ${CHAR[id].name}: ${s.ch.emoji} ${s.ch.title}` });
    save();
    setTimeout(() => toast(CHAR[id], `📖 New chapter: ${s.ch.title}`, `Something's going on with ${CHAR[id].name}.`, () => openChat(id)), 1800);
  }
  const bonusFor = id => BONUS[id] || (CHAR[id] && CHAR[id].type && BONUS_BY_TYPE[CHAR[id].type]) || [];
  const runChapters = (id, run) => run.bonus ? bonusFor(id) : STORY[id];
  const storyBeat = m => m.storyRun && runChapters(m.id, m.storyRun) ? runChapters(m.id, m.storyRun)[m.storyRun.idx].beats[m.storyRun.beat] : null;
  function bonusNext(id) {
    const m = state.matches[id];
    if (!m || m.ended || !m.storyDone || m.storyRun) return null;
    const chs = bonusFor(id), done = m.bonusDone || [];
    const idx = chs.findIndex((ch, i) => !done.includes(i) && okTopics(ch.topics));
    if (idx < 0) return null;
    return { idx, ch: chs[idx], paid: (m.bonusPaid || []).includes(idx) };
  }
  function bonusButton(c, m) {
    const b = bonusNext(c.id);
    if (!b) return '';
    const can = b.paid || state.sparkles >= BONUS_COST;
    return `<button class="btn story-btn bonus" data-act="playBonus" ${can ? '' : 'disabled'}>🌟 Bonus chapter: ${b.ch.emoji} ${esc(b.ch.title)} <small>${b.paid ? 'Unlocked' : '✨' + BONUS_COST} · ⚡${TIME_GATE.costs.story}</small></button>
      ${can ? '' : `<button class="btn ghost game-link" data-act="earn">✨ Need ${BONUS_COST - state.sparkles} more sparkles for the bonus chapter</button>`}`;
  }
  async function playBonus() {
    if (busy) return;
    const id = view.id, m = state.matches[id], b = bonusNext(id);
    if (!b || resting(m)) return;
    if (!b.paid) {
      if (state.sparkles < BONUS_COST) return;
      state.sparkles -= BONUS_COST;
      (m.bonusPaid = m.bonusPaid || []).push(b.idx); // paid once, even if they get tired mid-chapter
    }
    busy = true;
    spend(id, 'story');
    m.storyRun = { idx: b.idx, beat: 0, score: 0, bonus: true };
    m.log.push({ from: 'sys', text: `🌟 Bonus chapter: ${b.ch.emoji} ${b.ch.title}` });
    save(); refreshChat(id);
    await storyAdvance(id, m);
  }
  async function playStory() {
    if (busy) return;
    const id = view.id, m = state.matches[id], s = storyNext(id);
    if (!s || !s.open || resting(m)) return;
    busy = true;
    spend(id, 'story');
    m.storyRun = { idx: s.idx, beat: 0, score: 0, num: s.num };
    m.log.push({ from: 'sys', text: `📖 Chapter ${s.num}: ${s.ch.emoji} ${s.ch.title}` });
    save(); refreshChat(id);
    await storyAdvance(id, m);
  }
  async function storyAdvance(id, m) {
    busy = true;
    const run = m.storyRun, ch = runChapters(id, run)[run.idx];
    while (run.beat < ch.beats.length && ch.beats[run.beat].them) {
      const text = ch.beats[run.beat].them;
      await sleep(350);
      await theyType(id, 800 + Math.min(1600, text.length * 15), text);
      run.beat++; save();
    }
    if (run.beat < ch.beats.length) { busy = false; refreshChat(id); return; } // waiting on the player
    await finishChapter(id, m);
  }
  async function storyChoice(idx) {
    const id = view.id, m = state.matches[id], c = CHAR[id], beat = storyBeat(m);
    const ch = beat && beat.choices && beat.choices[idx];
    if (!ch || busy) return;
    busy = true;
    const lvl = toneLevel(c, ch.tone);
    m.storyRun.score += POINTS[lvl];
    m.log.push({ from: 'me', text: fill(ch.text, ctxFor(c)) });
    m.storyRun.beat++; save(); refreshChat(id);
    await theyType(id, 1200, ch.reply);
    await storyAdvance(id, m);
  }
  async function finishChapter(id, m) {
    if (m.storyRun.bonus) return finishBonus(id, m);
    const c = CHAR[id], chs = STORY[id], run = m.storyRun, ch = chs[run.idx];
    const last = storyNext(id).last;
    m.chapters = [...(m.chapters || []), run.idx];
    m.storyRun = null;
    earn(STORY_REWARD.sparkles);
    remember(id, ch.emoji, ch.keepsake.title, ch.keepsake.text);
    m.log.push({ from: 'sys', text: `📒 Chapter ${run.num} complete. Saved to your memories: “${ch.keepsake.title}” · +✨${STORY_REWARD.sparkles}` });
    save(); refreshChat(id);
    addAffection(id, STORY_REWARD.affection + run.score);
    if (last) {
      const ending = (chs.find(x => x.ending) || {}).ending;
      if (ending) {
        const close = m.affection >= 30 || run.score >= 3;
        await sleep(900);
        await theyType(id, 1800, close ? ending.close : ending.apart);
        remember(id, '💫', close ? `${c.name}'s story: together` : `${c.name}'s story: the end`, fill(close ? ending.close : ending.apart, ctxFor(c)));
      }
      m.storyDone = true;
      m.log.push({ from: 'sys', text: `💫 You finished ${c.name}'s story. You can keep chatting and dating as long as you like.` });
      if (bonusNext(id)) m.log.push({ from: 'sys', text: `🌟 Bonus chapters with ${c.name} are now open. Find them under the chat for ✨${BONUS_COST} each.` });
      const gift = !state.firstStoryGift; // once per device (sparkles are shared by every profile)
      if (gift) {
        state.firstStoryGift = true;
        earn(FIRST_STORY_GIFT);
        m.log.push({ from: 'sys', text: `🎉 Your first finished story! Here's ✨${FIRST_STORY_GIFT} toward your first dating pack.` });
      }
      save();
      if (gift) {
        NATIVE.haptic('medium');
        toast(null, `🎉 First story finished · +✨${FIRST_STORY_GIFT}`, 'A gift toward your first dating pack. Tap to see the packs.', () => go({ screen: 'packs', from: 'home' }));
      }
    }
    busy = false;
    settle(id, m);
    refreshChat(id);
  }
  async function finishBonus(id, m) {
    const run = m.storyRun, ch = bonusFor(id)[run.idx];
    m.bonusDone = [...(m.bonusDone || []), run.idx];
    m.storyRun = null;
    remember(id, ch.emoji, ch.keepsake.title, ch.keepsake.text);
    m.log.push({ from: 'sys', text: `🌟 Bonus chapter complete. Saved to your memories: “${ch.keepsake.title}”` });
    addAffection(id, STORY_REWARD.affection + run.score);
    if (run.score >= 3) warm(m, HEAT_STEPS.greatDate);
    save();
    busy = false;
    settle(id, m);
    refreshChat(id);
  }

  /* ----- consent check-ins ----- */
  async function consentAnswer(idx) {
    const id = view.id, m = state.matches[id];
    busy = true;
    const yes = idx === 0;
    m.log.push({ from: 'me', text: (yes ? CONSENT.yes : CONSENT.no).text });
    if (yes) m.consented = m.consentAsk;
    else { m.declined = true; m.warmth = consented(m); } // cools down; asks again after your next date
    m.consentAsk = null;
    save(); refreshChat(id);
    await theyType(id, 1000, pick(yes ? CONSENT.yesReply : CONSENT.noReply));
    busy = false;
    if (yes) return keepChatting();
    refreshChat(id);
  }

  /* ----- they text you first ----- */
  const partnersOf = id => state.order.filter(x => x !== id && isActive(state.matches[x]) && POLY_OK.includes(state.matches[x].rel));
  function pingTick() {
    if (!state.profile || busy) return;
    const t = now();
    if (t - (state.lastPingAt || 0) < PINGS.globalMinutes * 60000) return;
    for (const id of state.order) { // ghosted people send a few sad follow-ups, then stop
      const m = state.matches[id];
      if (m.ended === 'ghost' && (m.ghostN || 0) < BREAKUPS.ghost.followups.length && t - (m.lastPing || 0) > 60000) {
        m.log.push({ from: 'them', text: BREAKUPS.ghost.followups[m.ghostN || 0] });
        m.ghostN = (m.ghostN || 0) + 1; m.lastPing = t; m.unread = (m.unread || 0) + 1;
        state.lastPingAt = t; save();
        if (view.screen === 'home') render();
        return;
      }
    }
    const cands = state.order.filter(id => {
      const m = state.matches[id];
      return isActive(m) && m.step >= 3 && !resting(m) && !m.storyRun && (m.pingStreak || 0) < 3
        && !(view.screen === 'chat' && view.id === id)
        && t - Math.max(m.lastPing || 0, m.lastSeen || 0) > PINGS.perMatchMinutes * 60000;
    });
    if (!cands.length || Math.random() < 0.5) return;
    const id = pick(cands), m = state.matches[id], partners = partnersOf(id);
    let text;
    if (m.pingStreak) text = pick(PINGS.ignored);
    else if (m.faves && Math.random() < 0.5 && (text = favCallback(m))) { /* "I started that book you told me about" */ }
    else if (POLY_OK.includes(m.rel) && partners.length && Math.random() < 0.35) text = pick(PINGS.poly).replace(/\{other\}/g, CHAR[pick(partners)].name);
    else text = pick(PINGS.thinking);
    m.log.push({ from: 'them', text });
    m.pingStreak = (m.pingStreak || 0) + 1;
    m.lastPing = t; state.lastPingAt = t;
    save();
    bump(id, `${CHAR[id].name} texted you`, fill(text, ctxFor(CHAR[id])));
  }
  setInterval(pingTick, 15000);
  function catchUp() { // after a long break, a couple of people say hi
    if (!state.profile || now() - (state.lastActive || now()) < 30 * 60000) return;
    state.order.filter(id => isActive(state.matches[id]) && state.matches[id].step >= 3).slice(0, 2).forEach(id => {
      const m = state.matches[id];
      m.log.push({ from: 'them', text: pick(PINGS.welcomeBack) });
      m.unread = (m.unread || 0) + 1; m.pingStreak = 1; m.lastPing = now();
    });
  }

  /* ----- daily streak ----- */
  const dayKey = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const streakReward = n => Math.min(STREAK.base + STREAK.perDay * n, STREAK.max);
  function streakInfo() {
    const today = dayKey(new Date()), yest = dayKey(new Date(now() - 864e5)), s = state.streak;
    if (s.last === today) return { claimed: true, count: s.count, next: s.count + 1 };
    return { claimed: false, count: s.last === yest ? s.count : 0, next: s.last === yest ? s.count + 1 : 1 };
  }
  function claimStreak() {
    const i = streakInfo();
    if (i.claimed) return;
    state.streak = { last: dayKey(new Date()), count: i.next };
    const guest = streakGuestFor(i.next);
    earn(streakReward(i.next));
    if (guest) {
      state.streakGuests = { ...(state.streakGuests || {}), [i.next]: guest };
      const c = CHAR[guest], cp = giveGuest(guest, '🔥', `your day-${i.next} streak guest`);
      setTimeout(() => toast(c, `🎲 Day ${i.next} mystery guest: ${c.name}!`, `${c.creature} from the ${cp.name}. Say hi!`, () => openChat(guest)), 1500);
    }
    render();
  }

  /* ----- break-ups ----- */
  async function doBreakup(kind) {
    if (busy) return;
    const id = view.id, c = CHAR[id], m = state.matches[id], b = BREAKUPS[kind];
    if (!m || m.ended) return;
    busy = true;
    m.storyRun = null; m.pendingQ = null; m.consentAsk = null;
    if (kind === 'ghost') {
      m.ended = 'ghost'; m.ghostN = 0; m.lastPing = now(); m.rel = 'strangers';
      m.log.push({ from: 'sys', text: `👻 You stopped answering ${c.name}.` });
      remember(id, '👻', 'Ghosted', `You stopped answering ${c.name}.`);
      save(); busy = false;
      return go({ screen: 'home' });
    }
    go({ screen: 'chat', id });
    m.log.push({ from: 'me', text: fill(pick(b.say), ctxFor(c)) });
    save(); refreshChat(id);
    await theyType(id, 1600, pick(b.reply));
    m.ended = kind; m.rel = 'strangers';
    m.log.push({ from: 'sys', text: `💔 You and ${c.name} have ended things.` });
    remember(id, '💔', 'The end', kind === 'gentle' ? 'You ended things kindly.' : 'You ended things. It got ugly.');
    save(); busy = false;
    refreshChat(id);
  }

  /* ----- group hangouts (polycule) ----- */
  function hangCtx(a, b) { return { ...ctxFor(a), other: b.name, othey: b.pr.they, othem: b.pr.them, otheir: b.pr.their }; }
  const hsay = (a, b, str) => esc(fill(str, hangCtx(a, b)));
  function canHang(id, other) {
    const a = state.matches[id], b = state.matches[other];
    return isActive(a) && isActive(b) && POLY_OK.includes(a.rel) && POLY_OK.includes(b.rel) && (a.rel === 'polycule' || b.rel === 'polycule');
  }
  const hangPartners = id => state.order.filter(x => x !== id && canHang(id, x));
  function renderHangout() {
    const v = view, a = CHAR[v.id];
    if (v.phase === 'pick') {
      const others = hangPartners(v.id);
      const ready = v.other && v.scene && !resting(state.matches[v.id]) && !resting(state.matches[v.other]);
      return `
        <header class="chat-head"><button class="back" data-act="charProfile" data-arg="${a.id}" aria-label="Back">‹</button>
          <div class="who"><b>👥 Group hangout</b><small>With ${a.name} and…</small></div></header>
        <div class="pad">
          <h4 class="label">Who else is coming?</h4>
          <div class="new-row pick-row">${others.map(id => `
            <button class="new-match ${id === v.other ? 'sel' : ''} ${resting(state.matches[id]) ? 'away' : ''}" data-act="hangWho" data-arg="${id}" aria-pressed="${id === v.other}">${avatar(CHAR[id], 56)}<span>${resting(state.matches[id]) ? '💤 ' : ''}${CHAR[id].name}</span></button>`).join('')}</div>
          <h4 class="label">What are you doing?</h4>
          <div class="earn-list flush">${HANGOUTS.map(h => `
            <button class="earn-card ${h.id === v.scene ? 'sel' : ''}" data-act="hangScene" data-arg="${h.id}" aria-pressed="${h.id === v.scene}" style="--a:${h.colors[0]};--b:${h.colors[1]}">
              <span class="e-emoji">${h.emoji}</span><div><b>${h.name}</b><small>${h.beats.length} moments</small></div></button>`).join('')}</div>
          ${resting(state.matches[v.id]) ? `<p class="hint center">💤 ${a.name} is away right now.</p>` : ''}
          <button class="btn primary big" data-act="hangStart" ${ready ? '' : 'disabled'}>Let's go 💞</button>
        </div>`;
    }
    const b = CHAR[v.other], h = HANGOUTS.find(x => x.id === v.scene), beat = h.beats[v.beat];
    const dots = h.beats.map((_, i) => `<i class="${i < v.beat ? 'done' : i === v.beat ? 'cur' : ''}"></i>`).join('');
    let lower;
    if (v.phase === 'done') {
      lower = `<p class="narr">What a day. ${esc(a.name)} and ${esc(b.name)} both look really happy.</p>
        <div class="status-line">${avatar(a, 32)} <span>${a.name}: +${v.sa} 💗</span></div>
        <div class="status-line">${avatar(b, 32)} <span>${b.name}: +${v.sb} 💗</span></div>
        <div class="status-line"><span class="reward">📒 Saved to both of your scrapbooks</span></div>
        <button class="btn primary big" data-act="home">Back home</button>`;
    } else if (v.phase === 'choose') {
      lower = `<p class="narr">${hsay(a, b, beat.text)}</p><div class="choices">${beat.choices.map((ch, i) =>
        `<button class="choice t-${ch.tone}" data-act="hangChoice" data-arg="${i}">${hsay(a, b, ch.text)}</button>`).join('')}</div>`;
    } else {
      lower = `<div class="you-said">You: “${hsay(a, b, v.choice.text)}”</div><p class="narr">${hsay(a, b, v.choice.result)}</p>
        <button class="btn primary big" data-act="hangNext">${v.beat < h.beats.length - 1 ? 'Continue' : 'Wrap up the day'}</button>`;
    }
    return `
      <div class="date" style="--a:${h.colors[0]};--b:${h.colors[1]}${artStyle('hang-' + h.id)}">
        <div class="date-hero${artCls('hang-' + h.id)}"><div class="trio">${avatar(a, 52)}${playerAvatar(52)}${avatar(b, 52)}</div><b>${h.emoji} ${h.name}</b><div class="beats">${dots}</div></div>
        <div class="date-card">${lower}</div>
      </div>`;
  }
  function hangChoice(i) {
    const v = view, h = HANGOUTS.find(x => x.id === v.scene), ch = h.beats[v.beat].choices[i];
    v.sa += POINTS[toneLevel(CHAR[v.id], ch.tone)] + 1;
    v.sb += POINTS[toneLevel(CHAR[v.other], ch.tone)] + 1;
    v.choice = ch; v.phase = 'result'; render();
  }
  function hangNext() {
    const v = view, h = HANGOUTS.find(x => x.id === v.scene);
    if (v.beat < h.beats.length - 1) { v.beat++; v.phase = 'choose'; return render(); }
    v.phase = 'done';
    const a = CHAR[v.id], b = CHAR[v.other];
    [[v.id, b, v.sa], [v.other, a, v.sb]].forEach(([id, with_, n]) => {
      const m = state.matches[id];
      m.log.push({ from: 'sys', text: `${h.emoji} ${h.name} with you and ${with_.name}` });
      remember(id, h.emoji, h.name, `You, ${CHAR[id].name} and ${with_.name}.`);
      addAffection(id, n);
      settle(id, m);
    });
    save(); render();
  }

  /* ---------- rendering ---------- */
  function go(next) {
    if (gpRun && gpRun.view !== next) { gpRun.inst.destroy(); gpRun = null; } // leaving a Games Pack game
    view = next; render();
  }
  let lastKey = '';
  function render() {
    const r = RENDER[view.screen];
    const key = view.screen + ':' + (view.step || '') + ':' + (view.id || '');
    const keepScroll = key === lastKey ? $screen.scrollTop : 0;
    lastKey = key;
    $screen.className = 'screen screen-' + view.screen;
    // a running Games Pack game owns its own DOM and timers: lift it out and put it back
    const live = gpRun && gpRun.view === view ? gpRun.el : null;
    if (live) live.remove();
    $screen.innerHTML = r() + (view.screen === 'home' && !state.tutorialDone && state.profile ? renderTutorial() : '');
    const slot = document.getElementById('gp-slot');
    if (slot) { if (live) slot.replaceWith(live); else mountPackGame(slot); }
    $screen.scrollTop = keepScroll;
    state.lastActive = now();
    const msgs = document.getElementById('msgs');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
    const focus = $screen.querySelector('[autofocus]');
    if (focus) focus.focus();
  }

  /* ----- 📘 how to play: a short walkthrough the first time you reach the home screen (replay it from your profile) ----- */
  const TUTORIAL = [
    { emoji: '💘', title: 'Matches come to you', text: 'People who fit what you\'re into show up here as notifications. Tap anyone to start chatting.' },
    { emoji: '💬', title: 'Pick your replies', text: 'Answer 💗 sweet, 😏 witty or 🔥 bold, or ✏️ type your own. Everyone has a favorite style, but it can change from question to question. Tap their picture to see their profile.' },
    { emoji: '💖', title: 'Keep, pass, favorite', text: 'You can have 10 undecided matches at once. Tap 💖 Keep or 🙅 Pass at the top of a chat, and ☆ to pin your favorites up top.' },
    { emoji: '📍', title: 'Dates and stories', text: 'Go on dates, play games together, and unlock each person\'s 4-chapter story. Every chapter leaves a keepsake in your 📒 scrapbook.' },
    { emoji: '⚡', title: 'Everyone needs a breather', text: 'Each person has a little energy per visit. When it runs out they step away for a few minutes, so go say hi to someone else.' },
    { emoji: '✨', title: 'Earn sparkles', text: 'Claim your 🔥 daily streak, win games and finish stories. Spend sparkles on gifts, hints and new dating packs.' },
    { emoji: '🎁', title: 'A gift to start', text: 'Pick a free welcome guest from a dating pack on your home screen. Have fun, and swoon responsibly. 💞' },
  ];
  let tutStep = 0;
  function renderTutorial() {
    const steps = TUTORIAL.filter(s => s.emoji !== '🎁' || welcomeOpen());
    const i = Math.min(tutStep, steps.length - 1), s = steps[i], last = i === steps.length - 1;
    return `<div class="tut" role="dialog" aria-modal="true" aria-labelledby="tutTitle">
      <div class="tut-card">
        <div class="tut-emoji" aria-hidden="true">${s.emoji}</div>
        <h2 id="tutTitle">${s.title}</h2>
        <p>${s.text}</p>
        <div class="tut-dots" aria-label="Step ${i + 1} of ${steps.length}">${steps.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
        <button class="btn primary big" data-act="${last ? 'tutDone' : 'tutNext'}" autofocus>${last ? 'Let\'s go 💞' : 'Next'}</button>
        ${last ? '' : '<button class="btn ghost" data-act="tutDone">Skip</button>'}
      </div></div>`;
  }

  const RENDER = {
    onboard: renderOnboard,
    searching: () => `
      <div class="center-col">
        <div class="pulse">💘</div>
        <h2>Finding your people…</h2>
        <p class="sub">Matching on ${state.profile.hobbies.map(h => HOBBY[h].emoji).join(' ')} and good vibes</p>
      </div>`,
    home: renderHome,
    chat: renderChat,
    char: renderCharProfile,
    venues: renderVenues,
    date: renderDate,
    ending: renderEnding,
    me: renderMe,
    gifts: renderGifts,
    earn: renderEarn,
    memory: renderMemory,
    scramble: renderScramble,
    avatar: renderAvatarEdit,
    details: renderDetailsEdit,
    gamePick: renderGamePick,
    game: renderGame,
    pgame: renderPGame,
    memories: renderMemories,
    breakup: renderBreakup,
    pass: renderPass,
    hangout: renderHangout,
    packs: renderPacks,
    welcome: renderWelcome,
  };

  /* ----- onboarding ----- */
  function optionList(field, items, selected, multi) {
    return `<div class="opts">${items.map(it => {
      const on = multi ? selected.includes(it.id) : selected === it.id;
      return `<button class="opt ${on ? 'on' : ''}" data-act="pick" data-arg="${field}:${it.id}">
        <span class="opt-emoji">${it.emoji || ''}</span><span>${esc(it.label)}</span>${on ? '<span class="check">✓</span>' : ''}</button>`;
    }).join('')}</div>`;
  }

  function stepValid() {
    const d = view.draft;
    switch (ONBOARD[view.step]) {
      case 'name': return d.name.trim().length > 0;
      case 'gender': return !!d.gender && (d.gender !== 'custom' || d.genderText.trim().length > 0);
      case 'pronouns': return !!d.pronouns && (d.pronouns !== 'custom' || (d.c_they.trim() && d.c_them.trim() && d.c_their.trim()));
      case 'interests': return d.interests.length > 0;
      case 'hobbies': return d.hobbies.length >= 2;
      case 'vibe': return !!d.vibe;
      default: return true;
    }
  }

  function renderOnboard() {
    const d = view.draft;
    const step = ONBOARD[view.step];
    if (step === 'welcome') {
      return `
        <div class="welcome">
          <img class="logo" src="apple-touch-icon.png" alt="">
          <h1>Swoonfolk</h1>
          <p class="tag">Swipe less. Swoon more.</p>
          <p class="sub">A choose-your-own-adventure dating sim. Make a profile, match, flirt, and pick where your dates happen.</p>
          <button class="btn primary big" data-act="next">Create my profile</button>
          ${state.slots.some(s => s.profile) ? `<button class="btn ghost" data-act="cancelNewProfile">Cancel, back to my profiles</button>` : ''}
          <p class="studio">A Corvid Hill Press game</p>
        </div>`;
    }
    let body = '';
    if (step === 'name') {
      body = `<h2>First things first.</h2><p class="sub">What should your matches call you?</p>
        <input class="field" data-field="name" maxlength="20" placeholder="Your first name" value="${esc(d.name)}" autofocus autocomplete="off">`;
    } else if (step === 'gender') {
      body = `<h2>I am…</h2><p class="sub">This is just for your profile. Everyone here is open to dating anyone; nobody is locked out by gender.</p>` + optionList('gender', GENDERS, d.gender);
      if (d.gender === 'custom') {
        body += `<input class="field sm gap" data-field="genderText" maxlength="30" placeholder="However you describe yourself" value="${esc(d.genderText)}" autofocus>`;
      }
    } else if (step === 'pronouns') {
      const items = [...Object.keys(PRONOUN_SETS).map(k => ({ id: k, label: cap(k.replace('/', ' / ')) })), { id: 'custom', label: 'Something else', emoji: '' }];
      body = `<h2>My pronouns</h2><p class="sub">Your matches will use these when they talk about you.</p>` + optionList('pronouns', items, d.pronouns);
      if (d.pronouns === 'custom') {
        body += `<div class="custom-pr">
          <input class="field sm" data-field="c_they" placeholder="e.g. xe" value="${esc(d.c_they)}" maxlength="10">
          <input class="field sm" data-field="c_them" placeholder="e.g. xem" value="${esc(d.c_them)}" maxlength="10">
          <input class="field sm" data-field="c_their" placeholder="e.g. xyr" value="${esc(d.c_their)}" maxlength="10">
        </div><p class="hint">Subject · object · possessive (“<i>xe</i> laughed”, “I like <i>xem</i>”, “<i>xyr</i> smile”)</p>`;
      }
    } else if (step === 'avatar') {
      body = `<h2>Make your avatar</h2><p class="sub">This is what your matches see. Change it anytime from your profile.</p>` + renderBuilder(d.look);
    } else if (step === 'interests') {
      const all = ['male', 'female', 'nonbinary'];
      const sel = all.every(x => d.interests.includes(x)) ? [...d.interests, 'everyone'] : d.interests;
      body = `<h2>I'm interested in…</h2><p class="sub">Pick as many as you like. Trans folks are included in every option, because of course.</p>` + optionList('interests', INTERESTS, sel, true);
    } else if (step === 'hobbies') {
      body = `<h2>What are you into?</h2><p class="sub">Pick 2 to 5. Shared hobbies make better matches.</p>
        <div class="chips">${HOBBIES.map(h => `<button class="chip ${d.hobbies.includes(h.id) ? 'on' : ''}" data-act="pick" data-arg="hobbies:${h.id}">${h.emoji} ${h.label}</button>`).join('')}</div>
        <p class="hint">${d.hobbies.length}/5 selected</p>`;
    } else if (step === 'vibe') {
      body = `<h2>What are you looking for?</h2><p class="sub">We'll put people with this energy first.</p>` + optionList('vibe', VIBES, d.vibe);
    } else if (step === 'details') {
      body = `<h2>Make your profile shine ✨</h2><p class="sub">All optional, but every detail you add gets you one more potential match. You can add more later.</p>` + detailsForm(d.details, d.interests);
    } else if (step === 'spice') {
      body = `<h2>Pick your spice level</h2><p class="sub">You're in control. This caps how far flirting goes, no matter who you're talking to. Change it anytime in your profile.</p>` + spicePicker();
    }
    const pct = Math.round((view.step / (ONBOARD.length - 1)) * 100);
    const last = view.step === ONBOARD.length - 1;
    return `
      <div class="onboard">
        <div class="ob-top"><button class="back" data-act="prev" aria-label="Back">‹</button><div class="progress"><span style="width:${pct}%"></span></div></div>
        <div class="ob-body">${body}</div>
        <button class="btn primary big" data-act="next" ${stepValid() ? '' : 'disabled'}>${last ? 'Find my matches 💘' : 'Continue'}</button>
      </div>`;
  }

  function finishOnboarding() {
    const d = view.draft;
    let pr;
    if (d.pronouns === 'custom') {
      const they = d.c_they.trim().toLowerCase();
      pr = { they, them: d.c_them.trim().toLowerCase(), their: d.c_their.trim().toLowerCase(), theyre: they === 'they' ? "they're" : they + "'s" };
    } else pr = PRONOUN_SETS[d.pronouns];
    const pronounLabel = d.pronouns === 'custom' ? `${pr.they}/${pr.them}` : d.pronouns;
    stopDrip();
    state.slots[state.active] = freshSlot();
    const genderLabel = d.gender === 'custom' ? d.genderText.trim() : GENDERS.find(g => g.id === d.gender).label;
    state.profile = { look: d.look, name: d.name.trim(), gender: d.gender, genderLabel, pronouns: pronounLabel, pr,
      interests: d.interests, hobbies: d.hobbies, vibe: d.vibe, details: { ...d.details }, skipTopics: [] };
    state.queue = findMatches(state.profile).slice(0, matchLimit(state.profile));
    addCreatures();
    save();
    go({ screen: 'searching' });
    setTimeout(() => { go({ screen: 'home' }); startDrip(); }, 2400);
  }

  /* Ranked list of everyone who fits your interests. People you've already
     matched with on your other profiles go to the back, so each profile
     mostly meets different people. */
  // the ages this profile wants to see (18–99)
  const AGE_MIN = 18, AGE_MAX = 99;
  const ageRange = p => (p && p.ageRange) || [AGE_MIN, AGE_MAX];
  // Everyone fits your range: a character keeps their written age if it's already in it,
  // otherwise they're spread across your range in the same order (older stays older).
  // Spread is capped at 12 years so an "18–99" pick doesn't make anyone 90.
  const BASE_AGES = Object.values(CHAR).map(c => c.age);
  const BASE_LO = Math.min(...BASE_AGES), BASE_HI = Math.max(...BASE_AGES);
  function ageOf(c, p = state.profile) {
    const [lo, hi] = ageRange(p);
    if (c.age >= lo && c.age <= hi) return c.age;
    const t = BASE_HI > BASE_LO ? (c.age - BASE_LO) / (BASE_HI - BASE_LO) : 0.5;
    const span = Math.min(hi - lo, 12);
    const from = c.age > hi ? Math.max(lo, hi - span) : lo; // too old: count down from the top of the range
    return Math.round(from + t * span);
  }
  const inAgeRange = () => true; // ages adapt (see ageOf), so the range never hides anyone
  function findMatches(p, exclude = []) {
    const elsewhere = new Set();
    state.slots.forEach((s, i) => { if (i !== state.active) Object.keys(s.matches).concat(s.queue).forEach(id => elsewhere.add(id)); });
    const spot = (p.details || {}).dateSpot;
    return CHARACTERS
      .filter(c => p.interests.includes(c.gender) && inAgeRange(p, c) && !exclude.includes(c.id) && !(p.passed || []).includes(c.id))
      .map(c => ({ id: c.id, s: c.hobbies.filter(h => p.hobbies.includes(h)).length * 2 + (c.archetype === p.vibe ? 1.5 : 0)
        + (spot && c.venue === spot ? 1 : 0) - (elsewhere.has(c.id) ? 20 : 0) + Math.random() }))
      .sort((a, b) => b.s - a.s)
      .map(x => x.id);
  }

  /* ----- Monster Pack: creatures join the active profile's queue as bonus matches,
     on top of the usual limit, skipping any your other profiles already met ----- */
  const typeOf = id => CHAR[id] && CHAR[id].type;
  // which version of each creature this profile wants: 'male' | 'female' | 'nonbinary' | 'off'
  function creaturePref(t, i) {
    const p = state.profile, prefs = p.creatures = p.creatures || {};
    if (!prefs[t.type]) {
      const opts = ['female', 'male', 'nonbinary'].filter(g => p.interests.includes(g) && t.variants[g]);
      prefs[t.type] = opts.length ? opts[i % opts.length] : 'off';
    }
    return prefs[t.type];
  }
  function metType(type) { // already matched / queued on this profile
    return [...state.order, ...state.queue].find(id => typeOf(id) === type);
  }
  const castAgeOk = key => (state.age || 0) >= CAST_BY_KEY[key].minAge;
  const castOpen = key => !!(state[key] && CAST_BY_KEY[key] && castAgeOk(key));
  function addCreatures() {
    if (!state.profile || !CAST_PACKS.some(p => castOpen(p.key))) return 0;
    const elsewhere = new Set();
    state.slots.forEach((s, i) => { if (i !== state.active) Object.keys(s.matches).concat(s.queue).forEach(id => elsewhere.add(id)); });
    let n = 0;
    CREATURE_TYPES.forEach((t, i) => {
      if (!castOpen(t.pack)) return;
      const g = creaturePref(t, i);
      if (g === 'off' || metType(t.type) || !inAgeRange(state.profile, t)) return;
      const id = `${t.type}_${g}`;
      if (elsewhere.has(id) || !CHAR[id] || (state.profile.passed || []).includes(id)) return;
      state.queue.push(id); n++;
    });
    return n;
  }
  // a match you haven't said a word to yet can still be swapped for another version
  const untouched = m => m && m.status === 'new' && !m.dates && !m.log.some(x => x.from === 'me');
  function setCreature(arg) {
    const [type, g] = arg.split(':');
    const met = metType(type);
    if (met && state.matches[met]) {
      if (!untouched(state.matches[met])) return; // you're already talking: they stay
      if (met === `${type}_${g}`) return;
      delete state.matches[met];
      state.order = state.order.filter(id => id !== met);
    }
    state.queue = state.queue.filter(id => typeOf(id) !== type);
    state.profile.creatures[type] = g;
    const n = addCreatures();
    save(); render();
    if (n) startDrip();
  }
  /* ----- add-on packs: free toggles on the web, one-time purchases in the phone app ----- */
  let packPrices = {}, storeBusy = false;
  const PACK_NAMES = { datePack: 'Date Pack', gamesPack: 'Games Pack', ...Object.fromEntries(CAST_PACKS.map(p => [p.key, p.name])) };
  function grantPacks(list, announce) {
    for (const k of list) {
      if (CAST_BY_KEY[k]) unlockCast(k);
      else if (k === 'datePack' && DATES && !state.datePack) { state.datePack = true; save(); }
      else if (k === 'gamesPack' && GPACK && !state.gamesPack) { state.gamesPack = true; save(); }
    }
    if (announce) render();
  }
  // every pack can be unlocked with sparkles earned by playing; the phone apps also sell them once the store is live
  const PACK_COST = { gamesPack: 500, datePack: 750, monsterPack: 1000, darkPack: 1000, courtPack: 1000 };
  let packConfirm = null; // pack waiting for a second tap before sparkles are spent
  function packButton(k) {
    const cost = PACK_COST[k] || 1000, short = cost - state.sparkles;
    const spark = packConfirm === k
      ? `<button class="btn primary slim confirm" data-act="sparklePack" data-arg="${k}">Tap again to spend ✨${cost}</button>`
      : short > 0
        ? `<button class="btn soft slim" data-act="earn">✨ ${cost} · earn ${short} more</button>`
        : `<button class="btn primary slim" data-act="sparklePack" data-arg="${k}">Unlock · ✨ ${cost}</button>`;
    const money = NATIVE.isNative && NATIVE.storeReady
      ? `<button class="btn ghost slim" data-act="buyPack" data-arg="${k}" ${storeBusy ? 'disabled' : ''}>Buy${packPrices[k] ? ' · ' + esc(packPrices[k]) : ''}</button>` : '';
    return spark + money;
  }
  function sparklePack(k) {
    const cost = PACK_COST[k] || 1000;
    if (state[k] || !PACK_NAMES[k] || state.sparkles < cost) return;
    if (packConfirm !== k) { packConfirm = k; render(); return; }
    packConfirm = null;
    state.sparkles -= cost; save();
    NATIVE.haptic('medium');
    grantPacks([k], true);
    unlockedToast(k);
  }
  function unlockedToast(k) {
    if (k === 'datePack') toast(null, '🎡 Date Pack unlocked', 'New dates are on the date list.', () => {});
    if (k === 'gamesPack') toast(null, '🕹️ Games Pack unlocked', 'New game dates, plus Sweet Swap and Heart Drop on the Earn screen.', () => {});
  }
  async function buyPack(k) {
    if (!NATIVE.isNative) return; // the website unlocks packs with sparkles
    if (!NATIVE.storeReady || storeBusy) return;
    storeBusy = true; render();
    const ok = await NATIVE.buy(k);
    storeBusy = false;
    if (ok) {
      grantPacks([k], true);
      unlockedToast(k);
    }
    else render(); // cancelled or failed: nothing changes
  }
  async function restorePacks() {
    if (!NATIVE.storeReady || storeBusy) return;
    storeBusy = true; render();
    const got = await NATIVE.restore();
    storeBusy = false;
    grantPacks(got, true);
    toast(null, got.length ? '✨ Purchases restored' : 'Nothing to restore',
      got.length ? got.map(k => PACK_NAMES[k]).join(' + ') + ' unlocked.' : 'No pack purchases were found for this Apple ID / Google account.', () => {});
  }

  /* ----- the Packs page: every add-on in one place ----- */
  function packList() {
    return [
      DATES && { k: 'datePack', cls: 'dp', name: 'Date Pack', emoji: Object.values(DATES.venues).slice(0, 3).map(v => v.emoji).join(''),
        desc: `${Object.keys(DATES.venues).length} more dates: ${Object.values(DATES.venues).map(v => v.name).join(', ')}.` },
      GPACK && { k: 'gamesPack', cls: 'gp-pack', name: 'Games Pack', emoji: GPACK.games.slice(0, 3).map(g => g.emoji).join(''),
        desc: `${GPACK.games.map(g => g.name).join(', ')}. Three new game dates and two solo puzzles for sparkles.` },
      ...CAST_PACKS.map(cp => ({ k: cp.key, cls: cp.cls, cast: cp, name: cp.name + (cp.minAge >= 16 ? ` · ${cp.minAge}+` : ''),
        emoji: cp.data.creatures.slice(0, 3).map(t => t.emoji).join(''), desc: cp.blurb(cp.data.creatures.length) })),
    ].filter(Boolean);
  }
  const packsOwned = () => packList().filter(p => state[p.k]).length;
  function castPanel(cp) {
    if (!castAgeOk(cp.key)) return `<div class="pack-panel">
      <p class="hint" style="margin:0">${state.age ? `This pack is for ages ${cp.minAge}+.` : `This pack is for ages ${cp.minAge}+. How old are you?`}</p>
      ${state.age ? '' : `<div class="seg mini">${AGE_OPTIONS.map(o => `<button data-act="castAge" data-arg="${o.age}">${esc(o.label)}</button>`).join('')}</div>`}</div>`;
    return `<div class="pack-panel creature-picks">
      <p class="hint" style="margin:0">${esc(cp.pickHint).replace(/[♂♀⚲]/g, s => `<span class="gsym">${s}︎</span>`)}</p>
      ${cp.data.creatures.map(t => {
        const i = CREATURE_TYPES.indexOf(t), cur = creaturePref(t, i), met = metType(t.type), matched = met && state.matches[met] && !untouched(state.matches[met]);
        return `<div class="cp-row"><span class="cp-name">${t.emoji} ${esc(t.creature)}</span>${matched
          ? `<small class="cp-met">Matched with ${esc(CHAR[met].name)}</small>`
          : `<div class="seg mini" role="group" aria-label="${esc(t.creature)}">${[['male', '♂', 'Male'], ['female', '♀', 'Female'], ['nonbinary', '⚲', 'Non-binary'], ['off', 'Off', 'Skip']].filter(([g]) => g === 'off' || t.variants[g]).map(([g, l, a]) =>
            `<button class="${cur === g ? 'on' : ''} ${g === 'off' ? '' : 'sym'}" data-act="setCreature" data-arg="${t.type}:${g}" aria-pressed="${cur === g}" aria-label="${a}${g === 'off' ? '' : ': ' + esc(t.variants[g].name)}" title="${a}${g === 'off' ? '' : ' · ' + esc(t.variants[g].name)}">${l}</button>`).join('')}</div>`}</div>`;
      }).join('')}</div>`;
  }
  function renderPacks() {
    const all = packList(), locked = all.filter(p => !state[p.k]), mine = all.filter(p => state[p.k]);
    const head = p => `<span class="p-emoji" aria-hidden="true">${p.emoji}</span><div><b>${esc(p.name)}</b><small>${esc(p.desc)}</small></div>`;
    // your welcome guest's pack reminds you who's waiting
    const guest = state.welcomeGuest && CHAR[state.welcomeGuest];
    const guestNote = p => guest && p.cast && p.cast.data.creatures.some(t => t.type === guest.type)
      ? `<div class="wg-note">${avatar(guest, 28)}<span>You've met ${esc(guest.name)}. Meet the other ${p.cast.data.creatures.length - 1}.</span></div>` : '';
    const lockedCard = p => `<div class="pack ${p.cls}">${head(p)}${guestNote(p)}${packButton(p.k)}</div>`;
    const ownedCard = p => {
      if (!p.cast) return `<div class="pack ${p.cls} owned">${head(p)}<span class="cost">✓ Unlocked</span></div>`;
      const open = view.open === p.k;
      return `<div class="pack-mod ${open ? 'open' : ''}">
        <button class="pack ${p.cls} owned" data-act="packOpen" data-arg="${p.k}" aria-expanded="${open}">${head(p)}
          <span class="cost">${open ? 'Close ▴' : '✓ Unlocked · Choose who you meet ▾'}</span></button>
        ${open ? castPanel(p.cast) : ''}</div>`;
    };
    return `
      <header class="chat-head"><button class="back" data-act="${view.from || 'home'}" aria-label="Back">‹</button>
        <div class="who"><b>🛍️ Dating packs</b><small>${packsOwned()} of ${all.length} unlocked</small></div>${wallet()}</header>
      <div class="pad packs-page">
        <p class="hint">Unlock packs with ✨ sparkles you earn by playing: dates, games, story chapters and your daily streak. Yours to keep.${NATIVE.isNative && NATIVE.storeReady ? ' Or buy one outright; bought packs come back with Restore purchases.' : ''}</p>
        ${locked.length ? `<h3>More to unlock</h3><div class="packs">${locked.map(lockedCard).join('')}</div>` : ''}
        ${mine.length ? `<h3>Your packs</h3><div class="packs">${mine.map(ownedCard).join('')}</div>` : ''}
        ${NATIVE.isNative && NATIVE.storeReady ? `<button class="btn ghost restore" data-act="restorePacks" ${storeBusy ? 'disabled' : ''}>↺ Restore purchases</button>` : ''}
      </div>`;
  }

  /* ----- sparkle shop: consumable purchases, phone app only ----- */
  let sparklePrices = {};
  const shopOpen = () => NATIVE.isNative && NATIVE.storeReady;
  const shopPacks = () => SPARKLE_PACKS.filter(p => !(p.once && state.starterBought));
  const sparklePrice = p => sparklePrices[p.product] || p.fallback;
  function shopCard(p) {
    return `<button class="earn-card shop-card${p.once ? ' starter' : ''}" data-act="buySparkles" data-arg="${p.id}" ${storeBusy ? 'disabled' : ''}>
      <span class="e-emoji">${p.emoji}</span><div><b>${p.name}</b><small>✨ ${p.sparkles}${p.wish ? ' + 💫 Wish in a Jar gift' : ''}${p.tag ? ' · ' + p.tag : ''}</small></div>
      <span class="cost">${esc(sparklePrice(p))}</span></button>`;
  }
  // the one-time 99¢ bundle, shown where running short actually hurts
  function starterCard() {
    if (!shopOpen() || state.starterBought) return '';
    const p = SPARKLE_PACKS.find(x => x.once);
    return `<div class="offer">${shopCard(p)}</div>`;
  }
  async function buySparkles(pid) {
    const p = SPARKLE_PACKS.find(x => x.id === pid);
    if (!p || !shopOpen() || storeBusy || (p.once && state.starterBought)) return;
    storeBusy = true; render();
    const ok = await NATIVE.buyProduct(p.product);
    storeBusy = false;
    if (ok) {
      state.sparkles += p.sparkles;
      if (p.wish) { state.inventory = state.inventory || {}; state.inventory.wish = (state.inventory.wish || 0) + p.wish; }
      if (p.once) state.starterBought = true;
      save(); NATIVE.haptic('medium');
      toast(null, `${p.emoji} +${p.sparkles} sparkles`, p.wish ? 'Plus a 💫 Wish in a Jar, waiting in your gifts.' : 'Thank you! Go spoil someone.', () => {});
    }
    render();
  }
  // a gentle one-time nudge after the first date (the moment people feel most invested)
  function maybeStarterNudge() {
    if (!shopOpen() || state.starterBought || state.starterNudged) return;
    state.starterNudged = true; save();
    setTimeout(() => toast(null, '🎁 First date done!', 'One-time offer: 300 sparkles + a Wish in a Jar for $0.99. Tap to see.', () => ACTIONS.earn()), 6000);
  }

  /* ----- 🎁 welcome guest: once per device, pick one person from a dating pack to meet for free
     (each pack's headline character, or a random 🎲 mystery guest from any pack). A taste of the pack. ----- */
  const CAST_GENDERS = [['female', '♀', 'Female'], ['male', '♂', 'Male'], ['nonbinary', '⚲', 'Non-binary']];
  const welcomeOpen = () => !state.welcomeGuest && !!state.profile && CAST_PACKS.some(cp => !state[cp.key]);
  const seenAnywhere = id => state.slots.some(s => s.matches[id] || s.queue.includes(id));
  function welcomeGender(cp) {
    const t = cp.data.creatures[0], pick = (view.wg || {})[cp.key];
    if (pick && t.variants[pick]) return pick;
    return CAST_GENDERS.map(([g]) => g).find(g => state.profile.interests.includes(g) && t.variants[g]) || 'female';
  }
  function renderWelcome() {
    const card = cp => {
      const t = cp.data.creatures[0];
      if (!castAgeOk(cp.key)) return `<div class="pack ${cp.cls} wg-card"><div><b>${t.emoji} ${esc(cp.name)} · ${cp.minAge}+</b>
        <small>${state.age ? `This pack is for ages ${cp.minAge}+.` : `This pack is for ages ${cp.minAge}+. How old are you?`}</small>
        ${state.age ? '' : `<div class="seg mini">${AGE_OPTIONS.map(o => `<button data-act="castAge" data-arg="${o.age}">${esc(o.label)}</button>`).join('')}</div>`}</div></div>`;
      const g = welcomeGender(cp), c = CHAR[`${t.type}_${g}`];
      return `<div class="pack ${cp.cls} wg-card">${avatar(c, 64)}<div>
        <b>${esc(c.name)}, the ${esc(c.creature.toLowerCase())}</b><small>${esc(cp.name)} · ${esc(c.bio)}</small>
        <div class="seg mini" role="group" aria-label="${esc(t.creature)}">${CAST_GENDERS.filter(([gg]) => t.variants[gg]).map(([gg, sym, label]) =>
          `<button class="sym ${gg === g ? 'on' : ''}" data-act="welcomeG" data-arg="${cp.key}:${gg}" aria-pressed="${gg === g}" aria-label="${label}: ${esc(t.variants[gg].name)}">${sym}</button>`).join('')}</div>
        <button class="btn primary" data-act="welcomeClaim" data-arg="${cp.key}">Meet ${esc(c.name)}</button></div></div>`;
    };
    return `
      <header class="chat-head"><button class="back" data-act="home" aria-label="Back">‹</button>
        <div class="who"><b>🎁 Your welcome guest</b><small>A free taste of a dating pack</small></div></header>
      <div class="pad packs-page">
        <p class="hint">Pick one person from a dating pack to meet for free. They're yours to keep, with their whole story. Their packmates unlock with ✨ sparkles.</p>
        <div class="packs">${CAST_PACKS.filter(cp => !state[cp.key]).map(card).join('')}
          <div class="pack wg-card wg-mystery"><span class="p-emoji" aria-hidden="true">🎲</span><div><b>Mystery guest</b>
            <small>Someone random from any of the packs. Who will it be?</small>
            <button class="btn primary" data-act="welcomeClaim" data-arg="mystery">Surprise me</button></div></div>
        </div>
        <button class="btn ghost" data-act="home">Maybe later</button>
      </div>`;
  }
  function welcomeClaim(arg) {
    if (!welcomeOpen()) return go({ screen: 'home' });
    let id;
    if (arg === 'mystery') {
      id = mysteryGuest(CAST_PACKS.map(cp => cp.key));
      if (!id) return toast(null, 'No mystery guests left', 'Pick one of the packs above instead.', () => {});
    } else {
      const cp = CAST_BY_KEY[arg];
      if (!cp || state[cp.key] || !castAgeOk(cp.key)) return;
      id = `${cp.data.creatures[0].type}_${welcomeGender(cp)}`;
      if (seenAnywhere(id)) return toast(CHAR[id], `You've already met ${CHAR[id].name}`, 'Pick someone else.', () => {});
    }
    state.welcomeGuest = id;
    const c = CHAR[id], cp = giveGuest(id, '🎁', 'your welcome guest');
    if (arg === 'mystery') setTimeout(() => toast(c, `🎲 Your mystery guest: ${c.name}!`, `${c.creature} from the ${cp.name}.`, () => openChat(id)), 1200);
    openChat(id);
  }
  const packOfChar = c => CAST_BY_KEY[CREATURE_TYPES.find(t => t.type === c.type).pack];
  // a random pack character from these packs: pack still locked, age OK, fits who you're into, not met on any profile
  function mysteryGuest(keys) {
    const pool = CREATURES.filter(c => { const cp = packOfChar(c);
      return keys.includes(cp.key) && !state[cp.key] && castAgeOk(cp.key) && state.profile.interests.includes(c.gender) && !seenAnywhere(c.id); });
    return pool.length ? pick(pool).id : null;
  }
  // a pack character joins as a free match (a taste of their pack); returns their pack
  function giveGuest(id, emoji, what) {
    const c = CHAR[id], cp = packOfChar(c);
    state.profile.creatures = state.profile.creatures || {};
    state.profile.creatures[c.type] = c.gender; // if the pack is unlocked later, they count as already met
    addMatch(id);
    const m = state.matches[id];
    m.kept = true; // a gift: doesn't take up one of your 10 undecided spots
    m.log.push({ from: 'sys', text: `${emoji} ${c.name} is ${what} from the ${cp.name}. ${cp.data.creatures.length - 1} more like them are waiting on the 🛍️ Dating packs page.` });
    save();
    return cp;
  }
  /* 🔥 streak guests: a mystery guest from a pack on days 2, 5 and 7 of a streak, once per device, on top of the sparkles */
  const STREAK_GUESTS = { 2: 'monsterPack', 5: 'darkPack', 7: 'courtPack' };
  function streakGuestFor(day) {
    const key = STREAK_GUESTS[day];
    if (!key || !CAST_BY_KEY[key] || (state.streakGuests || {})[day] || !state.profile) return null;
    // their pack already unlocked or not for their age: someone from another locked pack instead
    return mysteryGuest([key]) || mysteryGuest(CAST_PACKS.map(cp => cp.key));
  }

  function unlockCast(key) {
    const p = CAST_BY_KEY[key];
    if (!p || state[key]) return;
    state[key] = true;
    if (view.screen === 'packs') view.open = key; // open its panel so you can pick who you meet
    const n = addCreatures();
    save(); render();
    if (n) {
      toast(CHAR[state.queue[state.queue.length - n]], p.unlocked, p.joining(n), () => go({ screen: 'home' }));
      startDrip();
    } else if (!castAgeOk(key)) toast(null, p.unlocked, 'Confirm your age on the pack card to start meeting them.', () => {});
  }

  /* ----- profile details: more info = more potential matches ----- */
  function detailFilled(details, f) {
    const v = (details || {})[f.key];
    return !!v && String(v).trim().length >= (f.min || 1);
  }
  function filledCount(details) { return PROFILE_DETAILS.filter(f => detailFilled(details, f)).length; }
  // two-thumb slider: both range inputs share one track
  function ageCountText(p) {
    const [lo, hi] = ageRange(p);
    return lo === AGE_MIN && hi === AGE_MAX ? 'Everyone, at their own age' : 'Everyone you meet will be in this range';
  }
  function ageSlider(p) {
    const [lo, hi] = ageRange(p), pct = v => ((v - AGE_MIN) / (AGE_MAX - AGE_MIN) * 100).toFixed(1);
    return `<div class="age-range" id="ageRange" style="--lo:${pct(lo)}%;--hi:${pct(hi)}%">
      <div class="ar-head"><b id="ageLbl">${lo}–${hi === AGE_MAX ? AGE_MAX + '+' : hi}</b><small id="ageCount">${ageCountText(p)}</small></div>
      <div class="ar-track"><span class="ar-fill"></span>
        <input type="range" min="${AGE_MIN}" max="${AGE_MAX}" value="${lo}" data-age="lo" aria-label="Youngest age">
        <input type="range" min="${AGE_MIN}" max="${AGE_MAX}" value="${hi}" data-age="hi" aria-label="Oldest age"></div>
    </div>`;
  }
  function onAgeInput(el, done) {
    const p = state.profile, box = document.getElementById('ageRange');
    let [lo, hi] = ageRange(p);
    const v = Number(el.value);
    if (el.dataset.age === 'lo') lo = Math.min(v, hi); else hi = Math.max(v, lo);
    el.value = el.dataset.age === 'lo' ? lo : hi;
    p.ageRange = [lo, hi];
    const pct = x => ((x - AGE_MIN) / (AGE_MAX - AGE_MIN) * 100).toFixed(1) + '%';
    box.style.setProperty('--lo', pct(lo)); box.style.setProperty('--hi', pct(hi));
    document.getElementById('ageLbl').textContent = `${lo}–${hi === AGE_MAX ? AGE_MAX + '+' : hi}`;
    document.getElementById('ageCount').textContent = ageCountText(p);
    if (done) applyAgeRange(); else save();
  }
  function poolSize(p) { return CHARACTERS.filter(c => p.interests.includes(c.gender) && inAgeRange(p, c)).length; }
  // after the age range changes: drop queued people outside it, and bring in anyone newly in range
  function applyAgeRange() {
    const p = state.profile;
    state.queue = state.queue.filter(id => inAgeRange(p, CHAR[id]));
    const have = [...state.order, ...state.queue].filter(id => !CHAR[id].creature).length;
    const extra = findMatches(p, [...state.order, ...state.queue]).slice(0, Math.max(0, matchLimit(p) - have));
    state.queue.push(...extra);
    addCreatures();
    save();
    if (state.queue.length) startDrip();
  }
  function matchLimit(p) { return Math.min(poolSize(p), BASE_MATCHES + filledCount(p.details)); }
  function meterHtml(details, interests) {
    const n = filledCount(details), pct = Math.round(n / PROFILE_DETAILS.length * 100);
    const ap = view.screen === 'onboard' ? null : state.profile;
    const lim = Math.min(CHARACTERS.filter(c => interests.includes(c.gender) && inAgeRange(ap, c)).length, BASE_MATCHES + n);
    return `<div class="meter"><span style="width:${Math.max(pct, 4)}%"></span></div>
      <p class="meter-label">Profile ${pct}% complete · up to <b>${lim}</b> matches</p>`;
  }
  function detailsTarget() { return view.screen === 'onboard' ? view.draft.details : view.details; }
  function detailsForm(details, interests) {
    return `<div id="meter">${meterHtml(details, interests)}</div>
      <div class="details">${PROFILE_DETAILS.map(f => {
        const v = details[f.key] || '';
        let input;
        if (f.type === 'text') input = `<textarea class="field sm" data-field="d_${f.key}" maxlength="${f.max}" rows="3" placeholder="${esc(f.placeholder)}">${esc(v)}</textarea>`;
        else if (f.type === 'line') input = `<input class="field sm" data-field="d_${f.key}" maxlength="${f.max}" placeholder="${esc(f.placeholder)}" value="${esc(v)}">`;
        else {
          const opts = f.venues ? Object.entries(VENUES).filter(([, v]) => !v.pack && !v.special).map(([k, ven]) => [k, `${ven.emoji} ${ven.name}`]) : f.options.map(o => [o, o]);
          input = `<div class="chips">${opts.map(([val, label]) =>
            `<button class="chip ${v === val ? 'on' : ''}" data-act="pickDetail" data-arg="${f.key}:${esc(val)}">${esc(label)}</button>`).join('')}</div>`;
        }
        return `<label class="detail"><span>${f.label}${detailFilled(details, f) ? ' ✓' : ''}</span>${input}</label>`;
      }).join('')}</div>`;
  }
  function renderDetailsEdit() {
    return `
      <header class="chat-head"><button class="back" data-act="me" aria-label="Back">‹</button>
        <div class="who"><b>Profile details</b><small>More info, more matches</small></div><button class="btn primary" data-act="saveDetails">Save</button></header>
      <div class="pad">${detailsForm(view.details, state.profile.interests)}</div>`;
  }
  function saveDetails() {
    const p = state.profile;
    p.details = { ...view.details };
    const have = [...state.order, ...state.queue].filter(id => !CHAR[id].creature).length; // creatures are bonus matches
    const extra = findMatches(p, [...state.order, ...state.queue]).slice(0, Math.max(0, matchLimit(p) - have));
    state.queue.push(...extra);
    save();
    go({ screen: 'home' });
    if (extra.length) {
      toast(CHAR[extra[0]], `✨ ${extra.length} more ${extra.length === 1 ? 'person' : 'people'} can see you now`, 'Your fuller profile is getting noticed.', () => go({ screen: 'home' }));
      startDrip();
    }
  }

  /* ----- matches trickle in as notifications ----- */
  /* at most MAX_OPEN undecided matches at once; the rest wait until you keep or pass on someone.
     A date or a relationship counts as keeping them. */
  const MAX_OPEN = 10;
  const kept = m => !!(m.kept || m.fav || m.dates > 0 || (m.rel && m.rel !== 'strangers'));
  function toggleFav(id) {
    const m = state.matches[id];
    if (!m || m.ended) return;
    m.fav = !m.fav;
    if (m.fav) m.kept = true; // a favorite is always a keeper
    save(); NATIVE.haptic('light');
    toast(CHAR[id], m.fav ? `⭐ ${CHAR[id].name} is a favorite` : `${CHAR[id].name} removed from favorites`, m.fav ? 'Favorites sit at the top of your home screen.' : `${CHAR[id].name} is still in your matches.`, () => {});
    render(); startDrip();
  }
  /* ✨ Meet 5 more people: a sparkle spend that brings new matches in right away, past the waiting line and the cap */
  const MORE_MATCHES = { count: 5, cost: 50 };
  function moreCandidates() {
    const p = state.profile, seen = [...state.order, ...state.queue, ...(p.passed || [])];
    const elsewhere = new Set(state.slots.flatMap((s, i) => i === state.active ? [] : [...Object.keys(s.matches), ...s.queue]));
    return [...state.queue, ...findMatches(p, seen).filter(id => !elsewhere.has(id))].slice(0, MORE_MATCHES.count);
  }
  function meetMore() {
    const ids = moreCandidates();
    if (!ids.length || state.sparkles < MORE_MATCHES.cost) return;
    state.sparkles -= MORE_MATCHES.cost;
    state.queue = state.queue.filter(id => !ids.includes(id));
    NATIVE.haptic('medium');
    ids.forEach((id, i) => setTimeout(() => addMatch(id), 400 + i * 900));
    save(); render();
  }
  const undecided = () => state.order.filter(id => { const m = state.matches[id]; return m && !m.ended && !kept(m); });
  const matchesFull = () => undecided().length >= MAX_OPEN;
  function keepMatch(id) {
    const m = state.matches[id];
    if (!m || kept(m)) return;
    m.kept = true; save();
    NATIVE.haptic('light');
    toast(CHAR[id], `💖 Keeping ${CHAR[id].name}`, state.queue.length && undecided().length < MAX_OPEN ? 'That opens a spot. Someone new may come along.' : `${CHAR[id].name} stays in your matches.`, () => {});
    render();
    startDrip();
  }
  function stopDrip() { clearTimeout(dripTimer); dripTimer = null; }
  function startDrip() {
    if (dripTimer || !state.queue.length || matchesFull()) return;
    const tick = () => {
      if (!state.queue.length || matchesFull()) { dripTimer = null; if (view.screen === 'home') render(); return; }
      addMatch(state.queue.shift());
      dripTimer = setTimeout(tick, 6000 + Math.random() * 4000);
    };
    dripTimer = setTimeout(tick, 1200);
  }

  function addMatch(id) {
    const c = CHAR[id];
    state.matches[id] = { id, status: 'new', affection: 0, step: 0, unread: 1, dates: 0, log: [{ from: 'them', text: c.opener }] };
    remember(id, '💘', 'It\'s a match', `You and ${c.name} matched.`);
    state.order.unshift(id);
    save();
    toast(c, `💘 New match: ${c.name}`, c.opener, () => openChat(id));
    if (view.screen === 'home' || (view.screen === 'me' && c.creature)) render(); // keep the pack pickers current
  }

  let toastTimer = null;
  function toast(c, title, text, onClick) {
    NATIVE.haptic(c ? 'Medium' : 'Light');
    $toast.innerHTML = `${c ? avatar(c, 38) : '<img class="toast-logo" src="apple-touch-icon.png" alt="">'}<div><b>${esc(title)}</b><span>${esc(text)}</span></div>`;
    $toast.onclick = () => { if (toastSwiped) return; hideToast(); onClick(); };
    $toast.style.transform = '';
    $toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 4500);
  }
  function hideToast() {
    clearTimeout(toastTimer);
    $toast.classList.remove('show', 'drag');
    $toast.style.transform = '';
    $toast.style.opacity = '';
  }
  // swipe the notification up or sideways to dismiss it
  let toastDrag = null, toastSwiped = false;
  $toast.addEventListener('pointerdown', e => {
    toastDrag = { x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
    toastSwiped = false;
    clearTimeout(toastTimer);
  });
  window.addEventListener('pointermove', e => {
    if (!toastDrag) return;
    const dx = e.clientX - toastDrag.x, dy = Math.min(0, e.clientY - toastDrag.y);
    toastDrag.dx = dx; toastDrag.dy = dy;
    if (Math.abs(dx) > 6 || dy < -6) {
      toastSwiped = true;
      $toast.classList.add('drag');
      $toast.style.transform = `translate(${dx}px, ${dy}px)`;
      $toast.style.opacity = String(Math.max(0.2, 1 - Math.max(Math.abs(dx), -dy) / 200));
    }
  });
  const endToastDrag = () => {
    if (!toastDrag) return;
    const { dx, dy } = toastDrag;
    toastDrag = null;
    $toast.classList.remove('drag');
    if (Math.abs(dx) > 70 || dy < -30) {
      $toast.style.transform = Math.abs(dx) > 70 ? `translate(${dx > 0 ? 120 : -120}%, 0)` : '';
      $toast.style.opacity = '0';
      setTimeout(hideToast, 200);
    } else {
      $toast.style.transform = '';
      $toast.style.opacity = '';
      toastTimer = setTimeout(hideToast, 3000);
    }
    setTimeout(() => { toastSwiped = false; }, 50);
  };
  window.addEventListener('pointerup', endToastDrag);
  window.addEventListener('pointercancel', endToastDrag);
  function bump(id, title, text) {
    const m = state.matches[id];
    if (!m) return;
    const viewing = view.screen === 'chat' && view.id === id;
    if (!viewing) { m.unread = (m.unread || 0) + 1; toast(CHAR[id], title, text, () => openChat(id)); }
    if (view.screen === 'home') render();
  }

  /* ----- home ----- */
  // the nearest thing your sparkles are saving toward: the cheapest pack you don't have yet
  function sparkleGoal() {
    const left = packList().filter(p => !state[p.k]).map(p => ({ ...p, cost: PACK_COST[p.k] || 1000 }))
      .sort((a, b) => a.cost - b.cost);
    if (!left.length) return '';
    const g = left[0], have = state.sparkles, pct = Math.min(100, Math.round(have / g.cost * 100));
    const name = g.cast ? g.cast.name : g.name;
    const text = have >= g.cost ? `You can unlock the <b>${esc(name)}</b> now!`
      : `<b>${g.cost - have}</b> more to unlock the ${esc(name)}`;
    return `<button class="goal" data-act="packs" aria-label="Sparkle goal: ${have} of ${g.cost} for the ${esc(name)}">
      <span class="goal-top"><span>🎯 ${text}</span><span class="goal-num">✨ ${have} / ${g.cost}</span></span>
      <span class="goal-bar"><i style="width:${pct}%"></i></span></button>`;
  }
  function renderHome() {
    const p = state.profile;
    if (!dripTimer && state.queue.length && !matchesFull()) setTimeout(startDrip, 0); // a date or keep may have opened a spot
    const ids = state.order.filter(id => isActive(state.matches[id]));
    const past = state.order.filter(id => !isActive(state.matches[id]));
    const fresh = ids.filter(id => state.matches[id].status === 'new');
    const waiting = state.queue.length;
    const statusLabel = { new: 'New match', chatting: 'Chatting', dated: 'Went on a date', dating: 'Sparks 💞', friends: 'Friendly vibes' };
    const st = streakInfo();
    const favs = ids.filter(id => state.matches[id].fav);
    const more = moreCandidates().length;
    const row = id => {
      const c = CHAR[id], m = state.matches[id];
      const last = m.log[m.log.length - 1];
      const preview = last.gift ? `You sent a gift ${GIFT[last.gift].emoji}`
        : last.from === 'me' ? 'You: ' + last.text : last.from === 'sys' ? last.text : fill(last.text, ctxFor(c));
      const pill = m.ended ? `<span class="pill p-ended">${BREAKUPS[m.ended].emoji} ${BREAKUPS[m.ended].status}</span>`
        : m.rel && m.rel !== 'strangers' ? `<span class="pill p-rel h${Math.min(heat(m), 2)}">${relOf(m).emoji} ${relOf(m).label}</span>`
        : `<span class="pill p-${m.status}">${statusLabel[m.status]}</span>`;
      const story = storyNext(id);
      return `<button class="row ${m.ended ? 'ended' : ''}" data-act="openChat" data-arg="${id}" aria-label="${c.name}${m.unread ? `, ${m.unread} unread` : ''}">
        ${avatar(c, 52)}
        <div class="row-main"><div class="row-top"><b>${m.fav ? '<span aria-label="Favorite">⭐</span> ' : ''}${c.name}</b>${resting(m) ? `<span class="pill p-rest">💤 ${restClock(m)}</span>` : ''}${pill}${story && story.open && !m.ended ? '<span class="pill p-story" title="New story chapter">📖</span>' : ''}</div>
        <div class="preview ${m.unread ? 'bold' : ''}">${esc(preview)}</div></div>
        ${m.unread ? `<span class="badge">${m.unread}</span>` : ''}
      </button>`;
    };
    return `
      <header class="top">
        <div class="brand"><img src="apple-touch-icon.png" alt="">Swoonfolk</div>
        ${wallet()}
        <button class="me-btn" data-act="me" aria-label="My profile">${playerAvatar(40)}</button>
      </header>
      <div class="home-body">
        ${st.claimed
          ? `<div class="streak done">🔥 <span><b>${st.count}-day streak</b> Come back tomorrow for ✨${streakReward(st.next)}${streakGuestFor(st.next) ? ' + 🎲 a mystery guest' : ''}</span></div>`
          : `<button class="streak" data-act="claimStreak">🔥 <span><b>Day ${st.next} streak${st.next > 1 ? '!' : ''}</b> Tap to claim your daily ✨${streakReward(st.next)}${streakGuestFor(st.next) ? ' + 🎲 a mystery guest' : ''}</span><span class="cost">Claim</span></button>`}
        ${welcomeOpen() ? `<button class="welcome-gift" data-act="welcome">🎁 <span><b>Welcome gift: meet a pack guest free</b>Pick ${CAST_PACKS.filter(cp => !state[cp.key]).map(cp => 'a ' + cp.data.creatures[0].creature.toLowerCase()).join(', ')}, or a 🎲 mystery guest</span><span class="cost">Pick</span></button>` : ''}
        ${sparkleGoal()}
        ${favs.length ? `<h3>⭐ Favorites</h3><div class="new-row favs">${favs.map(id => {
          const c = CHAR[id], m = state.matches[id];
          return `<button class="new-match starred" data-act="openChat" data-arg="${id}" aria-label="${c.name}${m.unread ? `, ${m.unread} unread` : ''}">${avatar(c, 64)}<span>${c.name}${m.unread ? ' 💬' : ''}</span></button>`;
        }).join('')}</div>` : fresh.length ? `<h3>New matches</h3><p class="hint home-hint">Tap ☆ in a chat to pin your favorites up here.</p><div class="new-row">${fresh.map(id => {
          const c = CHAR[id];
          return `<button class="new-match" data-act="openChat" data-arg="${id}">${avatar(c, 64)}<span>${c.name}</span></button>`;
        }).join('')}</div>` : ''}
        <h3>Messages</h3>
        ${ids.length ? `<div class="list">${ids.map(row).join('')}</div>` : ''}
        ${filledCount(p.details) < PROFILE_DETAILS.length && matchLimit(p) < poolSize(p) ? `
          <button class="nudge" data-act="editDetails">✨ <span><b>Want more matches?</b> Every profile detail you add brings 1 more person your way.</span> ›</button>` : ''}
        ${packsOwned() < packList().length ? `
          <button class="packs-link" data-act="packs">🛍️ <span><b>See more dating packs</b>Monsters, dark romance, a fantasy court and more</span> ›</button>` : ''}
        ${waiting && matchesFull() ? `<div class="waiting full">💖 ${waiting} more ${waiting === 1 ? 'person wants' : 'people want'} to match. You have ${MAX_OPEN} undecided matches, so <b>Keep</b> or <b>Pass</b> on someone (top of their chat) to make room.</div>`
          : waiting ? `<div class="waiting"><span class="dots"><i></i><i></i><i></i></span> ${waiting} more ${waiting === 1 ? 'person is' : 'people are'} checking out your profile…</div>` : ''}
        ${more ? `<button class="meet-more" data-act="meetMore" ${state.sparkles < MORE_MATCHES.cost ? 'disabled' : ''}>🔮 <span><b>Meet ${more} more ${more === 1 ? 'person' : 'people'} now</b>${state.sparkles < MORE_MATCHES.cost ? `Earn ${MORE_MATCHES.cost - state.sparkles} more sparkles to skip the wait` : 'Skip the wait and the 10-match limit'}</span><span class="cost">✨ ${MORE_MATCHES.cost}</span></button>` : ''}
        ${!ids.length && !waiting ? `<div class="empty">No matches yet. Try widening who you're interested in from your profile.</div>` : ''}
        ${past.length ? `<details class="past"><summary>Past connections (${past.length})</summary><div class="list">${past.map(row).join('')}</div></details>` : ''}
      </div>`;
  }

  /* ----- chat ----- */
  function openChat(id) { go({ screen: 'chat', id }); }

  function chatChoices(m, c) {
    if (m.ended) return [];
    const sb = storyBeat(m);
    if (sb) return sb.choices || [];
    if (m.consentAsk) return [CONSENT.yes, CONSENT.no];
    if (m.askBack) return m.askBack.map(qid => ({ tone: 'ask', text: ASK_BY_ID[qid].text }));
    const own = c.chat || {}; // pack characters bring their own early replies
    if (m.step === 0) return own.openerReplies || CHAT.openerReplies;
    if (m.step === 1) return hobbyAnswers(c);
    if (m.step === 2) return firstQ(c).choices;
    if (m.pendingQ) return TALK_BY_ID[m.pendingQ].choices;
    return [];
  }
  const firstQ = c => (c.chat && c.chat.question) || ARCHETYPES[c.archetype].question;
  // a plain chat question (not a story beat, check-in or your own question): typing, hints and redo apply
  const plainQ = m => !m.ended && !m.storyRun && !m.consentAsk && !m.askBack && (m.step < 3 || !!m.pendingQ);
  const canUndo = m => !!(m.undo && m.undo.after === m.log.length && !m.ended);
  function hintTools(c, m) {
    const hint = plainQ(m) && !m.hint, undo = canUndo(m);
    // your balance is always in view while chatting, so you know what you can spend
    const bal = `<button class="tool-btn bal" data-act="earn" aria-label="You have ${state.sparkles} sparkles. Earn more">✨ ${state.sparkles}</button>`;
    if (!hint && !undo) return `<div class="tools-row">${bal}</div>`;
    return `<div class="tools-row">${bal}${hint ? `<button class="tool-btn" data-act="useHint" ${state.sparkles >= HINT_COST ? '' : 'disabled'}>💡 Read the room · ✨${HINT_COST}</button>` : ''}${undo
      ? `<button class="tool-btn" data-act="undoReply" ${state.sparkles >= UNDO_COST ? '' : 'disabled'}>↩️ Take that back · ✨${UNDO_COST}</button>` : ''}</div>`;
  }
  function useHint() {
    const m = state.matches[view.id];
    if (busy || !m || !plainQ(m) || m.hint || state.sparkles < HINT_COST) return;
    state.sparkles -= HINT_COST; m.hint = true; save(); render();
  }
  function undoReply() {
    const id = view.id, m = state.matches[id];
    if (busy || !m || !canUndo(m) || state.sparkles < UNDO_COST) return;
    state.sparkles -= UNDO_COST;
    const u = m.undo;
    Object.assign(m, u.fields);
    m.log.length = u.before;
    m.undo = null; m.hint = false;
    save(); render();
    toast(CHAR[id], '↩️ Un-sent', `${CHAR[id].name} never saw that. Try again.`, () => {});
  }

  function renderChat() {
    const c = CHAR[view.id], m = state.matches[view.id];
    if (m.unread || m.pingStreak) { m.unread = 0; m.pingStreak = 0; save(); }
    m.lastSeen = now();
    const msgs = m.log.map(x => x.gift
      ? `<div class="msg me gift"><span class="g-emoji">${GIFT[x.gift].emoji}</span>You sent ${c.name} a ${esc(GIFT[x.gift].name.toLowerCase())}</div>`
      : x.from === 'sys'
      ? `<div class="sys">${esc(x.text)}</div>`
      : `<div class="msg ${x.from}">${say(c, x.text)}</div>`).join('');
    const typing = view.typing ? `<div class="msg them typing"><span class="dots"><i></i><i></i><i></i></span></div>` : '';
    const h = heat(m);
    let bottom = '';
    if (m.ended) {
      bottom = `<div class="rest ended"><b>${BREAKUPS[m.ended].emoji} ${BREAKUPS[m.ended].status}</b>
        <span>${m.ended === 'ghost' ? `You stopped answering ${c.name}.` : `You and ${c.name} have ended things.`}</span></div>`;
    } else if (!busy && m.storyRun && !storyBeat(m).choices) {
      bottom = `<button class="btn primary big" data-act="resumeStory">📖 Continue the chapter</button>`;
    } else if (!busy && resting(m) && !m.storyRun) bottom = restBanner(c, m);
    else if (!busy) {
      const choices = chatChoices(m, c);
      if (choices.length) {
        const plain = plainQ(m);
        const fq = plain && m.step >= 3 && m.pendingQ && TALK_BY_ID[m.pendingQ].fav;
        const hinted = ch => plain && m.hint && toneLevel(c, ch.tone, qKey(m)) === 'love';
        bottom = hintTools(c, m) + `<div class="choices">${m.askBack && !m.storyRun && !m.consentAsk ? `<p class="ask-label">Ask ${esc(c.name)}…</p>` : ''}${choices.map((ch, i) =>
          `<button class="choice t-${ch.tone}${hinted(ch) ? ' hinted' : ''}" data-act="chatChoice" data-arg="${i}">${say(c, ch.text)}${hinted(ch) ? `<span class="hint-tag">💡 ${esc(c.name)} would love this</span>` : ''}</button>`).join('')}</div>` +
          (plain ? `<div class="fav-type">
            <input id="favInput" type="text" maxlength="${fq ? 40 : 120}" autocomplete="off" enterkeyhint="send" placeholder="${fq ? `${FAVES[fq].emoji} Or ${FAVES[fq].placeholder.charAt(0).toLowerCase() + FAVES[fq].placeholder.slice(1)}` : '✏️ Or type your own reply…'}" aria-label="Type your own answer">
            <button class="btn primary" data-act="sendTyped" aria-label="Send">➤</button></div>` : '') +
          '';
      } else {
        const again = m.dates > 0, s = storyNext(c.id);
        bottom = `${hintTools(c, m)}${bonusButton(c, m)}${s && s.open ? `<button class="btn story-btn" data-act="playStory">📖 Chapter ${s.num}: ${s.ch.emoji} ${esc(s.ch.title)} <small>⚡${TIME_GATE.costs.story}</small></button>` : ''}
        <div class="btn-row">
          <button class="btn soft" data-act="keepChatting">${h >= 2 ? '🌶️' : '💬'} Keep chatting</button>
          <button class="btn primary" data-act="planDate">📍 ${again ? 'Another date' : 'Ask on a date'}</button>
        </div>
        <button class="btn ghost game-link" data-act="askSomething">❓ Ask ${c.name} something</button>
        <button class="btn ghost game-link" data-act="gamePick">🎲 Challenge ${c.name} to a game</button>`;
      }
    }
    return `
      <header class="chat-head">
        <button class="back" data-act="home" aria-label="Back">‹</button>
        <button class="av-btn" data-act="charProfile" data-arg="${c.id}" aria-label="View ${esc(c.name)}'s profile">${avatar(c, 40)}</button>
        <div class="who"><b><button class="name-btn" data-act="charProfile" data-arg="${c.id}" tabindex="-1">${c.name}</button> ${resting(m) ? '<small class="zz">💤 away</small>' : `<small class="energy" title="Energy left this visit">⚡${Math.max(0, energyOf(m))}</small>`}</b><span>${hearts(m.affection)} <button class="heat h${Math.min(h, 2)}" data-act="charProfile" data-arg="${c.id}">${relOf(m).emoji} ${relOf(m).label}${h > 0 ? ` · <span aria-label="Heat ${curHeat(m)} of ${h}">${'🌶️'.repeat(curHeat(m))}<span class="dim-pep">${'🌶️'.repeat(h - curHeat(m))}</span></span>` : ''}</button></span></div>
        ${m.ended ? '' : `<button class="fav-btn ${m.fav ? 'on' : ''}" data-act="toggleFav" data-arg="${c.id}" aria-pressed="${!!m.fav}" aria-label="${m.fav ? 'Remove from favorites' : 'Add to favorites'}" title="${m.fav ? 'Favorite' : 'Add to favorites'}">${m.fav ? '⭐' : '☆'}</button>`}
        <button class="gift-btn" data-act="gifts" ${busy ? 'disabled' : ''} aria-label="Send a gift">🎁</button>
      </header>
      ${!m.ended && !kept(m) ? `<div class="decide-bar"><span>Keep ${esc(c.name)}?</span>
        <button class="btn primary slim" data-act="keepMatch" data-arg="${c.id}">💖 Keep</button>
        ${m.storyRun ? '' : `<button class="btn ghost slim" data-act="passScreen" data-arg="${c.id}">🙅 Pass</button>`}</div>` : ''}
      <div class="msgs" id="msgs" role="log" aria-live="polite" aria-label="Messages with ${c.name}"><div class="sys">You matched with ${c.name} 💘</div>${msgs}${typing}</div>
      <div class="composer">${bottom}</div>`;
  }

  function refreshChat(id) { if (view.screen === 'chat' && view.id === id) render(); }

  async function theyType(id, ms, text) {
    const m = state.matches[id]; // hold on to it in case the player switches profiles mid-typing
    if (view.screen === 'chat' && view.id === id) { view.typing = true; render(); }
    await sleep(ms);
    if (view.screen === 'chat' && view.id === id) view.typing = false;
    m.log.push({ from: 'them', text });
    save();
    if (state.matches[id] !== m) return;
    refreshChat(id);
    bump(id, `${CHAR[id].name} sent a message`, fill(text, ctxFor(CHAR[id])));
  }

  /* ----- favorite things: type your own answer, and they remember it ----- */
  const SMALL_WORDS = ['a', 'an', 'the', 'of', 'and', 'in', 'on', 'at', 'to', 'for', 'or', 'by'];
  function cleanFav(s) {
    s = String(s || '').replace(/[{}<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (s !== s.toLowerCase()) return s; // they chose their own capitals
    return s.split(' ').map((w, i) => i && SMALL_WORDS.includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }
  const favLine = (line, fav) => fill(line, { fav }); // {fav} / {Fav}; other placeholders fill in later
  function favCallback(m) { // something they haven't brought up yet
    const kinds = Object.keys(m.faves || {}).filter(k => !(m.favUsed || []).includes(k) && FAV_CALLBACKS[k]);
    if (!kinds.length) return null;
    const k = pick(kinds);
    (m.favUsed = m.favUsed || []).push(k);
    return favLine(pick(FAV_CALLBACKS[k]), m.faves[k]);
  }
  function sendTyped() {
    const el = document.getElementById('favInput');
    const m = state.matches[view.id];
    const isFav = m && m.step >= 3 && m.pendingQ && TALK_BY_ID[m.pendingQ].fav;
    const text = isFav ? cleanFav(el && el.value) : String((el && el.value) || '').replace(/[{}<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120);
    if (!text) { if (el) el.focus(); return; }
    chooseChat(-1, text);
  }

  /* ----- your turn to ask: after a gift, or any time from the chat ----- */
  const ASK_BY_ID = Object.fromEntries(ASK_BACK.map(q => [q.id, q]));
  function offerAsk(m, free) {
    const asked = m.askedBack || [];
    let pool = ASK_BACK.filter(q => !asked.includes(q.id));
    if (pool.length < 3) { m.askedBack = []; pool = ASK_BACK.slice(); }
    m.askBack = pool.sort(() => Math.random() - 0.5).slice(0, 3).map(q => q.id);
    m.askFree = !!free;
  }
  function pendingPrompt(m, c) { // the question they'd asked you before you changed the subject
    if (m.step === 1) return hobbyQ(c);
    if (m.step === 2) return firstQ(c).text;
    if (m.step >= 3 && m.pendingQ) return TALK_BY_ID[m.pendingQ].text;
    return null;
  }
  async function askBackAnswer(idx) {
    const id = view.id, c = CHAR[id], m = state.matches[id];
    const qid = m.askBack && m.askBack[idx];
    if (!qid || resting(m)) return;
    busy = true;
    if (!m.askFree) spend(id, 'chat');
    const q = ASK_BY_ID[qid];
    m.askBack = null; m.askFree = false;
    (m.askedBack = m.askedBack || []).push(qid);
    m.log.push({ from: 'me', text: q.text });
    if (m.status === 'new') m.status = 'chatting';
    addAffection(id, 1); // people like being asked about themselves
    save(); refreshChat(id);
    await theyType(id, 1300, pick(q.answers[c.archetype] || q.answers.sweet));
    const back = pendingPrompt(m, c);
    if (back) { await sleep(600); await theyType(id, 1200, `${pick(ASK_BACK_RESUME)} ${back}`); }
    busy = false;
    settle(id, m);
    refreshChat(id);
  }

  async function chooseChat(idx, typed) {
    if (busy) return;
    const id = view.id, c = CHAR[id], m = state.matches[id];
    if (m.ended) return;
    if (m.storyRun) return storyChoice(idx);
    if (m.consentAsk) return consentAnswer(idx);
    if (m.askBack) return askBackAnswer(idx);
    const q = m.step >= 3 && m.pendingQ ? TALK_BY_ID[m.pendingQ] : null;
    // a typed answer to a favorite-thing question counts as a warm, genuine reply;
    // any other typed reply lands fine but gets a vaguer answer
    const choice = typed && q && q.fav ? { tone: 'sweet', text: typed, fav: typed, typed: true }
      : typed ? { tone: 'typed', text: typed, typed: true, free: true } : chatChoices(m, c)[idx];
    if (!choice || resting(m)) return;
    busy = true;
    // snapshot so "Take that back" can undo a reply that didn't land
    const snap = { before: m.log.length, fields: { step: m.step, pendingQ: m.pendingQ, affection: m.affection, warmth: m.warmth,
      energy: m.energy, tired: m.tired, restUntil: m.restUntil, status: m.status } };
    m.undo = null; m.hint = false;
    spend(id, 'chat');
    const key = qKey(m); // before step/pendingQ move on
    const lvl = choice.free ? 'ok' : choice.typed ? 'love' : toneLevel(c, choice.tone, key);
    const shiftedLines = !choice.typed && toneReactions(c, choice.tone, lvl, key);
    m.log.push({ from: 'me', text: choice.typed ? choice.text : fill(choice.text, ctxFor(c)) });
    if (q) { m.pendingQ = null; warm(m, HEAT_STEPS[choice.tone] || 0); } else m.step += 1;
    if (q && q.fav && choice.fav) { m.faves = m.faves || {}; m.faves[q.fav] = choice.fav; }
    if (m.status === 'new') m.status = 'chatting';
    addAffection(id, POINTS[lvl]);
    save();
    refreshChat(id);
    const pool = q && q.pack && PACK.reactions[lvl].length ? PACK.reactions
      : q && q.tier >= 2 ? SPICY_REACTIONS : ARCHETYPES[c.archetype].reactions;
    const favPool = q && q.fav && choice.fav && (choice.typed ? (Math.random() < 0.5 ? FAV_REPLIES.know : FAV_REPLIES.unknown) : FAV_REPLIES.preset);
    await theyType(id, 1100, favPool ? favLine(pick(favPool), choice.fav) : choice.free ? pick(TYPED_REPLIES)
      : pool === ARCHETYPES[c.archetype].reactions ? (shiftedLines ? pick(shiftedLines) : reactLine(c, lvl)) : pick(pool[lvl]));
    const done = () => {
      busy = false;
      settle(id, m);
      if (lvl === 'meh' && state.matches[id] === m) { snap.after = m.log.length; m.undo = snap; save(); }
      refreshChat(id);
    };
    if (q) return done();
    let next;
    if (m.step === 1) next = hobbyQ(c);
    else if (m.step === 2) next = firstQ(c).text;
    else next = pick(CHAT.askOut);
    await sleep(500);
    await theyType(id, 1300, next);
    done();
  }

  async function keepChatting() {
    if (busy) return;
    const id = view.id, m = state.matches[id];
    if (m.ended || resting(m)) return;
    busy = true;
    if (needsConsent(m)) { // check in before things get spicier
      m.consentAsk = consented(m) + 1; // one step at a time
      save(); refreshChat(id);
      await theyType(id, 1300, CONSENT.ask[m.consentAsk]);
      busy = false; refreshChat(id);
      return;
    }
    // now and then they bring up a favorite thing you told them about
    if (m.faves && Math.random() < 0.35) {
      const cb = favCallback(m);
      if (cb) { await theyType(id, 1200, cb); await sleep(700); }
    }
    m.asked = m.asked || [];
    let t = talkTier(m);
    while (t > 0 && !tierPool(t).length) t--; // everything here is on your skip list
    const tier = tierPool(t);
    let pool = tier.filter(q => !m.asked.includes(q.id));
    if (!pool.length) { m.asked = m.asked.filter(a => !tier.some(q => q.id === a)); pool = tier; }
    const q = pick(pool);
    m.asked.push(q.id);
    save();
    refreshChat(id);
    await theyType(id, 1200, q.text);
    m.pendingQ = q.id;
    save();
    busy = false;
    refreshChat(id);
  }

  /* ----- gifts ----- */
  function renderGifts() {
    const c = CHAR[view.id];
    return `
      <header class="chat-head"><button class="back" data-act="openChat" data-arg="${c.id}" aria-label="Back">‹</button>
        <div class="who"><b>Send a gift</b><small>to ${c.name}</small></div>${wallet()}</header>
      ${starterCard()}
      <div class="gift-grid">${(state.inventory && state.inventory.wish ? `<button class="gift special" data-act="sendGift" data-arg="wish">
          <span class="g-emoji">💫</span><b>Wish in a Jar</b><small>+6 💗 · unforgettable</small><span class="cost">Owned ×${state.inventory.wish}</span></button>` : '') + GIFTS.map(g => {
        const can = state.sparkles >= g.cost;
        return `<button class="gift" data-act="sendGift" data-arg="${g.id}" ${can ? '' : 'disabled'}>
          <span class="g-emoji">${g.emoji}</span><b>${g.name}</b>
          <small>+${g.boost} 💗</small><span class="cost">✨ ${g.cost}</span></button>`;
      }).join('')}</div>
      <p class="hint center">Everyone has a favorite gift that counts double. Peek at their profile after your first date for a hint.</p>
      <div class="pad"><button class="btn soft big" data-act="earn">✨ Earn more sparkles</button></div>`;
  }

  async function sendGift(gid) {
    if (busy) return;
    const id = view.id, c = CHAR[id], m = state.matches[id], g = GIFT[gid];
    if (!g) return;
    if (g.special ? !(state.inventory && state.inventory[gid] > 0) : state.sparkles < g.cost) return;
    busy = true;
    m.undoable = false;
    if (g.special) state.inventory[gid] -= 1; else state.sparkles -= g.cost;
    m.log.push({ from: 'me', gift: gid });
    if (m.status === 'new') m.status = 'chatting';
    const fav = FAV_GIFTS[id] === gid;
    if (fav && !m.favFound) { m.favFound = true; remember(id, g.emoji, 'The perfect gift', `${c.name} loved the ${g.name.toLowerCase()} you sent.`); }
    if (g.special) remember(id, g.emoji, 'A wish in a jar', `You gave ${c.name} a wish. ${cap(c.pr.they)} said it already came true.`);
    addAffection(id, g.boost * (fav ? 2 : 1));
    save();
    go({ screen: 'chat', id });
    await theyType(id, 1300, g.special ? pick(WISH_REACTIONS) : pick(GIFT_REACTIONS[fav ? 'fav' : 'normal']).replace('{gift}', g.name.toLowerCase()));
    // the gift opened a door: your turn to ask them something (free)
    if (!m.ended && !m.storyRun && !m.consentAsk && !resting(m)) { offerAsk(m, true); save(); }
    busy = false;
    refreshChat(id);
  }

  /* ----- earn sparkles ----- */
  function renderEarn() {
    return `
      <header class="chat-head"><button class="back" data-act="earnBack" aria-label="Back">‹</button>
        <div class="who"><b>Earn sparkles</b><small>Spend them on gifts</small></div>${wallet()}</header>
      <div class="earn-list">
        <button class="earn-card" data-act="gamePick" style="--a:#fbc2eb;--b:#a6c1ee">
          <span class="e-emoji">🎲</span><div><b>Game date</b><small>${state.gamesPack && GPACK ? 'Four in a Row, Checkers, Rock Paper Scissors, the quiz or Sea Battle' : 'Four in a Row or Checkers'} against one of your matches.</small></div><span class="cost">${earnCost('game', `up to ✨ ${GAME_REWARDS.win.sparkles}`)}</span></button>
        ${packGames('solo').map(g => `<button class="earn-card" data-act="playPack" data-arg="${g.id}" style="--a:#ffd6a5;--b:#fdffb6">
          <span class="e-emoji">${g.emoji}</span><div><b>${g.name}</b><small>${esc(g.blurb)}</small></div><span class="cost">${earnCost('solo:' + g.id, 'up to ✨ 40')}</span></button>`).join('')}
        <button class="earn-card" data-act="playMemory" style="--a:#ff9a9e;--b:#fad0c4">
          <span class="e-emoji">🃏</span><div><b>Memory Match</b><small>Flip cards, find the pairs. Fewer moves = more sparkles.</small></div><span class="cost">${earnCost('memory', 'up to ✨ 40')}</span></button>
        <button class="earn-card" data-act="playScramble" style="--a:#a18cd1;--b:#fbc2eb">
          <span class="e-emoji">🔤</span><div><b>Love Letters</b><small>Unscramble the romantic word.</small></div><span class="cost">${earnCost('scramble', `✨ ${SPARKLE_REWARDS.scramble} each`)}</span></button>      </div>
      <p class="hint center">Each game pays out a few times an hour (Memory Match and the puzzles once, Love Letters 5 words, game dates 3). You also earn sparkles every time you go on a date.</p>
      ${shopOpen() ? `<h3 class="shop-title">✨ Sparkle shop</h3><div class="earn-list">${shopPacks().map(shopCard).join('')}</div>
        <p class="hint center">Sparkles are spent in the game only and can't be refunded or restored.</p>` : ''}`;
  }

  /* Memory Match */
  function newMemory(back) {
    const cards = [...MEMORY_EMOJIS, ...MEMORY_EMOJIS].map(e => ({ e, up: false, done: false }));
    for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
    return { screen: 'memory', back, cards, first: null, moves: 0, lock: false, reward: null };
  }
  function renderMemory() {
    const v = view;
    const done = v.reward != null;
    return `
      <header class="chat-head"><button class="back" data-act="earn" aria-label="Back">‹</button>
        <div class="who"><b>Memory Match</b><small>Moves: ${v.moves}</small></div>${wallet()}</header>
      <div class="mem-grid">${v.cards.map((cd, i) =>
        `<button class="mem ${cd.up || cd.done ? 'up' : ''} ${cd.done ? 'done' : ''}" data-act="flip" data-arg="${i}" aria-label="${cd.up || cd.done ? 'Card ' + cd.e + (cd.done ? ', matched' : '') : 'Face-down card'}"><span>${cd.up || cd.done ? cd.e : ''}</span></button>`).join('')}</div>
      ${done ? `<div class="win"><b>All matched in ${v.moves} moves!</b><span>+✨ ${v.reward}</span>${v.capped ? cappedNote('memory') : ''}
        <div class="btn-row"><button class="btn soft" data-act="earnBack">Done</button><button class="btn primary" data-act="playMemory">Play again</button></div></div>` : ''}`;
  }
  function flip(i) {
    const v = view, cd = v.cards[i];
    if (v.lock || cd.up || cd.done || v.reward != null) return;
    cd.up = true;
    if (v.first == null) { v.first = i; render(); return; }
    v.moves += 1;
    const a = v.cards[v.first];
    v.first = null;
    if (a.e === cd.e) {
      a.done = cd.done = true;
      if (v.cards.every(x => x.done)) {
        v.reward = Math.max(10, 40 - Math.max(0, v.moves - 8) * 3);
        if (takeEarn('memory')) earn(v.reward); else { v.capped = true; v.reward = 0; save(); }
      }
      render();
    } else {
      v.lock = true;
      render();
      setTimeout(() => { if (view !== v) return; a.up = cd.up = false; v.lock = false; render(); }, 750);
    }
  }

  /* Love Letters (word scramble) */
  function newScramble(back, prev) {
    let word;
    do { word = pick(SCRAMBLE_WORDS); } while (word === prev);
    let letters;
    do {
      letters = word.split('');
      for (let i = letters.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [letters[i], letters[j]] = [letters[j], letters[i]]; }
    } while (letters.join('') === word);
    return { screen: 'scramble', back, word, letters, picked: [], status: null, earned: prev ? view.earned : 0 };
  }
  function renderScramble() {
    const v = view;
    const answer = v.picked.map(i => v.letters[i]);
    const slots = v.word.split('').map((_, i) => `<span class="slot">${answer[i] || ''}</span>`).join('');
    return `
      <header class="chat-head"><button class="back" data-act="earn" aria-label="Back">‹</button>
        <div class="who"><b>Love Letters</b><small>Earned this round: ✨ ${v.earned}</small></div>${wallet()}</header>
      <div class="scramble">
        <p class="sub center">Unscramble the romantic word 💌</p>
        <div class="slots ${v.status === 'wrong' ? 'shake' : ''} ${v.status === 'right' ? 'right' : ''}">${slots}</div>
        ${v.status === 'right' ? `<div class="win"><b>Yes! ${v.word} 💘</b><span>+✨ ${v.capped ? 0 : SPARKLE_REWARDS.scramble}</span>${v.capped ? cappedNote('scramble') : ''}
          <div class="btn-row"><button class="btn soft" data-act="earnBack">Done</button><button class="btn primary" data-act="nextWord">Next word</button></div></div>` : `
        <div class="tiles">${v.letters.map((ch, i) =>
          `<button class="tile" data-act="tapLetter" data-arg="${i}" ${v.picked.includes(i) ? 'disabled' : ''}>${ch}</button>`).join('')}</div>
        <div class="btn-row"><button class="btn soft" data-act="undoLetter">⌫ Undo</button><button class="btn soft" data-act="nextWord">Skip</button></div>`}
      </div>`;
  }
  function tapLetter(i) {
    const v = view;
    if (v.status || v.picked.includes(i)) return;
    v.picked.push(i);
    if (v.picked.length === v.word.length) {
      if (v.picked.map(j => v.letters[j]).join('') === v.word) {
        v.status = 'right';
        if (takeEarn('scramble')) { v.earned += SPARKLE_REWARDS.scramble; earn(SPARKLE_REWARDS.scramble); } else { v.capped = true; save(); }
      } else {
        v.status = 'wrong';
        setTimeout(() => { if (view !== v) return; v.picked = []; v.status = null; render(); }, 650);
      }
    }
    render();
  }

  /* ===================== GAME DATES ===================== */
  function renderGamePick() {
    const ids = state.order;
    const sel = view.id;
    return `
      <header class="chat-head"><button class="back" data-act="gameBack" aria-label="Back">‹</button>
        <div class="who"><b>🎲 Game date</b><small>Play together, earn ✨ sparkles</small></div>${wallet()}</header>
      <div class="pad">
        ${ids.length ? `
          <h4 class="label">Who are you playing with?</h4>
          <div class="new-row pick-row">${ids.filter(id => isActive(state.matches[id])).map(id => `
            <button class="new-match ${id === sel ? 'sel' : ''} ${resting(state.matches[id]) ? 'away' : ''}" data-act="gameWho" data-arg="${id}">${avatar(CHAR[id], 56)}<span>${resting(state.matches[id]) ? '💤 ' : ''}${CHAR[id].name}</span></button>`).join('')}</div>
          ${sel && resting(state.matches[sel]) ? `<p class="hint center">💤 ${CHAR[sel].name} is away for ${restClock(state.matches[sel])}. Pick someone else, or wait.</p>` : ''}
          <h4 class="label">Pick a game</h4>
          <div class="earn-list flush">${dateGames().map(g => `
            <button class="earn-card" data-act="startGame" data-arg="${g.id}" ${sel && !resting(state.matches[sel]) ? '' : 'disabled'} style="--a:#ffd3e1;--b:#e3d5ff">
              <span class="e-emoji">${g.emoji}</span><div><b>${g.name}</b><small>${g.blurb}</small></div>
              <span class="cost">✨ ${GAME_REWARDS.lose.sparkles}–${GAME_REWARDS.win.sparkles}</span></button>`).join('')}
          </div>
          <p class="hint center">Win for ✨ ${GAME_REWARDS.win.sparkles}. Lose and you still get ✨ ${GAME_REWARDS.lose.sparkles}, and they like you a little more for being a good sport.</p>`
        : `<div class="empty">Match with someone first, then challenge them to a game.</div>`}
        ${GPACK && !state.gamesPack ? `<div class="packs" style="margin-top:16px">${gamesPackCard()}</div>` : ''}
      </div>`;
  }

  /* ----- Games Pack (games-pack.js): five more games that draw themselves ----- */
  const packGames = mode => GPACK && state.gamesPack ? GPACK.games.filter(g => g.mode === mode) : [];
  const dateGames = () => GAMES.concat(packGames('vs'));
  const anyGame = gid => GAMES.find(x => x.id === gid) || (GPACK && GPACK.games.find(x => x.id === gid));
  function gamesPackCard() {
    return `<div class="pack gp-pack">
      <span class="p-emoji" aria-hidden="true">${GPACK.games.slice(0, 3).map(g => g.emoji).join('')}</span>
      <div><b>Games Pack</b><small>${GPACK.games.map(g => esc(g.name)).join(', ')}. Three new game dates and two solo puzzles for sparkles.</small></div>
      ${state.gamesPack ? '<span class="cost">Unlocked</span>' : packButton('gamesPack')}</div>`;
  }
  function quizPartner(c) {
    return { name: c.name, archetype: c.archetype, job: c.job, age: ageOf(c),
      hobbies: (c.hobbies || []).map(h => HOBBY[h] ? HOBBY[h].label : h),
      venue: VENUES[c.venue] ? VENUES[c.venue].name : '', favGift: GIFT[FAV_GIFTS[c.id]] ? GIFT[FAV_GIFTS[c.id]].name : '' };
  }
  function quizPool() {
    const cs = Object.values(CHAR);
    return { jobs: cs.map(c => c.job), ages: cs.map(c => ageOf(c)), hobbies: HOBBIES.map(h => h.label),
      venues: Object.values(VENUES).filter(v => !v.special).map(v => v.name), gifts: GIFTS.map(g => g.name) };
  }
  function startPackGame(gid, solo) {
    if (!solo) { const id = view.id; if (!id || !state.matches[id] || resting(state.matches[id])) return; spend(id, 'game'); }
    go({ screen: 'pgame', solo: !!solo, id: solo ? null : view.id, game: gid, over: null,
      back: solo ? (view.screen === 'pgame' ? view.back : view) : view.back, // solo games return to the Earn screen
      line: solo ? '' : fill(pick(GAME_LINES.start), ctxFor(CHAR[view.id])) });
  }
  function mountPackGame(slot) {
    const v = view, c = v.solo ? null : CHAR[v.id];
    const el = document.createElement('div');
    slot.replaceWith(el);
    const inst = GPACK.mount(v.game, el, {
      partner: c ? quizPartner(c) : undefined, pool: quizPool(),
      reducedMotion: !!state.reduceMotion || matchMedia('(prefers-reduced-motion: reduce)').matches,
      haptic: () => NATIVE.haptic('light'),
      say: text => { v.line = text; const b = document.getElementById('gp-say'); if (b && view === v) b.textContent = text; },
      done: res => {
        if (view !== v || v.over) return;
        if (v.solo) {
          v.over = res;
          if (res.sparkles && !takeEarn('solo:' + v.game)) { v.capped = true; v.over = { ...res, sparkles: 0 }; }
          state.sparkles += v.over.sparkles || 0;
          if (v.over.sparkles) NATIVE.haptic('medium');
          save(); render();
        } else finishGame(res);
      },
    });
    gpRun = { view: v, el, inst };
  }
  function renderPGame() {
    const v = view, game = anyGame(v.game), c = v.solo ? null : CHAR[v.id];
    let bottom = '';
    if (v.solo && v.over) {
      bottom = `<div class="win"><b>${game.emoji} ${v.over.score} points</b><span>+✨ ${v.over.sparkles}</span>${v.capped ? cappedNote('solo:' + v.game) : ''}
        <div class="btn-row"><button class="btn soft" data-act="gameBack">Done</button><button class="btn primary" data-act="playPack" data-arg="${v.game}">Play again</button></div></div>`;
    } else if (!v.solo && v.over) {
      const r = GAME_REWARDS[v.over];
      const title = { win: '🏆 You won!', lose: `${c.name} won!`, draw: '🤝 It\'s a draw' }[v.over];
      bottom = `<div class="win"><b>${title}</b><span>+✨ ${v.paid} · +${r.affection} 💗</span>${v.paid ? '' : cappedNote('game')}
        <div class="btn-row"><button class="btn soft" data-act="openChat" data-arg="${c.id}">Back to chat</button>${resting(state.matches[c.id])
          ? `<button class="btn primary" disabled>💤 ${c.name} needs a break</button>`
          : `<button class="btn primary" data-act="startGame" data-arg="${v.game}">Rematch</button>`}</div></div>`;
    } else if (!v.solo) bottom = '<button class="btn ghost" data-act="resign">Forfeit</button>';
    return `
      <header class="chat-head"><button class="back" data-act="${v.solo ? 'gameBack' : 'openChat'}" ${c ? `data-arg="${c.id}"` : ''} aria-label="Back">‹</button>
        <div class="who"><b>${game.emoji} ${game.name}</b><small>${c ? `vs ${c.name}` : 'Solo · earn sparkles'}</small></div>${wallet()}</header>
      <div class="game"${c ? ` style="--them:${c.colors[0]}"` : ''}>
        ${c ? `<div class="say">${avatar(c, 38)}<div class="bubble" id="gp-say">${esc(v.line)}</div></div>` : ''}
        <div id="gp-slot"></div>
        ${bottom}
      </div>`;
  }

  function startGame(gameId) {
    if (GPACK && GPACK.games.some(g => g.id === gameId)) return startPackGame(gameId, false);
    const id = view.id;
    if (!id || !state.matches[id] || resting(state.matches[id])) return;
    spend(id, 'game');
    const g = { screen: 'game', id, game: gameId, back: view.back, over: null, thinking: false, moves: 0,
      line: fill(pick(GAME_LINES.start), ctxFor(CHAR[id])) };
    if (gameId === 'c4') g.board = Array.from({ length: 6 }, () => Array(7).fill(0));
    else { g.board = ckNew(); g.sel = null; g.chain = null; }
    go(g);
  }

  /* game piece colors: the player picks theirs, the opponent gets a clearly different one */
  const PIECE_COLORS = [
    { id: 'pink', name: 'Pink', c: '#ff5c8a', hi: '#ffb3c9', vs: 'blue' },
    { id: 'red', name: 'Red', c: '#e0313f', hi: '#ff9aa2', vs: 'yellow' },
    { id: 'orange', name: 'Orange', c: '#f77f00', hi: '#ffc677', vs: 'blue' },
    { id: 'yellow', name: 'Yellow', c: '#f2b100', hi: '#ffe48a', vs: 'red' },
    { id: 'green', name: 'Green', c: '#1f9d55', hi: '#8fe3b0', vs: 'pink' },
    { id: 'blue', name: 'Blue', c: '#2f6fe4', hi: '#9cc0ff', vs: 'orange' },
  ];
  const pieceColor = id => PIECE_COLORS.find(p => p.id === id) || PIECE_COLORS[0];
  function pieceVars() {
    const me = pieceColor(state.pieceColor), op = pieceColor(me.vs);
    return `--p1:${me.c};--p1h:${me.hi};--p2:${op.c};--p2h:${op.hi}`;
  }
  function piecePicker(c) {
    const me = pieceColor(state.pieceColor), op = pieceColor(me.vs);
    return `<div class="piece-pick" role="radiogroup" aria-label="Your piece color">
      <span>You</span>${PIECE_COLORS.map(p => `<button class="pp-dot${p.id === me.id ? ' on' : ''}" role="radio" aria-checked="${p.id === me.id}" aria-label="${p.name}" data-act="pieceColor" data-arg="${p.id}" style="--pc:${p.c};--ph:${p.hi}"></button>`).join('')}
      <span class="pp-vs">${esc(c.name)} <i class="pp-dot" style="--pc:${op.c};--ph:${op.hi}" aria-label="${op.name}"></i></span></div>`;
  }

  function renderGame() {
    const v = view, c = CHAR[v.id], game = GAMES.find(x => x.id === v.game);
    const board = v.game === 'c4' ? renderC4(v, c) : renderCk(v, c);
    let bottom;
    if (v.over) {
      const r = GAME_REWARDS[v.over];
      const title = { win: '🏆 You won!', lose: `${c.name} won!`, draw: '🤝 It\'s a draw' }[v.over];
      bottom = `<div class="win"><b>${title}</b><span>+✨ ${v.paid} · +${r.affection} 💗</span>${v.paid ? '' : cappedNote('game')}
        <div class="btn-row"><button class="btn soft" data-act="openChat" data-arg="${c.id}">Back to chat</button>${resting(state.matches[c.id])
          ? `<button class="btn primary" disabled>💤 ${c.name} needs a break</button>`
          : `<button class="btn primary" data-act="startGame" data-arg="${v.game}">Rematch</button>`}</div></div>`;
    } else {
      bottom = `<p class="turn">${v.thinking ? `${c.name} is thinking…` : 'Your turn'}</p>
        <button class="btn ghost" data-act="resign">Forfeit</button>`;
    }
    return `
      <header class="chat-head"><button class="back" data-act="openChat" data-arg="${c.id}" aria-label="Back">‹</button>
        <div class="who"><b>${game.emoji} ${game.name}</b><small>vs ${c.name}</small></div>${wallet()}</header>
      <div class="game" style="--them:${c.colors[0]};${pieceVars()}">
        <div class="say">${avatar(c, 38)}<div class="bubble">${esc(v.line)}</div></div>
        ${piecePicker(c)}
        ${board}
        ${bottom}
      </div>`;
  }

  function gameSay(key, chance = 1) {
    if (Math.random() <= chance) view.line = fill(pick(GAME_LINES[key]), ctxFor(CHAR[view.id]));
  }

  function finishGame(result) {
    const v = view, id = v.id, c = CHAR[id], m = state.matches[id];
    if (gpRun && gpRun.view === v) { // freeze a pack game (e.g. on forfeit)
      gpRun.inst.destroy();
      gpRun.el.querySelectorAll('button').forEach(b => { b.disabled = true; });
    }
    v.over = result; v.thinking = false;
    const r = GAME_REWARDS[result];
    v.paid = takeEarn('game') ? r.sparkles : 0; // affection always counts; sparkles a few times an hour
    state.sparkles += v.paid;
    if (m) {
      const game = anyGame(v.game);
      const how = { win: 'you won!', lose: `${c.name} won!`, draw: 'a draw!' }[result];
      m.log.push({ from: 'sys', text: `${game.emoji} You played ${game.name}: ${how}` });
      remember(id, game.emoji, `${game.name} night`, cap(how));
      addAffection(id, r.affection);
    }
    gameSay({ win: 'youWon', lose: 'theyWon', draw: 'draw' }[result]);
    settle(id, m);
    save();
    render();
  }

  /* ----- Four in a Row (7×6) ----- */
  const c4Clone = b => b.map(r => r.slice());
  function c4Drop(b, col, p) { for (let r = 5; r >= 0; r--) if (!b[r][col]) { b[r][col] = p; return r; } return -1; }
  function c4Valid(b) { return [0, 1, 2, 3, 4, 5, 6].filter(col => !b[0][col]); }
  function c4Win(b, p) {
    for (let r = 0; r < 6; r++) for (let col = 0; col < 7; col++) {
      if (b[r][col] !== p) continue;
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        let k = 1;
        while (k < 4) { const rr = r + dr * k, cc = col + dc * k; if (rr < 0 || rr > 5 || cc < 0 || cc > 6 || b[rr][cc] !== p) break; k++; }
        if (k === 4) return true;
      }
    }
    return false;
  }
  function c4Ai(b) {
    const valid = c4Valid(b);
    for (const col of valid) { const t = c4Clone(b); c4Drop(t, col, 2); if (c4Win(t, 2)) return col; }   // win if possible
    for (const col of valid) { const t = c4Clone(b); c4Drop(t, col, 1); if (c4Win(t, 1)) return col; }   // block
    const safe = valid.filter(col => {                                                                     // don't set up the player
      const t = c4Clone(b); c4Drop(t, col, 2);
      return !c4Valid(t).some(c2 => { const u = c4Clone(t); c4Drop(u, c2, 1); return c4Win(u, 1); });
    });
    const pool = safe.length ? safe : valid;
    return pool.map(col => ({ col, s: -Math.abs(3 - col) + Math.random() * 2.2 })).sort((a, b) => b.s - a.s)[0].col;
  }
  function renderC4(v) {
    const playable = !v.over && !v.thinking;
    return `<div class="c4">${[0, 1, 2, 3, 4, 5, 6].map(col => `
      <button class="c4-col" data-act="c4" data-arg="${col}" ${playable && !v.board[0][col] ? '' : 'disabled'} aria-label="Column ${col + 1}">
        ${v.board.map((row, r) => `<span aria-hidden="true" class="disc d${row[col]} ${v.last && v.last[0] === r && v.last[1] === col ? 'new' : ''}"></span>`).join('')}</button>`).join('')}</div>`;
  }
  function c4Play(col) {
    const v = view;
    if (v.over || v.thinking) return;
    const row = c4Drop(v.board, col, 1);
    if (row < 0) return;
    v.last = [row, col];
    v.moves++;
    if (c4Win(v.board, 1)) return finishGame('win');
    if (!c4Valid(v.board).length) return finishGame('draw');
    v.thinking = true;
    gameSay('theirs', 0.35);
    render();
    setTimeout(() => {
      if (view !== v) return;
      const aiCol = c4Ai(v.board);
      v.last = [c4Drop(v.board, aiCol, 2), aiCol];
      v.thinking = false;
      if (c4Win(v.board, 2)) return finishGame('lose');
      if (!c4Valid(v.board).length) return finishGame('draw');
      render();
    }, 750);
  }

  /* ----- Checkers (8×8, forced captures, multi-jumps, kings) ----- */
  function ckNew() {
    const b = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (let r = 0; r < 8; r++) for (let col = 0; col < 8; col++) {
      if ((r + col) % 2 !== 1) continue;
      if (r < 3) b[r][col] = { p: 2, k: false };
      if (r > 4) b[r][col] = { p: 1, k: false };
    }
    return b;
  }
  const ckIn = (r, col) => r >= 0 && r < 8 && col >= 0 && col < 8;
  function ckDirs(pc) { return pc.k ? [[-1, -1], [-1, 1], [1, -1], [1, 1]] : pc.p === 1 ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]]; }
  function ckCaps(b, r, col) {
    const pc = b[r][col], out = [];
    for (const [dr, dc] of ckDirs(pc)) {
      const mr = r + dr, mc = col + dc, tr = r + 2 * dr, tc = col + 2 * dc;
      if (ckIn(tr, tc) && b[mr][mc] && b[mr][mc].p !== pc.p && !b[tr][tc]) out.push({ fr: r, fc: col, tr, tc, cap: [mr, mc] });
    }
    return out;
  }
  function ckSteps(b, r, col) {
    return ckDirs(b[r][col]).map(([dr, dc]) => ({ fr: r, fc: col, tr: r + dr, tc: col + dc }))
      .filter(m => ckIn(m.tr, m.tc) && !b[m.tr][m.tc]);
  }
  function ckMoves(b, p) {
    const caps = [], steps = [];
    for (let r = 0; r < 8; r++) for (let col = 0; col < 8; col++) {
      if (!b[r][col] || b[r][col].p !== p) continue;
      caps.push(...ckCaps(b, r, col)); steps.push(...ckSteps(b, r, col));
    }
    return caps.length ? caps : steps; // captures are mandatory
  }
  function ckApply(b, m) {
    const pc = b[m.fr][m.fc];
    b[m.fr][m.fc] = null; b[m.tr][m.tc] = pc;
    if (m.cap) b[m.cap[0]][m.cap[1]] = null;
    if (!pc.k && ((pc.p === 1 && m.tr === 0) || (pc.p === 2 && m.tr === 7))) { pc.k = true; return true; }
    return false;
  }
  const ckClone = b => b.map(r => r.map(x => x && { ...x }));
  function ckScore(b, m) {
    const t = ckClone(b);
    const promoted = ckApply(t, m);
    const exposed = ckMoves(t, 1).some(x => x.cap && x.cap[0] === m.tr && x.cap[1] === m.tc);
    return (m.cap ? 10 : 0) + (promoted ? 6 : 0) + (exposed ? -5 : 2) + (b[m.fr][m.fc].k ? 0 : m.tr * 0.2) + Math.random() * 1.5;
  }
  function ckLegalFrom(v, r, col) {
    if (v.chain) return v.chain[0] === r && v.chain[1] === col ? ckCaps(v.board, r, col) : [];
    return ckMoves(v.board, 1).filter(m => m.fr === r && m.fc === col);
  }
  function renderCk(v) {
    const dests = v.sel ? ckLegalFrom(v, v.sel[0], v.sel[1]) : [];
    const movable = new Set(!v.over && !v.thinking ? (v.chain ? [v.chain.join(',')] : ckMoves(v.board, 1).map(m => m.fr + ',' + m.fc)) : []);
    let html = '<div class="ck">';
    for (let r = 0; r < 8; r++) for (let col = 0; col < 8; col++) {
      const dark = (r + col) % 2 === 1, pc = v.board[r][col];
      const isSel = v.sel && v.sel[0] === r && v.sel[1] === col;
      const isDest = dests.some(m => m.tr === r && m.tc === col);
      const cls = ['sq', dark ? 'dark' : 'light', isSel ? 'sel' : '', isDest ? 'dest' : '', movable.has(r + ',' + col) ? 'can' : ''].join(' ');
      const what = pc ? `${pc.p === 1 ? 'your' : 'their'} ${pc.k ? 'king' : 'piece'}` : isDest ? 'you can move here' : 'empty';
      html += dark ? `<button class="${cls}" data-act="ck" data-arg="${r},${col}" aria-label="Row ${r + 1}, column ${col + 1}: ${what}${isSel ? ', selected' : ''}">${pc ? `<span class="pc p${pc.p}">${pc.k ? '👑' : ''}</span>` : ''}</button>`
        : `<span class="${cls}"></span>`;
    }
    return html + '</div>';
  }
  function ckClick(arg) {
    const v = view;
    if (v.over || v.thinking) return;
    const [r, col] = arg.split(',').map(Number);
    const pc = v.board[r][col];
    if (pc && pc.p === 1 && !v.chain) {
      v.sel = ckLegalFrom(v, r, col).length ? [r, col] : null;
      return render();
    }
    if (!v.sel) return;
    const m = ckLegalFrom(v, v.sel[0], v.sel[1]).find(x => x.tr === r && x.tc === col);
    if (!m) return;
    const promoted = ckApply(v.board, m);
    v.moves++;
    if (m.cap && !promoted && ckCaps(v.board, r, col).length) { // keep jumping
      v.chain = [r, col]; v.sel = [r, col];
      gameSay('good', 0.5);
      return render();
    }
    v.chain = null; v.sel = null;
    if (m.cap) gameSay('good', 0.4);
    ckAfterPlayer();
  }
  function ckAfterPlayer() {
    const v = view;
    if (!ckMoves(v.board, 2).length) return finishGame('win');
    if (v.moves > 160) return finishGame('draw');
    v.thinking = true;
    gameSay('theirs', 0.3);
    render();
    const step = (from) => setTimeout(() => {
      if (view !== v) return;
      const options = from ? ckCaps(v.board, from[0], from[1]) : ckMoves(v.board, 2);
      const m = options.map(x => ({ x, s: ckScore(v.board, x) })).sort((a, b) => b.s - a.s)[0].x;
      const promoted = ckApply(v.board, m);
      v.moves++;
      if (m.cap && !promoted && ckCaps(v.board, m.tr, m.tc).length) { render(); return step([m.tr, m.tc]); }
      v.thinking = false;
      if (!ckMoves(v.board, 1).length) return finishGame('lose');
      render();
    }, from ? 450 : 800);
    step(null);
  }

  /* ----- character profile ----- */
  function renderCharProfile() {
    const c = CHAR[view.id], m = state.matches[view.id];
    const shared = sharedHobbies(c);
    return `
      <div class="cprof" style="--a:${c.colors[0]};--b:${c.colors[1]}">
        <button class="back light" data-act="openChat" data-arg="${c.id}" aria-label="Back">‹</button>
        <div class="cprof-hero">${avatar(c, 110)}<div class="hero-tag"><h2>${c.name}, ${ageOf(c)}</h2><p>${c.pronouns}${c.creature ? ` · ${c.emoji} ${esc(c.creature)}` : ''} · ${esc(c.job)}</p></div></div>
        <div class="card">
          <p class="bio">“${esc(c.bio)}”</p>
          <h4>Into</h4>
          <div class="chips static">${c.hobbies.map(h => `<span class="chip ${shared.includes(h) ? 'on' : ''}">${HOBBY[h].emoji} ${HOBBY[h].label}</span>`).join('')}</div>
          ${shared.length ? `<p class="hint">💗 You both like ${shared.map(h => HOBBY[h].phrase).join(' & ')}</p>` : ''}
          <h4>Favorite spot</h4>
          <p>${VENUES[c.venue].emoji} ${VENUES[c.venue].name}</p>
          <h4>Favorite gift</h4>
          <p>${m.dates > 0 ? `${GIFT[FAV_GIFTS[c.id]].emoji} ${GIFT[FAV_GIFTS[c.id]].name}` : '🔒 Go on a date to find out'}</p>
        </div>
        <div class="card">
          <h4>Your story together</h4>
          ${storyCard(c, m)}
          <button class="btn soft slim" data-act="memories" data-arg="${c.id}">📒 Memories (${(m.memories || []).length})</button>
          ${!m.ended && hangPartners(c.id).length ? `<button class="btn soft slim" data-act="hangout">👥 Group hangout with your polycule</button>` : ''}
        </div>
        ${m.ended ? `<div class="card"><p class="hint" style="margin:0">${BREAKUPS[m.ended].emoji} ${BREAKUPS[m.ended].status}. This connection has ended.</p></div>` : `
        <div class="card rel-card">
          <h4>What are you two?</h4>
          <div class="rel-list">${RELATIONSHIPS.filter(r => relAvailable(r, m)).map(r => {
            const open = relUnlocked(m, r), cur = relOf(m).id === r.id;
            const need = [];
            if (m.affection < r.min) need.push(`${r.min - m.affection} more 💗`);
            if (m.dates < r.dates) need.push(`${r.dates - m.dates} more date${r.dates - m.dates > 1 ? 's' : ''}`);
            return `<button class="rel ${cur ? 'on' : ''}" data-act="setRel" data-arg="${r.id}" ${open && !cur ? '' : 'disabled'}>
              <span class="rel-emoji">${open ? r.emoji : '🔒'}</span><span class="rel-name">${r.label}</span>
              <small>${cur ? 'Current · ' : ''}${open ? peppers(Math.min(r.heat, spice())) : 'Needs ' + need.join(' + ')}</small></button>`;
          }).join('')}</div>
          <p class="hint">Affection: ${m.affection} 💗 · Dates: ${m.dates}. Chat, send gifts and go on dates to unlock more.${RELATIONSHIPS.some(r => r.poly && !relAvailable(r, m)) ? ' 💞 Polycule unlocks once you\'re dating someone else too.' : ''}</p>
        </div>
        ${m.dates ? `<button class="btn ghost danger-link" data-act="breakupScreen">💔 End things with ${c.name}</button>`
          : `${kept(m) ? '' : `<button class="btn primary" data-act="keepMatch" data-arg="${c.id}" style="margin:14px 0 0">💖 Keep ${c.name}</button>`}
            <button class="btn ghost danger-link" data-act="passScreen">🙅 I'm not interested in ${c.name}</button>`}`}
      </div>`;
  }

  function storyCard(c, m) {
    const chs = STORY[c.id] || [];
    if (!chs.length) return '<p class="hint">Their story is still being written.</p>';
    const done = m.chapters || [], s = storyNext(c.id);
    const list = chs.map((ch, i) => {
      const isDone = done.includes(i), skipped = !isDone && !okTopics(ch.topics), cur = s && s.idx === i;
      const state_ = isDone ? '✓' : skipped ? 'skipped' : cur && s.open ? 'ready' : '🔒';
      return `<li class="${isDone ? 'done' : ''} ${cur && s.open ? 'ready' : ''}"><span>${isDone || (cur && s.open) ? ch.emoji : '·'}</span> ${isDone || (cur && s.open) ? esc(ch.title) : `Chapter ${i + 1}`} <small>${state_}</small></li>`;
    }).join('');
    let need = '';
    if (s && !s.open) {
      const bits = [];
      if (m.affection < s.gate.affection) bits.push(`${s.gate.affection - m.affection} more 💗`);
      if (m.dates < s.gate.dates) bits.push(`${s.gate.dates - m.dates} more date${s.gate.dates - m.dates > 1 ? 's' : ''}`);
      need = `<p class="hint">Next chapter: ${bits.join(' + ')}</p>`;
    }
    const bonus = bonusFor(c.id), bdone = m.bonusDone || [];
    const blist = bonus.length ? `<ol class="chapters bonus-list">${bonus.map((ch, i) => {
      const isDone = bdone.includes(i), skipped = !isDone && !okTopics(ch.topics);
      return `<li class="${isDone ? 'done' : ''}"><span>${isDone ? ch.emoji : '🌟'}</span> ${isDone ? esc(ch.title) : `Bonus ${i + 1}`} <small>${isDone ? '✓' : skipped ? 'skipped' : m.storyDone ? '✨' + BONUS_COST : '🔒 after the story'}</small></li>`;
    }).join('')}</ol>` : '';
    return `<ol class="chapters">${list}</ol>${m.storyDone ? '<p class="hint">💫 Story complete</p>' : need}${blist}`;
  }

  function renderMemories() {
    const c = CHAR[view.id], m = state.matches[view.id], mems = (m.memories || []).slice().reverse();
    return `
      <header class="chat-head"><button class="back" data-act="charProfile" data-arg="${c.id}" aria-label="Back">‹</button>
        ${avatar(c, 36)}<div class="who"><b>Memories</b><small>You &amp; ${c.name}</small></div></header>
      <div class="scrapbook">${mems.length ? mems.map((x, i) => `
        <div class="keepsake" style="--r:${(i % 3 - 1) * 1.2}deg">
          <span class="k-emoji" aria-hidden="true">${x.emoji}</span>
          <div><b>${say(c, x.title)}</b><p>${say(c, x.text)}</p><small>${fmtDate(x.at)}</small></div>
        </div>`).join('') : '<div class="empty">No memories yet. Go make some!</div>'}</div>`;
  }

  /* ----- not interested: a polite pass on someone you haven't dated ----- */
  function renderPass() {
    const c = CHAR[view.id];
    return `
      <header class="chat-head"><button class="back" data-act="charProfile" data-arg="${c.id}" aria-label="Back">‹</button>
        ${avatar(c, 36)}<div class="who"><b>Not interested</b><small>in ${c.name}</small></div></header>
      <div class="pad pass">
        <div class="pass-av">${avatar(c, 96)}</div>
        <h2 class="center">Are you sure?</h2>
        <p class="sub center">${c.name} will be removed from your matches and won't come back on this profile. Your chat will be deleted. Someone new might come along instead.</p>
        <button class="btn primary big" data-act="passYes">Yes, I'm not interested</button>
        <button class="btn soft big" data-act="charProfile" data-arg="${c.id}" style="margin-top:10px">Never mind</button>
      </div>`;
  }
  function doPass() {
    if (busy) return;
    const id = view.id, c = CHAR[id], m = state.matches[id], p = state.profile;
    if (!m || m.dates) return;
    delete state.matches[id];
    state.order = state.order.filter(x => x !== id);
    (p.passed = p.passed || []).push(id);
    if (c.creature && p.creatures) p.creatures[c.type] = 'off';
    // make room for someone new
    const have = [...state.order, ...state.queue].filter(x => !CHAR[x].creature).length;
    const extra = c.creature ? [] : findMatches(p, [...state.order, ...state.queue, ...p.passed]).slice(0, Math.max(0, matchLimit(p) - have));
    state.queue.push(...extra);
    save();
    go({ screen: 'home' });
    toast(null, `You passed on ${c.name}`, state.queue.length ? 'Someone new might be along soon. 💫' : 'No worries. Your matches list is updated.', () => {});
    startDrip();
  }

  function renderBreakup() {
    const c = CHAR[view.id];
    return `
      <header class="chat-head"><button class="back" data-act="charProfile" data-arg="${c.id}" aria-label="Back">‹</button>
        ${avatar(c, 36)}<div class="who"><b>End things</b><small>with ${c.name}</small></div></header>
      <div class="pad">
        <p class="sub">How do you want to do this? There's no undo. ${c.name} will move to Past connections.</p>
        <div class="earn-list flush">${Object.entries(BREAKUPS).map(([k, b]) => `
          <button class="earn-card bk-${k}" data-act="breakup" data-arg="${k}">
            <span class="e-emoji">${b.emoji}</span><div><b>${b.label}</b><small>${b.blurb}</small></div></button>`).join('')}</div>
        <button class="btn soft big" data-act="charProfile" data-arg="${c.id}">Never mind</button>
      </div>`;
  }

  async function setRel(rid) {
    if (busy) return;
    const id = view.id, m = state.matches[id], r = REL[rid];
    if (!r || m.ended || !relUnlocked(m, r) || !relAvailable(r, m)) return;
    busy = true;
    m.rel = rid;
    m.log.push({ from: 'sys', text: `${r.emoji} You and ${CHAR[id].name} are now: ${r.label}` });
    remember(id, r.emoji, `Became ${r.label}`, `You and ${CHAR[id].name} made it official-ish.`);
    save();
    go({ screen: 'chat', id });
    await theyType(id, 1200, r.reply);
    busy = false;
    refreshChat(id);
  }

  /* ----- pick a venue ----- */
  // Venue cards put text straight on a two-color gradient. For WCAG AA we pick white or dark text
  // and the lightest tint (dark for white text, white for dark text) that makes every stop pass 4.5:1.
  const rgbOf = h => { const n = parseInt(h.replace('#', ''), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const lumOf = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const ratioOf = (a, b) => { const x = lumOf(a), y = lumOf(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const tintOn = (tint, a, c) => c.map((v, i) => tint[i] * a + v * (1 - a));
  const inkCache = {};
  function venueInk(colors) {
    const key = colors.join();
    if (inkCache[key]) return inkCache[key];
    const stops = colors.map(rgbOf), W = [255, 255, 255], D = [20, 10, 30], SUB = rgbOf('#3a2a4a');
    for (const a of [0, .1, .2, .3, .4, .5, .6]) {
      const white = Math.min(...stops.map(s => ratioOf(W, tintOn(D, a, s))));
      const dark = Math.min(...stops.map(s => ratioOf(SUB, tintOn(W, a, s))));
      if (white >= 4.6 || dark >= 4.6) {
        const ink = dark >= white;
        return (inkCache[key] = { ink, cls: ink ? ' ink' : '', tint: ink ? `rgba(255,255,255,${a})` : `rgba(20,10,30,${a})` });
      }
    }
    return (inkCache[key] = { ink: false, cls: '', tint: 'rgba(20,10,30,.6)' });
  }
  const venueStyle = v => `--a:${v.colors[0]};--b:${v.colors[1]};--tint:${venueInk(v.colors).tint}`;
  // banner art in banners/<id>.webp (1200 x 600). Venues without one keep their gradient and emoji.
  const BANNERS = new Set(['coffee', 'movies', 'park', 'arcade', 'dinner', 'bookstore', 'minigolf', 'amusement', 'aquarium', 'cooking',
    'stargazing', 'rollerrink', 'pottery', 'escaperoom', 'masquerade', 'balloon', 'lanterns', 'museum', 'cabin',
    'nightmarket', 'hang-game', 'hang-picnic', 'hang-karaoke']);
  const hasArt = id => BANNERS.has(id);
  const artStyle = id => hasArt(id) ? `;--art:url(banners/${id}.webp)` : '';
  const artCls = id => hasArt(id) ? ' art' : '';
  function specialList(c) {
    const list = Object.entries(VENUES).filter(([, v]) => v.special);
    if (!list.length) return '';
    const m = state.matches[c.id], ready = (m.dates || 0) >= 1;
    return `<h3 class="shop-title">✨ Special dates</h3>
      <p class="hint" style="margin:4px 16px 0">${ready ? 'Bigger, one-of-a-kind nights. Booked with sparkles, and each one leaves a keepsake.' : `Go on one regular date with ${esc(c.name)} first to unlock these.`}</p>
      <div class="venues">${list.map(([k, v]) => `
        <button class="venue special${venueInk(v.colors).cls}${artCls(k)}" data-act="startSpecial" data-arg="${k}" ${ready && state.sparkles >= v.cost ? '' : 'disabled'} style="${venueStyle(v)}${artStyle(k)}">
          <span class="v-emoji">${v.emoji}</span><b>${v.name}</b><small>${v.blurb}</small>
          <span class="fav new">✨ ${v.cost}</span>
        </button>`).join('')}
      </div>`;
  }
  function renderVenues() {
    const c = CHAR[view.id];
    return `
      <header class="chat-head"><button class="back" data-act="openChat" data-arg="${c.id}" aria-label="Back">‹</button>
        <div class="who"><b>Where to?</b><small>Your date with ${c.name}</small></div></header>
      <div class="venues">${Object.entries(VENUES).filter(venueOpen).map(([k, v]) => `
        <button class="venue${venueInk(v.colors).cls}${artCls(k)}" data-act="startDate" data-arg="${k}" style="${venueStyle(v)}${artStyle(k)}">
          <span class="v-emoji">${v.emoji}</span><b>${v.name}</b><small>${v.blurb}</small>
          ${k === c.venue ? `<span class="fav">${c.name} loves this place</span>` : v.pack ? '<span class="fav new">Date Pack</span>' : ''}
        </button>`).join('')}
      </div>
      ${specialList(c)}
      ${DATES && !state.datePack ? `<div class="pad"><div class="pack dp">
        <span class="p-emoji" aria-hidden="true">${Object.values(DATES.venues).slice(0, 3).map(v => v.emoji).join('')}</span>
        <div><b>Date Pack</b><small>${Object.keys(DATES.venues).length} more dates: ${Object.values(DATES.venues).map(v => esc(v.name)).join(', ')}.</small></div>
        ${packButton('datePack')}</div></div>` : ''}`;
  }

  /* ----- the date ----- */
  function renderDate() {
    const c = CHAR[view.id], v = VENUES[view.venue], beat = v.beats[view.beat];
    const dots = v.beats.map((_, i) => `<i class="${i < view.beat ? 'done' : i === view.beat ? 'cur' : ''}"></i>`).join('');
    let lower;
    if (view.phase === 'choose') {
      lower = `<div class="choices">${beat.choices.map((ch, i) =>
        `<button class="choice t-${ch.tone}" data-act="dateChoice" data-arg="${i}">${say(c, ch.text)}</button>`).join('')}</div>`;
    } else {
      const feel = { love: `💞 ${c.name} loved that`, ok: `🙂 That went well`, meh: `😅 Hmm, not quite ${c.name}'s style` }[view.lvl];
      lower = `
        <div class="you-said">You: “${say(c, view.choice.text)}”</div>
        <p class="narr">${say(c, view.choice.result)}</p>
        <div class="say">${avatar(c, 36)}<div class="bubble">${say(c, view.reaction)}</div></div>
        <div class="feel f-${view.lvl}">${feel}</div>
        <button class="btn primary big" data-act="dateNext">${view.beat < v.beats.length - 1 ? 'Continue' : 'End of the night…'}</button>`;
    }
    return `
      <div class="date${venueInk(v.colors).ink ? ' light' : ''}" style="${venueStyle(v)}${artStyle(view.venue)}">
        <div class="date-hero${artCls(view.venue)}"><span class="v-emoji">${v.emoji}</span><b>${v.name}</b><div class="beats">${dots}</div></div>
        <div class="date-card">
          ${view.phase === 'choose' ? `<p class="narr">${say(c, beat.text)}</p>
          <div class="say">${avatar(c, 36)}<div class="bubble">${say(c, beat.line)}</div></div>` : ''}
          ${lower}
        </div>
      </div>`;
  }

  function dateChoice(idx) {
    const c = CHAR[view.id], beat = VENUES[view.venue].beats[view.beat];
    const choice = beat.choices[idx];
    const lvl = toneLevel(c, choice.tone);
    view.score += POINTS[lvl];
    view.phase = 'result';
    view.choice = choice;
    view.lvl = lvl;
    view.reaction = reactLine(c, lvl);
    render();
  }

  function dateNext() {
    const v = VENUES[view.venue];
    if (view.beat < v.beats.length - 1) { view.beat += 1; view.phase = 'choose'; render(); return; }
    // the night ends
    const c = CHAR[view.id], m = state.matches[view.id];
    const score = view.score + (view.venue === c.venue ? 2 : 0) + (m.status === 'dating' ? 1 : 0);
    const key = score >= 6 ? 'great' : score >= 3 ? 'good' : 'friends';
    const end = ENDINGS[key];
    const before = unlockedCount(m);
    m.log.push({ from: 'sys', text: `${v.emoji} You went on a date at ${v.name}` });
    m.affection += score;
    m.dates += 1;
    m.status = end.status;
    m.declined = false; // they may check in about spice again after a date
    if (key === 'great') warm(m, HEAT_STEPS.greatDate);
    if (v.special && v.keepsake) { remember(c.id, v.emoji, v.keepsake.title, v.keepsake.text); m.affection += 2; }
    else remember(c.id, v.emoji, `Date at the ${v.name.toLowerCase()}`, end.title);
    const reward = SPARKLE_REWARDS[{ great: 'dateGreat', good: 'dateGood', friends: 'dateFriends' }[key]];
    state.sparkles += reward;
    save();
    go({ screen: 'ending', id: c.id, key, venue: view.venue, reward });
    notifyUnlocks(c.id, before);
    checkStory(c.id);
    save();
    maybeStarterNudge();
    setTimeout(() => {
      m.log.push({ from: 'them', text: end.text });
      save();
      settle(c.id, m);
      refreshChat(c.id);
      bump(c.id, `${c.name} sent a message`, fill(end.text, ctxFor(c)));
    }, 3500);
  }

  function renderEnding() {
    const c = CHAR[view.id], end = ENDINGS[view.key], v = VENUES[view.venue], m = state.matches[c.id];
    // the ending matches how far things have gone with this person (kissing is always fine at 1+)
    const lvl = Math.min(heat(m), Math.max(Math.min(heat(m), 1), curHeat(m)));
    const packScene = PACK && state.heatPack && lvl >= 5 && PACK.endings[view.key];
    const scene = packScene || (end.scenes
      ? (lvl >= 4 && skips().includes('kink') ? end.kinkFree : end.scenes[Math.min(lvl, end.scenes.length - 1)])
      : end.scene);
    return `
      <div class="ending" style="--a:${v.colors[0]};--b:${v.colors[1]}">
        <div class="end-emoji">${end.emoji}</div>
        <h2>${end.title}</h2>
        <div class="card">
          <p class="narr">${say(c, scene)}</p>
          <p class="gossip">${say(c, end.gossip)}</p>
          <div class="status-line">${avatar(c, 32)} <span>You &amp; ${c.name}: <b>${end.badge}</b></span></div>
          <div class="status-line"><span class="reward">+✨ ${view.reward} sparkles earned</span></div>
        </div>
        <button class="btn primary big" data-act="openChat" data-arg="${c.id}">Back to chat</button>
        <button class="btn ghost" data-act="home">All matches</button>
      </div>`;
  }

  /* ----- my profile ----- */
  function renderMe() {
    const p = state.profile;
    const g = GENDERS.find(x => x.id === p.gender);
    const genderLabel = p.genderLabel || (g ? g.label : '');
    const vibe = VIBES.find(x => x.id === p.vibe);
    return `
      <header class="chat-head"><button class="back" data-act="home" aria-label="Back">‹</button><div class="who"><b>My profile</b></div></header>
      <div class="me">
        <div class="me-av-wrap">${playerAvatar(110)}</div>
        <button class="btn soft" data-act="editLook">✏️ Edit avatar</button>
        <h2>${esc(p.name)}</h2>
        <p class="sub">${esc(genderLabel)} · ${esc(p.pronouns)}</p>
        <div class="card">
          <h4>Profile details</h4>
          ${meterHtml(p.details || {}, p.interests)}
          <button class="btn soft slim" data-act="editDetails">✏️ ${filledCount(p.details) ? 'Edit details' : 'Add details for more matches'}</button>
          <h4>Interested in</h4><p>${p.interests.map(i => INTERESTS.find(x => x.id === i).label).join(', ')}</p>
          <h4>Age range</h4>
          ${ageSlider(p)}
          <h4>Looking for</h4><p>${vibe.emoji} ${vibe.label}</p>
          <h4>Spice level</h4>
          ${spicePicker()}
          ${state.heatPack && PACK ? `<p class="hint">🔥 Heat Pack unlocked. <button class="link" data-act="packOff">Turn it off</button></p>` : ''}
          <h4>Things I'm into</h4>
          <p class="hint" style="margin:0 0 8px">Tap to change (pick at least 2). New matches who share these rank higher, and they come up in chats.</p>
          <div class="chips">${HOBBIES.map(h => {
            const on = p.hobbies.includes(h.id);
            return `<button class="chip ${on ? 'on' : ''}" data-act="toggleHobby" data-arg="${h.id}" aria-pressed="${on}">${h.emoji} ${esc(h.label)}</button>`;
          }).join('')}</div>
          <h4>Things I'm not into</h4>
          <p class="hint" style="margin:0 0 8px">Your matches won't bring these up, and story chapters about them are skipped.</p>
          <div class="chips">${SKIP_TOPICS.map(t => {
            const on = (p.skipTopics || []).includes(t.id);
            return `<button class="chip ${on ? 'on skip' : ''}" data-act="toggleSkip" data-arg="${t.id}" aria-pressed="${on}">${on ? '🚫' : t.emoji} ${t.label}</button>`;
          }).join('')}</div>
        </div>
        <button class="packs-link" data-act="packs">🛍️ <span><b>Dating packs</b>${packsOwned()} of ${packList().length} unlocked · See all packs</span> ›</button>
        <button class="btn soft how-to" data-act="howToPlay">📘 How to play</button>
        <div class="card">
          <h4>Appearance</h4>
          <div class="seg">${[['auto', '🌗 Auto'], ['light', '☀️ Light'], ['dark', '🌙 Dark']].map(([k, l]) =>
            `<button class="${(state.theme || 'auto') === k ? 'on' : ''}" data-act="setTheme" data-arg="${k}" aria-pressed="${(state.theme || 'auto') === k}">${l}</button>`).join('')}</div>
          <h4>Text size</h4>
          <div class="seg">${[['s', 'Small'], ['m', 'Medium'], ['l', 'Large'], ['xl', 'Extra large']].map(([k, l]) =>
            `<button class="${state.textSize === k ? 'on' : ''}" data-act="setSize" data-arg="${k}" aria-pressed="${state.textSize === k}" style="font-size:${{ s: 12, m: 14, l: 16, xl: 18 }[k]}px">${l}</button>`).join('')}</div>
          <h4>Motion</h4>
          <button class="toggle ${state.reduceMotion ? 'on' : ''}" data-act="toggleMotion" role="switch" aria-checked="${!!state.reduceMotion}">
            <span class="knob"></span> Reduce animations</button>
          ${NATIVE.isNative ? `<h4>Notifications</h4>
          <button class="toggle ${state.notify ? 'on' : ''}" data-act="toggleNotify" role="switch" aria-checked="${!!state.notify}">
            <span class="knob"></span> Tell me when matches are back</button>` : ''}
        </div>
        <div class="card">
          <h4>Your profiles (${state.slots.filter(s => s.profile).length}/${MAX_PROFILES})</h4>
          <p class="hint" style="margin:0 0 10px">Each profile is its own persona with its own matches. Sparkles and settings are shared.</p>
          <div class="profiles">${state.slots.map((s, i) => s.profile ? `
            <button class="prof ${i === state.active ? 'on' : ''}" data-act="switchProfile" data-arg="${i}">
              ${playerAvatar(52, s.profile)}<b>${esc(s.profile.name)}</b><small>${i === state.active ? 'Active' : Object.keys(s.matches).length + ' matches'}</small></button>` : '').join('')}
            ${state.slots.length < MAX_PROFILES ? `<button class="prof add" data-act="newProfile"><span class="plus">＋</span><b>New profile</b><small>${MAX_PROFILES - state.slots.length} left</small></button>` : ''}
          </div>
        </div>
        <button class="btn danger" data-act="reset">Delete this profile</button>
        <p class="legal"><a href="https://amandaluree.github.io/swoonfolk/privacy.html" target="_blank" rel="noopener">Privacy policy</a> · Everyone here is fictional. Your save stays on this device.<br>© 2026 Corvid Hill Press</p>
      </div>`;
  }

  /* ---------- events ---------- */
  const ACTIONS = {
    next() {
      if (view.step === 0 || stepValid()) {
        if (view.step === ONBOARD.length - 1) return finishOnboarding();
        view.step += 1; render();
      }
    },
    prev() { if (view.step > 0) { view.step -= 1; render(); } },
    pick(arg) {
      const [field, val] = arg.split(':');
      const d = view.draft;
      if (field === 'interests' && val === 'everyone') {
        const all = ['male', 'female', 'nonbinary'];
        d.interests = all.every(x => d.interests.includes(x)) ? [] : all;
      } else if (Array.isArray(d[field])) {
        const i = d[field].indexOf(val);
        if (i >= 0) d[field].splice(i, 1);
        else if (field !== 'hobbies' || d[field].length < 5) d[field].push(val);
      } else d[field] = val;
      render();
    },
    home() { go({ screen: 'home' }); },
    me() { go({ screen: 'me' }); },
    openChat(id) { openChat(id); },
    charProfile(id) { go({ screen: 'char', id }); },
    chatChoice(i) { chooseChat(Number(i)); },
    planDate() { go({ screen: 'venues', id: view.id }); },
    startDate(venue) {
      if (resting(state.matches[view.id])) return openChat(view.id);
      spend(view.id, 'date');
      go({ screen: 'date', id: view.id, venue, beat: 0, phase: 'choose', score: 0 });
    },
    skipRest() {
      const m = state.matches[view.id];
      if (!m || state.sparkles < TIME_GATE.skipCost) return;
      state.sparkles -= TIME_GATE.skipCost;
      m.restUntil = 0; save(); render();
    },
    dateChoice(i) { dateChoice(Number(i)); },
    dateNext() { dateNext(); },
    keepChatting() { keepChatting(); },
    gifts() { if (!busy) go({ screen: 'gifts', id: view.id }); },
    sendGift(gid) { sendGift(gid); },
    setRel(rid) { setRel(rid); },
    earn() {
      const back = ['earn', 'memory', 'scramble'].includes(view.screen) ? (view.back || { screen: 'home' }) : { ...view, typing: false };
      go({ screen: 'earn', back });
    },
    earnBack() {
      const back = view.back || { screen: 'home' };
      go(['chat', 'gifts', 'char', 'home', 'me'].includes(back.screen) ? back : { screen: 'home' });
    },
    playMemory() { go(newMemory(view.back)); },
    flip(i) { flip(Number(i)); },
    playScramble() { go(newScramble(view.back)); },
    tapLetter(i) { tapLetter(Number(i)); },
    undoLetter() { if (!view.status) { view.picked.pop(); render(); } },
    nextWord() { go(newScramble(view.back, view.word)); },
    look(arg) {
      const [k, v] = arg.split(':');
      const look = view.screen === 'onboard' ? view.draft.look : view.look;
      look[k] = v; render();
    },
    randomLook() {
      if (view.screen === 'onboard') view.draft.look = randomLook(); else view.look = randomLook();
      render();
    },
    editLook() { go({ screen: 'avatar', look: { ...(state.profile.look || randomLook()) } }); },
    saveLook() { state.profile.look = view.look; save(); go({ screen: 'me' }); },
    setTheme(t) { state.theme = t; applyTheme(); save(); render(); },
    setSize(s) { state.textSize = s; applyTheme(); save(); render(); },
    toggleMotion() { state.reduceMotion = !state.reduceMotion; applyTheme(); save(); render(); },
    toggleSkip(t) {
      const p = state.profile, s = p.skipTopics = p.skipTopics || [];
      const i = s.indexOf(t);
      if (i >= 0) s.splice(i, 1); else s.push(t);
      save(); render();
    },
    setSpice(n) { setSpice(Number(n)); },
    setAge(a) { const n = view.ageAsk; state.age = Number(a); state.ageOk = state.age >= 18; save(); setSpice(n); },
    packYes() { if (!state.ageOk || !PACK) return; state.heatPack = true; view.packAsk = false; setSpice(5); },
    packNo() { view.packAsk = false; render(); },
    packOff() { state.heatPack = false; if (state.spice > 4) state.spice = 4; save(); render(); },
    claimStreak() { claimStreak(); },
    unlockMonsters() { buyPack('monsterPack'); },
    sendTyped() { sendTyped(); },
    useHint() { useHint(); },
    playBonus() { playBonus(); },
    startSpecial(k) {
      const v = VENUES[k], m = state.matches[view.id];
      if (!v || !v.special || !m || resting(m) || (m.dates || 0) < 1 || state.sparkles < v.cost) return;
      state.sparkles -= v.cost;
      spend(view.id, 'date');
      go({ screen: 'date', id: view.id, venue: k, beat: 0, phase: 'choose', score: 0 });
    },
    undoReply() { undoReply(); },
    askSomething() {
      const m = state.matches[view.id];
      if (busy || !m || m.ended || resting(m)) return;
      offerAsk(m, false); save(); render();
    },
    castAge(a) { // age asked from a cast pack card (the Dark Romance Pack needs 16+)
      state.age = Number(a); state.ageOk = state.age >= 18;
      const n = addCreatures(); save(); render();
      if (n) startDrip();
    },
    buyPack(k) { if (PACK_NAMES[k]) buyPack(k); },
    buySparkles(id) { buySparkles(id); },
    restorePacks() { restorePacks(); },
    async toggleNotify() {
      if (state.notify) state.notify = false;
      else {
        state.notify = await NATIVE.askNotifications();
        if (!state.notify) toast(null, 'Notifications are off', 'You can turn them on for Swoonfolk in your phone\'s Settings.', () => {});
      }
      state.notifyAsked = true; save(); render();
    },
    setCreature(arg) { setCreature(arg); },
    toggleHobby(h) {
      const hs = state.profile.hobbies, i = hs.indexOf(h);
      if (i >= 0) { if (hs.length <= 2) return toast(null, 'Keep at least 2', 'Pick another one first, then turn this one off.', () => {}); hs.splice(i, 1); }
      else if (HOBBY[h]) hs.push(h);
      save(); render();
    },
    packs() { packConfirm = null; go({ screen: 'packs', from: view.screen === 'me' ? 'me' : 'home' }); },
    sparklePack(k) { sparklePack(k); },
    keepMatch(id) { keepMatch(id); },
    toggleFav(id) { toggleFav(id); },
    meetMore() { meetMore(); },
    packOpen(k) { view.open = view.open === k ? null : k; render(); },
    welcome() { go({ screen: 'welcome', wg: {} }); },
    tutNext() { tutStep++; render(); },
    tutDone() { tutStep = 0; state.tutorialDone = true; save(); render(); },
    howToPlay() { tutStep = 0; state.tutorialDone = false; go({ screen: 'home' }); },
    welcomeG(arg) { const [k, g] = arg.split(':'); view.wg = { ...(view.wg || {}), [k]: g }; render(); },
    welcomeClaim(arg) { welcomeClaim(arg); },
    unlockDates() { if (DATES) buyPack('datePack'); },
    playStory() { playStory(); },
    resumeStory() { const m = state.matches[view.id]; if (!busy && m.storyRun) storyAdvance(view.id, m); },
    memories(id) { go({ screen: 'memories', id }); },
    breakupScreen() { go({ screen: 'breakup', id: view.id }); },
    passScreen(id) { go({ screen: 'pass', id: id || view.id }); },
    passYes() { doPass(); },
    breakup(kind) { doBreakup(kind); },
    hangout() { go({ screen: 'hangout', id: view.id, phase: 'pick', other: null, scene: null }); },
    hangWho(id) { view.other = id; render(); },
    hangScene(s) { view.scene = s; render(); },
    hangStart() {
      const v = view;
      if (!v.other || !v.scene || !canHang(v.id, v.other) || resting(state.matches[v.id]) || resting(state.matches[v.other])) return;
      spend(v.id, 'hangout'); spend(v.other, 'hangout');
      Object.assign(v, { phase: 'choose', beat: 0, sa: 0, sb: 0 });
      render();
    },
    hangChoice(i) { hangChoice(Number(i)); },
    hangNext() { hangNext(); },
    gamePick() {
      const fromChat = view.screen === 'chat';
      go({ screen: 'gamePick', id: fromChat ? view.id : null, back: fromChat ? { screen: 'chat', id: view.id } : { screen: 'earn', back: view.back } });
    },
    gameWho(id) { view.id = id; render(); },
    gameBack() { go(view.back || { screen: 'home' }); },
    startGame(g) { startGame(g); },
    playPack(g) { if (packGames('solo').some(x => x.id === g)) startPackGame(g, true); },
    c4(col) { c4Play(Number(col)); },
    ck(arg) { ckClick(arg); },
    resign() { if (!view.over && confirm('Forfeit this game?')) finishGame('lose'); },
    pieceColor(id) { state.pieceColor = pieceColor(id).id; save(); render(); },
    editDetails() { go({ screen: 'details', details: { ...(state.profile.details || {}) } }); },
    saveDetails() { saveDetails(); },
    pickDetail(arg) {
      const i = arg.indexOf(':');
      const key = arg.slice(0, i), val = arg.slice(i + 1);
      const d = detailsTarget();
      d[key] = d[key] === val ? '' : val;
      render();
    },
    switchProfile(i) {
      i = Number(i);
      if (i === state.active || !state.slots[i] || !state.slots[i].profile) return;
      stopDrip(); busy = false;
      state.active = i; addCreatures(); save();
      go({ screen: 'home' });
      startDrip();
    },
    newProfile() {
      if (state.slots.length >= MAX_PROFILES) return;
      stopDrip(); busy = false;
      state.slots.push(freshSlot());
      state.active = state.slots.length - 1; save();
      go({ screen: 'onboard', step: 0, draft: freshDraft() });
    },
    cancelNewProfile() {
      if (state.profile) return;
      state.slots.splice(state.active, 1);
      state.active = Math.max(0, state.slots.findIndex(s => s.profile));
      save();
      go({ screen: 'me' });
      startDrip();
    },
    reset() {
      const name = state.profile ? state.profile.name : 'this profile';
      if (!confirm(`Delete ${name}? This removes this profile and all of its matches. It can't be undone.`)) return;
      stopDrip(); busy = false;
      state.slots.splice(state.active, 1);
      if (!state.slots.length) state.slots.push(freshSlot());
      state.active = Math.max(0, state.slots.findIndex(s => s.profile));
      save();
      if (state.profile) { go({ screen: 'home' }); startDrip(); }
      else go({ screen: 'onboard', step: 0, draft: freshDraft() });
    },
  };

  $screen.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    NATIVE.haptic();
    ACTIONS[el.dataset.act](el.dataset.arg, el);
  });
  $screen.addEventListener('change', e => { if (e.target.dataset.age) onAgeInput(e.target, true); });
  $screen.addEventListener('input', e => {
    if (e.target.dataset.age) return onAgeInput(e.target, false);
    const f = e.target.dataset.field;
    if (!f) return;
    if (f.startsWith('d_')) { // profile details: update the meter live without re-rendering
      const d = detailsTarget();
      if (!d) return;
      d[f.slice(2)] = e.target.value;
      const meter = document.getElementById('meter');
      if (meter) meter.innerHTML = meterHtml(d, view.screen === 'onboard' ? view.draft.interests : state.profile.interests);
      return;
    }
    if (!view.draft) return;
    view.draft[f] = e.target.value;
    const btn = $screen.querySelector('[data-act="next"]');
    if (btn) btn.disabled = !stepValid();
  });
  $screen.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'favInput') { e.preventDefault(); return sendTyped(); }
    if (e.key === 'Enter' && view.screen === 'onboard' && e.target.tagName === 'INPUT' && e.target.dataset.field && stepValid()) ACTIONS.next();
  });

  /* ---------- clock ---------- */
  const $clock = document.getElementById('clock');
  const tickClock = () => { $clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
  tickClock(); setInterval(tickClock, 20000);

  /* ---------- theme: auto follows the device setting ---------- */
  function applyTheme() {
    const t = state.theme || 'auto';
    const html = document.documentElement;
    if (t === 'auto') delete html.dataset.theme;
    else html.dataset.theme = t;
    html.dataset.size = state.textSize || 'm';
    html.classList.toggle('reduce-motion', !!state.reduceMotion);
  }
  applyTheme();

  /* ---------- phone app (Capacitor): purchases, notifications, back button ---------- */
  if (NATIVE.isNative) {
    // packs you own come from the App Store / Google Play (never revoked here on a flaky connection)
    NATIVE.initStore().then(async ok => {
      if (!ok) return;
      packPrices = await NATIVE.prices();
      sparklePrices = await NATIVE.productPrices(SPARKLE_PACKS.map(p => p.product));
      grantPacks(await NATIVE.owned(), false);
      if (view.screen === 'me' || view.screen === 'venues') render();
    });
    // reminders only while the app is closed; in the app, the usual toasts do the job
    const NOTE_BACK = 1000, NOTE_MISS = 2000;
    let noteIds = [];
    NATIVE.onPause(() => {
      if (!state.profile || !state.notify) return;
      noteIds = [];
      state.order.forEach((id, i) => {
        const m = state.matches[id];
        if (isActive(m) && m.restUntil > now()) {
          NATIVE.notifyAt(NOTE_BACK + i, `${CHAR[id].name} is back 💬`, 'Free to chat again.', m.restUntil);
          noteIds.push(NOTE_BACK + i);
        }
      });
      const talker = state.order.find(id => isActive(state.matches[id]) && state.matches[id].step >= 3);
      if (talker) { // matches the "welcome back" texts catchUp() adds after a long break
        NATIVE.notifyAt(NOTE_MISS, `${CHAR[talker].name} texted you`, 'Your matches are wondering where you went 💌', now() + 6 * 3600000);
        noteIds.push(NOTE_MISS);
      }
    });
    NATIVE.onResume(() => {
      NATIVE.cancelNotify(noteIds); noteIds = [];
      catchUp(); save();
      if (['home', 'chat'].includes(view.screen) && !busy) render();
    });
    NATIVE.onBack(() => {
      if (busy) return;
      if (view.screen === 'home' || view.screen === 'onboard') NATIVE.minimize();
      else go({ screen: 'home' });
    });
  }

  // TESTING ONLY: tops every device up to 5000 sparkles once, so testers can open everything.
  // Set to 0 before launch (APP_STORE.md, "Before launch"). New players normally start with SPARKLE_REWARDS.start.
  const TEST_SPARKLES = 0;
  if (TEST_SPARKLES && !state.testSparkles) { state.testSparkles = true; state.sparkles = Math.max(state.sparkles, TEST_SPARKLES); save(); }

  catchUp();
  render();
  if (state.profile) startDrip();
})();
