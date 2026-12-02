/* Meet Cute — a little romance simulator. No build step, no dependencies. */
(() => {
  'use strict';

  const SAVE_KEY = 'meetcute.v2';
  const $screen = document.getElementById('screen');
  const $toast = document.getElementById('toast');
  const CHAR = Object.fromEntries(CHARACTERS.map(c => [c.id, {
    ...c,
    pr: PRONOUN_SETS[c.prUse || c.pronouns],
    img: AVATAR_API + '?' + new URLSearchParams({ seed: c.id, ...AVATAR_BASE, ...(LOOKS[c.id] || {}) }),
  }]));
  const HOBBY = Object.fromEntries(HOBBIES.map(h => [h.id, h]));
  const POINTS = { love: 2, ok: 1, meh: 0 };
  const ONBOARD = ['welcome', 'name', 'gender', 'pronouns', 'avatar', 'interests', 'hobbies', 'vibe', 'details', 'spice'];
  const GIFT = Object.fromEntries(GIFTS.map(g => [g.id, g]));
  const TALK_BY_ID = {};
  TALK.forEach((tier, i) => tier.forEach(q => { q.tier = i; TALK_BY_ID[q.id] = q; }));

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
  function freshState() { return { slots: [freshSlot()], active: 0, sparkles: SPARKLE_REWARDS.start, spice: 1, ageOk: false, theme: 'auto' }; }
  function hydrate(s) {
    if (!s.slots) { // migrate the old single-profile save
      const old = s;
      s = freshState();
      s.slots[0] = { profile: old.profile || null, matches: old.matches || {}, order: old.order || [], queue: old.queue || [] };
      ['sparkles', 'spice', 'ageOk', 'theme'].forEach(k => { if (old[k] != null) s[k] = old[k]; });
    }
    if (!s.slots[s.active]) s.active = 0;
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
      const s = localStorage.getItem(SAVE_KEY) || localStorage.getItem('meetcute.v1');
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
  function hobbyFor(c) { return HOBBY[sharedHobbies(c)[0] || state.profile.hobbies[0]].phrase; }
  function ctxFor(c) {
    const p = state.profile;
    return {
      name: c.name, pname: p.name, hobby: hobbyFor(c),
      they: p.pr.they, them: p.pr.them, their: p.pr.their, theyre: p.pr.theyre,
      cthey: c.pr.they, cthem: c.pr.them, ctheir: c.pr.their, ctheyre: c.pr.theyre,
    };
  }
  const say = (c, str) => esc(fill(str, ctxFor(c)));

  function toneLevel(c, tone) {
    const a = ARCHETYPES[c.archetype];
    return tone === a.loves ? 'love' : tone === a.dislikes ? 'meh' : 'ok';
  }
  function avatar(c, size = 48) {
    // emoji shows underneath as a fallback if the avatar image can't load (e.g. offline)
    return `<div class="av" style="--a:${c.colors[0]};--b:${c.colors[1]};--s:${size}px"><span>${c.emoji}</span>` +
      `<img src="${esc(c.img)}" alt="" loading="lazy" onerror="this.remove()"></div>`;
  }
  function hearts(aff) {
    const n = Math.max(0, Math.min(5, Math.round(aff / 5)));
    return '<span class="hearts" title="Affection">' + '♥'.repeat(n) + '<span class="dim">' + '♥'.repeat(5 - n) + '</span></span>';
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
    return AVATAR_API + '?' + new URLSearchParams(p);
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
  function spice() { return state.ageOk ? state.spice : Math.min(state.spice, 1); }
  function relAvailable(r) { return !r.adult || spice() >= 2; }
  function relUnlocked(m, r) { return m.affection >= r.min && m.dates >= r.dates; }
  function heat(m) { return Math.min(relOf(m).heat, spice()); }
  const peppers = n => n > 0 ? '🌶️'.repeat(n) : '🌱';
  function spicePicker() {
    const s = spice();
    const ask = view.ageAsk != null ? `
      <div class="age-card">
        <b>🔞 More than 1 pepper is for adults</b>
        <p>Spice level ${view.ageAsk} includes suggestive, adult flirting. Please confirm you're 18 or older.</p>
        <div class="btn-row"><button class="btn soft" data-act="ageNo">I'm under 18</button><button class="btn primary" data-act="ageYes">I'm 18 or older</button></div>
      </div>` : '';
    return `
      <div class="peppers">${[0, 1, 2, 3, 4, 5].map(i => `
        <button class="pep ${i === s ? 'cur' : ''} ${i > 0 && i <= s ? 'on' : ''}" data-act="setSpice" data-arg="${i}" aria-label="Spice level ${i}">
          ${i === 0 ? '🌱' : '🌶️'}${SPICE_LEVELS[i].adult && !state.ageOk ? '<i>18+</i>' : ''}</button>`).join('')}</div>
      <p class="pep-label"><b>${s} ${s === 1 ? 'pepper' : 'peppers'} · ${SPICE_LEVELS[s].label}</b><br>${SPICE_LEVELS[s].desc}</p>
      ${ask}`;
  }
  function setSpice(n) {
    if (n >= 2 && !state.ageOk) { view.ageAsk = n; render(); return; }
    state.spice = n;
    view.ageAsk = null;
    // adult-only relationships fall back to Dating if spice drops below 2
    if (spice() < 2) Object.values(state.matches).forEach(m => { if (REL[m.rel] && REL[m.rel].adult) m.rel = 'dating'; });
    save(); render();
  }
  function unlockedCount(m) { return RELATIONSHIPS.filter(r => relAvailable(r) && relUnlocked(m, r)).length; }
  function addAffection(id, n) {
    const m = state.matches[id], c = CHAR[id];
    const before = unlockedCount(m);
    m.affection += n;
    notifyUnlocks(id, before);
  }
  function notifyUnlocks(id, before) {
    const m = state.matches[id], c = CHAR[id];
    if (unlockedCount(m) <= before) return;
    const newest = RELATIONSHIPS.filter(r => relAvailable(r) && relUnlocked(m, r)).pop();
    const text = `🔓 You can now be "${newest.label}" with ${c.name}`;
    m.log.push({ from: 'sys', text });
    toast(c, text, 'Visit their profile to change what you two are.', () => go({ screen: 'char', id }));
  }
  function earn(n) { state.sparkles += n; save(); }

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
        <button class="btn primary" data-act="skipRest" ${state.sparkles >= TIME_GATE.skipCost ? '' : 'disabled'}>⏩ Skip · ✨${TIME_GATE.skipCost}</button></div>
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

  /* ---------- rendering ---------- */
  function go(next) { view = next; render(); }
  let lastKey = '';
  function render() {
    const r = RENDER[view.screen];
    const key = view.screen + ':' + (view.step || '') + ':' + (view.id || '');
    const keepScroll = key === lastKey ? $screen.scrollTop : 0;
    lastKey = key;
    $screen.className = 'screen screen-' + view.screen;
    $screen.innerHTML = r();
    $screen.scrollTop = keepScroll;
    const msgs = document.getElementById('msgs');
    if (msgs) msgs.scrollTop = msgs.scrollHeight;
    const focus = $screen.querySelector('[autofocus]');
    if (focus) focus.focus();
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
          <div class="logo">💘</div>
          <h1>Meet Cute</h1>
          <p class="tag">Swipe less. Swoon more.</p>
          <p class="sub">A choose-your-own-adventure dating sim. Make a profile, match, flirt, and pick where your dates happen.</p>
          <button class="btn primary big" data-act="next">Create my profile</button>
          ${state.slots.some(s => s.profile) ? `<button class="btn ghost" data-act="cancelNewProfile">Cancel, back to my profiles</button>` : ''}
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
      interests: d.interests, hobbies: d.hobbies, vibe: d.vibe, details: { ...d.details } };
    state.queue = findMatches(state.profile).slice(0, matchLimit(state.profile));
    save();
    go({ screen: 'searching' });
    setTimeout(() => { go({ screen: 'home' }); startDrip(); }, 2400);
  }

  /* Ranked list of everyone who fits your interests. People you've already
     matched with on your other profiles go to the back, so each profile
     mostly meets different people. */
  function findMatches(p, exclude = []) {
    const elsewhere = new Set();
    state.slots.forEach((s, i) => { if (i !== state.active) Object.keys(s.matches).concat(s.queue).forEach(id => elsewhere.add(id)); });
    const spot = (p.details || {}).dateSpot;
    return CHARACTERS
      .filter(c => p.interests.includes(c.gender) && !exclude.includes(c.id))
      .map(c => ({ id: c.id, s: c.hobbies.filter(h => p.hobbies.includes(h)).length * 2 + (c.archetype === p.vibe ? 1.5 : 0)
        + (spot && c.venue === spot ? 1 : 0) - (elsewhere.has(c.id) ? 20 : 0) + Math.random() }))
      .sort((a, b) => b.s - a.s)
      .map(x => x.id);
  }

  /* ----- profile details: more info = more potential matches ----- */
  function detailFilled(details, f) {
    const v = (details || {})[f.key];
    return !!v && String(v).trim().length >= (f.min || 1);
  }
  function filledCount(details) { return PROFILE_DETAILS.filter(f => detailFilled(details, f)).length; }
  function poolSize(p) { return CHARACTERS.filter(c => p.interests.includes(c.gender)).length; }
  function matchLimit(p) { return Math.min(poolSize(p), BASE_MATCHES + filledCount(p.details)); }
  function meterHtml(details, interests) {
    const n = filledCount(details), pct = Math.round(n / PROFILE_DETAILS.length * 100);
    const lim = Math.min(CHARACTERS.filter(c => interests.includes(c.gender)).length, BASE_MATCHES + n);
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
          const opts = f.venues ? Object.entries(VENUES).map(([k, ven]) => [k, `${ven.emoji} ${ven.name}`]) : f.options.map(o => [o, o]);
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
    const have = state.order.length + state.queue.length;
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
  function stopDrip() { clearTimeout(dripTimer); dripTimer = null; }
  function startDrip() {
    if (dripTimer || !state.queue.length) return;
    const tick = () => {
      if (!state.queue.length) { dripTimer = null; if (view.screen === 'home') render(); return; }
      addMatch(state.queue.shift());
      dripTimer = setTimeout(tick, 6000 + Math.random() * 4000);
    };
    dripTimer = setTimeout(tick, 1200);
  }

  function addMatch(id) {
    const c = CHAR[id];
    state.matches[id] = { id, status: 'new', affection: 0, step: 0, unread: 1, dates: 0, log: [{ from: 'them', text: c.opener }] };
    state.order.unshift(id);
    save();
    toast(c, `💘 New match: ${c.name}`, c.opener, () => openChat(id));
    if (view.screen === 'home') render();
  }

  let toastTimer = null;
  function toast(c, title, text, onClick) {
    $toast.innerHTML = `${avatar(c, 38)}<div><b>${esc(title)}</b><span>${esc(text)}</span></div>`;
    $toast.onclick = () => { $toast.classList.remove('show'); onClick(); };
    $toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $toast.classList.remove('show'), 4500);
  }
  function bump(id, title, text) {
    const m = state.matches[id];
    if (!m) return;
    const viewing = view.screen === 'chat' && view.id === id;
    if (!viewing) { m.unread = (m.unread || 0) + 1; toast(CHAR[id], title, text, () => openChat(id)); }
    if (view.screen === 'home') render();
  }

  /* ----- home ----- */
  function renderHome() {
    const p = state.profile;
    const ids = state.order;
    const fresh = ids.filter(id => state.matches[id].status === 'new');
    const waiting = state.queue.length;
    const statusLabel = { new: 'New match', chatting: 'Chatting', dated: 'Went on a date', dating: 'Sparks 💞', friends: 'Friendly vibes' };
    return `
      <header class="top">
        <div class="brand">💘 Meet Cute</div>
        ${wallet()}
        <button class="me-btn" data-act="me" aria-label="My profile">${playerAvatar(40)}</button>
      </header>
      <div class="home-body">
        ${fresh.length ? `<h3>New matches</h3><div class="new-row">${fresh.map(id => {
          const c = CHAR[id];
          return `<button class="new-match" data-act="openChat" data-arg="${id}">${avatar(c, 64)}<span>${c.name}</span></button>`;
        }).join('')}</div>` : ''}
        <h3>Messages</h3>
        ${ids.length ? `<div class="list">${ids.map(id => {
          const c = CHAR[id], m = state.matches[id];
          const last = m.log[m.log.length - 1];
          const preview = last.gift ? `You sent a gift ${GIFT[last.gift].emoji}`
            : last.from === 'me' ? 'You: ' + last.text : last.from === 'sys' ? last.text : fill(last.text, ctxFor(c));
          return `<button class="row" data-act="openChat" data-arg="${id}">
            ${avatar(c, 52)}
            <div class="row-main"><div class="row-top"><b>${c.name}</b>${resting(m) ? `<span class="pill p-rest">💤 ${restClock(m)}</span>` : ''}${m.rel && m.rel !== 'strangers'
              ? `<span class="pill p-rel h${Math.min(heat(m), 2)}">${relOf(m).emoji} ${relOf(m).label}</span>`
              : `<span class="pill p-${m.status}">${statusLabel[m.status]}</span>`}</div>
            <div class="preview ${m.unread ? 'bold' : ''}">${esc(preview)}</div></div>
            ${m.unread ? `<span class="badge">${m.unread}</span>` : ''}
          </button>`;
        }).join('')}</div>` : ''}
        ${filledCount(p.details) < PROFILE_DETAILS.length && matchLimit(p) < poolSize(p) ? `
          <button class="nudge" data-act="editDetails">✨ <span><b>Want more matches?</b> Every profile detail you add brings 1 more person your way.</span> ›</button>` : ''}
        ${waiting ? `<div class="waiting"><span class="dots"><i></i><i></i><i></i></span> ${waiting} more ${waiting === 1 ? 'person is' : 'people are'} checking out your profile…</div>` : ''}
        ${!ids.length && !waiting ? `<div class="empty">No matches yet. Try widening who you're interested in from your profile.</div>` : ''}
      </div>`;
  }

  /* ----- chat ----- */
  function openChat(id) { go({ screen: 'chat', id }); }

  function chatChoices(m, c) {
    if (m.step === 0) return CHAT.openerReplies;
    if (m.step === 1) return CHAT.hobbyReplies;
    if (m.step === 2) return ARCHETYPES[c.archetype].question.choices;
    if (m.pendingQ) return TALK_BY_ID[m.pendingQ].choices;
    return [];
  }

  function renderChat() {
    const c = CHAR[view.id], m = state.matches[view.id];
    if (m.unread) { m.unread = 0; save(); }
    const msgs = m.log.map(x => x.gift
      ? `<div class="msg me gift"><span class="g-emoji">${GIFT[x.gift].emoji}</span>You sent ${c.name} a ${esc(GIFT[x.gift].name.toLowerCase())}</div>`
      : x.from === 'sys'
      ? `<div class="sys">${esc(x.text)}</div>`
      : `<div class="msg ${x.from}">${say(c, x.text)}</div>`).join('');
    const typing = view.typing ? `<div class="msg them typing"><span class="dots"><i></i><i></i><i></i></span></div>` : '';
    const h = heat(m);
    let bottom = '';
    if (!busy && resting(m)) bottom = restBanner(c, m);
    else if (!busy) {
      const choices = chatChoices(m, c);
      if (choices.length) {
        bottom = `<div class="choices">${choices.map((ch, i) =>
          `<button class="choice t-${ch.tone}" data-act="chatChoice" data-arg="${i}">${say(c, ch.text)}</button>`).join('')}</div>`;
      } else {
        const again = m.dates > 0;
        bottom = `<div class="btn-row">
          <button class="btn soft" data-act="keepChatting">${h >= 2 ? '🌶️' : '💬'} Keep chatting</button>
          <button class="btn primary" data-act="planDate">📍 ${again ? 'Another date' : 'Ask on a date'}</button>
        </div>
        <button class="btn ghost game-link" data-act="gamePick">🎲 Challenge ${c.name} to a game</button>`;
      }
    }
    return `
      <header class="chat-head">
        <button class="back" data-act="home" aria-label="Back">‹</button>
        ${avatar(c, 40)}
        <div class="who"><b>${c.name} ${resting(m) ? '<small class="zz">💤 away</small>' : `<small class="energy" title="Energy left this visit">⚡${Math.max(0, energyOf(m))}</small>`}</b><span>${hearts(m.affection)} <button class="heat h${Math.min(h, 2)}" data-act="charProfile" data-arg="${c.id}">${relOf(m).emoji} ${relOf(m).label}${h > 0 ? ' · ' + peppers(h) : ''}</button></span></div>
        <button class="gift-btn" data-act="gifts" ${busy ? 'disabled' : ''} aria-label="Send a gift">🎁</button>
        <button class="info" data-act="charProfile" data-arg="${c.id}" aria-label="View profile">ⓘ</button>
      </header>
      <div class="msgs" id="msgs"><div class="sys">You matched with ${c.name} 💘</div>${msgs}${typing}</div>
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

  async function chooseChat(idx) {
    if (busy) return;
    const id = view.id, c = CHAR[id], m = state.matches[id];
    const choice = chatChoices(m, c)[idx];
    if (!choice || resting(m)) return;
    busy = true;
    spend(id, 'chat');
    const lvl = toneLevel(c, choice.tone);
    const q = m.step >= 3 && m.pendingQ ? TALK_BY_ID[m.pendingQ] : null;
    m.log.push({ from: 'me', text: fill(choice.text, ctxFor(c)) });
    if (q) m.pendingQ = null; else m.step += 1;
    if (m.status === 'new') m.status = 'chatting';
    addAffection(id, POINTS[lvl]);
    save();
    refreshChat(id);
    const pool = q && q.tier >= 2 ? SPICY_REACTIONS : ARCHETYPES[c.archetype].reactions;
    await theyType(id, 1100, pick(pool[lvl]));
    if (q) { busy = false; settle(id, m); refreshChat(id); return; }
    let next;
    if (m.step === 1) next = sharedHobbies(c).length ? CHAT.hobbyShared : CHAT.hobbyOther;
    else if (m.step === 2) next = ARCHETYPES[c.archetype].question.text;
    else next = pick(CHAT.askOut);
    await sleep(500);
    await theyType(id, 1300, next);
    busy = false;
    settle(id, m);
    refreshChat(id);
  }

  async function keepChatting() {
    if (busy) return;
    const id = view.id, m = state.matches[id];
    busy = true;
    m.asked = m.asked || [];
    const tier = TALK[heat(m)];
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
      <div class="gift-grid">${GIFTS.map(g => {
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
    if (!g || state.sparkles < g.cost) return;
    busy = true;
    state.sparkles -= g.cost;
    m.log.push({ from: 'me', gift: gid });
    if (m.status === 'new') m.status = 'chatting';
    const fav = FAV_GIFTS[id] === gid;
    addAffection(id, g.boost * (fav ? 2 : 1));
    save();
    go({ screen: 'chat', id });
    await theyType(id, 1300, pick(GIFT_REACTIONS[fav ? 'fav' : 'normal']).replace('{gift}', g.name.toLowerCase()));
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
          <span class="e-emoji">🎲</span><div><b>Game date</b><small>Four in a Row or Checkers against one of your matches.</small></div><span class="cost">up to ✨ ${GAME_REWARDS.win.sparkles}</span></button>
        <button class="earn-card" data-act="playMemory" style="--a:#ff9a9e;--b:#fad0c4">
          <span class="e-emoji">🃏</span><div><b>Memory Match</b><small>Flip cards, find the pairs. Fewer moves = more sparkles.</small></div><span class="cost">up to ✨ 40</span></button>
        <button class="earn-card" data-act="playScramble" style="--a:#a18cd1;--b:#fbc2eb">
          <span class="e-emoji">🔤</span><div><b>Love Letters</b><small>Unscramble the romantic word.</small></div><span class="cost">✨ ${SPARKLE_REWARDS.scramble} each</span></button>
        <button class="earn-card" disabled style="--a:#cfd9df;--b:#e2ebf0">
          <span class="e-emoji">📺</span><div><b>Watch a short ad</b><small>Coming soon</small></div><span class="cost">✨ ?</span></button>
      </div>
      <p class="hint center">You also earn sparkles every time you go on a date.</p>`;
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
        `<button class="mem ${cd.up || cd.done ? 'up' : ''} ${cd.done ? 'done' : ''}" data-act="flip" data-arg="${i}" aria-label="Card"><span>${cd.up || cd.done ? cd.e : ''}</span></button>`).join('')}</div>
      ${done ? `<div class="win"><b>All matched in ${v.moves} moves!</b><span>+✨ ${v.reward}</span>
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
      if (v.cards.every(x => x.done)) { v.reward = Math.max(10, 40 - Math.max(0, v.moves - 8) * 3); earn(v.reward); }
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
        ${v.status === 'right' ? `<div class="win"><b>Yes! ${v.word} 💘</b><span>+✨ ${SPARKLE_REWARDS.scramble}</span>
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
        v.status = 'right'; v.earned += SPARKLE_REWARDS.scramble; earn(SPARKLE_REWARDS.scramble);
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
          <div class="new-row pick-row">${ids.map(id => `
            <button class="new-match ${id === sel ? 'sel' : ''} ${resting(state.matches[id]) ? 'away' : ''}" data-act="gameWho" data-arg="${id}">${avatar(CHAR[id], 56)}<span>${resting(state.matches[id]) ? '💤 ' : ''}${CHAR[id].name}</span></button>`).join('')}</div>
          ${sel && resting(state.matches[sel]) ? `<p class="hint center">💤 ${CHAR[sel].name} is away for ${restClock(state.matches[sel])}. Pick someone else, or wait.</p>` : ''}
          <h4 class="label">Pick a game</h4>
          <div class="earn-list flush">${GAMES.map(g => `
            <button class="earn-card" data-act="startGame" data-arg="${g.id}" ${sel && !resting(state.matches[sel]) ? '' : 'disabled'} style="--a:#ffd3e1;--b:#e3d5ff">
              <span class="e-emoji">${g.emoji}</span><div><b>${g.name}</b><small>${g.blurb}</small></div>
              <span class="cost">✨ ${GAME_REWARDS.lose.sparkles}–${GAME_REWARDS.win.sparkles}</span></button>`).join('')}
          </div>
          <p class="hint center">Win for ✨ ${GAME_REWARDS.win.sparkles}. Lose and you still get ✨ ${GAME_REWARDS.lose.sparkles}, and they like you a little more for being a good sport.</p>`
        : `<div class="empty">Match with someone first, then challenge them to a game.</div>`}
      </div>`;
  }

  function startGame(gameId) {
    const id = view.id;
    if (!id || !state.matches[id] || resting(state.matches[id])) return;
    spend(id, 'game');
    const g = { screen: 'game', id, game: gameId, back: view.back, over: null, thinking: false, moves: 0,
      line: fill(pick(GAME_LINES.start), ctxFor(CHAR[id])) };
    if (gameId === 'c4') g.board = Array.from({ length: 6 }, () => Array(7).fill(0));
    else { g.board = ckNew(); g.sel = null; g.chain = null; }
    go(g);
  }

  function renderGame() {
    const v = view, c = CHAR[v.id], game = GAMES.find(x => x.id === v.game);
    const board = v.game === 'c4' ? renderC4(v, c) : renderCk(v, c);
    let bottom;
    if (v.over) {
      const r = GAME_REWARDS[v.over];
      const title = { win: '🏆 You won!', lose: `${c.name} won!`, draw: '🤝 It\'s a draw' }[v.over];
      bottom = `<div class="win"><b>${title}</b><span>+✨ ${r.sparkles} · +${r.affection} 💗</span>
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
      <div class="game" style="--them:${c.colors[0]}">
        <div class="say">${avatar(c, 38)}<div class="bubble">${esc(v.line)}</div></div>
        ${board}
        ${bottom}
      </div>`;
  }

  function gameSay(key, chance = 1) {
    if (Math.random() <= chance) view.line = fill(pick(GAME_LINES[key]), ctxFor(CHAR[view.id]));
  }

  function finishGame(result) {
    const v = view, id = v.id, c = CHAR[id], m = state.matches[id];
    v.over = result; v.thinking = false;
    const r = GAME_REWARDS[result];
    state.sparkles += r.sparkles;
    if (m) {
      const game = GAMES.find(x => x.id === v.game);
      m.log.push({ from: 'sys', text: `${game.emoji} You played ${game.name}: ${{ win: 'you won!', lose: `${c.name} won!`, draw: 'a draw!' }[result]}` });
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
        ${v.board.map((row, r) => `<span class="disc d${row[col]} ${v.last && v.last[0] === r && v.last[1] === col ? 'new' : ''}"></span>`).join('')}</button>`).join('')}</div>`;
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
      html += dark ? `<button class="${cls}" data-act="ck" data-arg="${r},${col}" aria-label="Square ${r},${col}">${pc ? `<span class="pc p${pc.p}">${pc.k ? '👑' : ''}</span>` : ''}</button>`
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
        <div class="cprof-hero">${avatar(c, 110)}<h2>${c.name}, ${c.age}</h2><p>${c.pronouns} · ${esc(c.job)}</p></div>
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
        <div class="card rel-card">
          <h4>What are you two?</h4>
          <div class="rel-list">${RELATIONSHIPS.filter(relAvailable).map(r => {
            const open = relUnlocked(m, r), cur = relOf(m).id === r.id;
            const need = [];
            if (m.affection < r.min) need.push(`${r.min - m.affection} more 💗`);
            if (m.dates < r.dates) need.push(`${r.dates - m.dates} more date${r.dates - m.dates > 1 ? 's' : ''}`);
            return `<button class="rel ${cur ? 'on' : ''}" data-act="setRel" data-arg="${r.id}" ${open && !cur ? '' : 'disabled'}>
              <span class="rel-emoji">${open ? r.emoji : '🔒'}</span><span class="rel-name">${r.label}</span>
              <small>${cur ? 'Current · ' : ''}${open ? peppers(Math.min(r.heat, spice())) : 'Needs ' + need.join(' + ')}</small></button>`;
          }).join('')}</div>
          <p class="hint">Affection: ${m.affection} 💗 · Dates: ${m.dates}. Chat, send gifts and go on dates to unlock more.</p>
        </div>
      </div>`;
  }

  async function setRel(rid) {
    if (busy) return;
    const id = view.id, m = state.matches[id], r = REL[rid];
    if (!r || !relUnlocked(m, r) || !relAvailable(r)) return;
    busy = true;
    m.rel = rid;
    m.log.push({ from: 'sys', text: `${r.emoji} You and ${CHAR[id].name} are now: ${r.label}` });
    save();
    go({ screen: 'chat', id });
    await theyType(id, 1200, r.reply);
    busy = false;
    refreshChat(id);
  }

  /* ----- pick a venue ----- */
  function renderVenues() {
    const c = CHAR[view.id];
    return `
      <header class="chat-head"><button class="back" data-act="openChat" data-arg="${c.id}" aria-label="Back">‹</button>
        <div class="who"><b>Where to?</b><small>Your date with ${c.name}</small></div></header>
      <div class="venues">${Object.entries(VENUES).map(([k, v]) => `
        <button class="venue" data-act="startDate" data-arg="${k}" style="--a:${v.colors[0]};--b:${v.colors[1]}">
          <span class="v-emoji">${v.emoji}</span><b>${v.name}</b><small>${v.blurb}</small>
          ${k === c.venue ? `<span class="fav">${c.name} loves this place</span>` : ''}
        </button>`).join('')}
      </div>`;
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
      <div class="date" style="--a:${v.colors[0]};--b:${v.colors[1]}">
        <div class="date-hero"><span class="v-emoji">${v.emoji}</span><b>${v.name}</b><div class="beats">${dots}</div></div>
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
    view.reaction = pick(ARCHETYPES[c.archetype].reactions[lvl]);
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
    const reward = SPARKLE_REWARDS[{ great: 'dateGreat', good: 'dateGood', friends: 'dateFriends' }[key]];
    state.sparkles += reward;
    save();
    go({ screen: 'ending', id: c.id, key, venue: view.venue, reward });
    notifyUnlocks(c.id, before);
    save();
    setTimeout(() => {
      m.log.push({ from: 'them', text: end.text });
      save();
      settle(c.id, m);
      refreshChat(c.id);
      bump(c.id, `${c.name} sent a message`, fill(end.text, ctxFor(c)));
    }, 3500);
  }

  function renderEnding() {
    const c = CHAR[view.id], end = ENDINGS[view.key], v = VENUES[view.venue];
    return `
      <div class="ending" style="--a:${v.colors[0]};--b:${v.colors[1]}">
        <div class="end-emoji">${end.emoji}</div>
        <h2>${end.title}</h2>
        <div class="card">
          <p class="narr">${say(c, spice() === 0 && end.sceneMild ? end.sceneMild : end.scene)}</p>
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
          <h4>Into</h4><div class="chips static">${p.hobbies.map(h => `<span class="chip on">${HOBBY[h].emoji} ${HOBBY[h].label}</span>`).join('')}</div>
          <h4>Looking for</h4><p>${vibe.emoji} ${vibe.label}</p>
          <h4>Spice level</h4>
          ${spicePicker()}
          <h4>Appearance</h4>
          <div class="seg">${[['auto', '🌗 Auto'], ['light', '☀️ Light'], ['dark', '🌙 Dark']].map(([k, l]) =>
            `<button class="${(state.theme || 'auto') === k ? 'on' : ''}" data-act="setTheme" data-arg="${k}">${l}</button>`).join('')}</div>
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
    setSpice(n) { setSpice(Number(n)); },
    ageYes() { const n = view.ageAsk; state.ageOk = true; view.ageAsk = null; setSpice(n); },
    ageNo() { view.ageAsk = null; render(); },
    gamePick() {
      const fromChat = view.screen === 'chat';
      go({ screen: 'gamePick', id: fromChat ? view.id : null, back: fromChat ? { screen: 'chat', id: view.id } : { screen: 'earn', back: view.back } });
    },
    gameWho(id) { view.id = id; render(); },
    gameBack() { go(view.back || { screen: 'home' }); },
    startGame(g) { startGame(g); },
    c4(col) { c4Play(Number(col)); },
    ck(arg) { ckClick(arg); },
    resign() { if (!view.over && confirm('Forfeit this game?')) finishGame('lose'); },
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
      state.active = i; save();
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
    ACTIONS[el.dataset.act](el.dataset.arg, el);
  });
  $screen.addEventListener('input', e => {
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
    if (e.key === 'Enter' && view.screen === 'onboard' && e.target.tagName === 'INPUT' && e.target.dataset.field && stepValid()) ACTIONS.next();
  });

  /* ---------- clock ---------- */
  const $clock = document.getElementById('clock');
  const tickClock = () => { $clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
  tickClock(); setInterval(tickClock, 20000);

  /* ---------- theme: auto follows the device setting ---------- */
  function applyTheme() {
    const t = state.theme || 'auto';
    if (t === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = t;
  }
  applyTheme();

  render();
  if (state.profile) startDrip();
})();
