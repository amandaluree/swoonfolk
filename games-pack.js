/* Swoonfolk Games Pack: five more game dates. Add-on content.
   ------------------------------------------------------------------
   GAMES_PACK.games          list for the game picker: { id, name, emoji, blurb, mode }
   GAMES_PACK.mount(id, el, ctx)  renders the game area into `el`, returns { destroy() }.

   ctx: partner (vs only), pool, say(text), done(result), reducedMotion, haptic().
   vs games call done('win' | 'lose' | 'draw'); solo games call done({ score, sparkles }).
   done is called exactly once. destroy() stops timers and listeners but leaves the
   final board on screen, so the app can show its result panel under it.

   Pure game logic lives in GAMES_PACK._logic so it can be tested without a DOM.
*/
const GAMES_PACK = (() => {
  /* ---------- helpers ---------- */
  const rnd = (n, rand = Math.random) => Math.floor(rand() * n);
  const pick = (a, rand) => a[rnd(a.length, rand)];
  function shuffle(a, rand = Math.random) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1, rand); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const fill = (s, vars) => s.replace(/\{(\w+)\}/g, (m, key) => (key in vars ? vars[key] : m));

  // Timers and listeners that die together on destroy()
  function lifecycle() {
    const timers = new Set(), offs = [];
    const life = {
      alive: true,
      later(fn, ms) {
        const t = setTimeout(() => { timers.delete(t); if (life.alive) fn(); }, ms);
        timers.add(t);
      },
      on(target, ev, fn, opts) { target.addEventListener(ev, fn, opts); offs.push(() => target.removeEventListener(ev, fn, opts)); },
      add(fn) { offs.push(fn); },
      destroy() { life.alive = false; timers.forEach(clearTimeout); timers.clear(); offs.splice(0).forEach(f => f()); },
    };
    return life;
  }

  /* ---------- partner voice (first person, by archetype) ---------- */
  const LINES = {
    sweet: {
      rpsStart: ['Best of three? Go easy on me 🥺', 'Rock paper scissors! No hard feelings either way, promise.'],
      rpsTheyWin: ['Oh! I won that one? Sorry! Kind of 😊', 'Hehe, lucky guess, I swear.', 'Don\'t be sad, you\'ll get the next one!'],
      rpsYouWin: ['You got me! Fair and square 💕', 'Wow, you read me like a book.', 'Okay okay, you\'re good at this.'],
      rpsTie: ['Same pick! We\'re in sync 🥰', 'Great minds think alike!'],
      quizStart: ['Pop quiz! How well do you really know me? 🥺', 'Okay, five questions about me. No pressure 💕'],
      quizRight: ['You remembered! That\'s so sweet 💕', 'Yes!! You actually listen to me 🥰', 'Right! My heart just did a little flip.'],
      quizWrong: ['Aw, not quite. It\'s okay, I still like you 😊', 'Hmm, close-ish? I\'ll tell you more next date.', 'Oh no 🥺 That one stung a tiny bit.'],
      giftRight: ['{gift}! How did you know?! 😳💕'],
      giftWrong: ['Hehe, nope! My dream gift? {gift}. Now you know 💕'],
      seaStart: ['Ready to sail? Be gentle with my little boats ⛵', 'Okay captain, you go first 💕'],
      youHit: ['Eek, you hit me!', 'Oh no, my boat! 🥺', 'Ah! Right on target.'],
      youMiss: ['Splash! Missed me 😊', 'Phew, just water there.'],
      youSink: ['You sank my boat! I\'ll knit it a new sail 🥺', 'Glug glug... you\'re good at this 💕'],
      theyHit: ['Oh! I hit something? Sorry!! 💕', 'Oops, was that your boat?'],
      theyMiss: ['Aw, missed. Your turn!', 'Just a splash. Hehe.'],
      theySink: ['I sank one! Sorry, I\'ll make it up to you 💕'],
    },
    witty: {
      rpsStart: ['Rock paper scissors. I\'ve trained my whole life for this.', 'Best of three. Loser buys coffee. Kidding. Mostly.'],
      rpsTheyWin: ['Called it. I\'m basically psychic.', 'Read you like a menu.', 'Don\'t worry, losing looks cute on you.'],
      rpsYouWin: ['Hm. Lucky. Statistically lucky.', 'Okay, I demand a recount.', 'You win this round, mysterious stranger.'],
      rpsTie: ['Copycat.', 'Great minds. Or one great mind and you. Kidding!'],
      quizStart: ['Pop quiz! No pressure. Well, some pressure.', 'Five questions. Show me you\'ve been listening.'],
      quizRight: ['Correct! You\'ve been paying attention. Suspicious.', 'Ding ding! Ten points to you.', 'Look at you, a certified expert on me.'],
      quizWrong: ['Wrong! I\'m writing this down. In pen.', 'Ouch. I\'ll pretend I didn\'t hear that.', 'Bold guess. Incorrect, but bold.'],
      giftRight: ['{gift}! Okay, who told you? Name names.'],
      giftWrong: ['Nope! The dream gift? {gift}. Write that down, there may be a test.'],
      seaStart: ['Prepare to be outmaneuvered, captain.', 'My fleet is small but deeply dramatic.'],
      youHit: ['Rude. That was my favourite boat.', 'Direct hit. I\'m filing a complaint.'],
      youMiss: ['You hit... water. Congrats on the water.', 'Swing and a miss. Wrong sport, same energy.'],
      youSink: ['Glug glug. That boat had a family.', 'Sunk. I\'ll be writing a sad song about this.'],
      theyHit: ['Boom. Was that yours? Oops, not sorry.', 'Ooh, I felt that one land.'],
      theyMiss: ['Strategic miss. Lulling you into a false sense of security.', 'I meant to do that.'],
      theySink: ['Down she goes. I\'ll send flowers.'],
    },
    adventurous: {
      rpsStart: ['Best of three, no mercy. Let\'s GO!', 'I never back down from a challenge. Bring it!'],
      rpsTheyWin: ['Yes! Victory dance incoming!', 'Too slow! Again!'],
      rpsYouWin: ['Whoa, nice one! Rematch energy rising.', 'Okay, you\'ve got instincts. I like it.'],
      rpsTie: ['Tie! Again, again!', 'Same move! Rivals!'],
      quizStart: ['Speed round! How well do you know me? Go go go!', 'Quiz time! Let\'s see what you\'ve got.'],
      quizRight: ['YES! Nailed it! 🙌', 'Right on! You\'ve been paying attention.', 'Boom! High five!'],
      quizWrong: ['Nope! Ha, guess you\'ll have to hang out with me more.', 'Missed! I\'ll let it slide... this once.', 'Wrong! That\'s it, more dates. Mandatory.'],
      giftRight: ['{gift}! You\'re dangerous. I love it.'],
      giftWrong: ['Ha! Wrong! My dream gift? {gift}. Take notes!'],
      seaStart: ['Anchors up! May the bravest captain win!', 'Full speed ahead! Fire when ready!'],
      youHit: ['Argh! Direct hit!', 'You got me! Nice shot!'],
      youMiss: ['Ha! Open water!', 'Missed! The sea is on my side.'],
      youSink: ['Man overboard! You\'re good at this.', 'Sunk?! Okay, now I\'m fired up.'],
      theyHit: ['BOOM! Got you!', 'Hit! I can smell victory.'],
      theyMiss: ['Rats, splash.', 'Missed! Recalibrating!'],
      theySink: ['Sunk it! Call me Captain!'],
    },
  };

  /* =================== ROCK PAPER SCISSORS =================== */
  const RPS = [
    { id: 'rock', emoji: '✊', name: 'Rock', beats: 'scissors', verb: 'blunts' },
    { id: 'paper', emoji: '✋', name: 'Paper', beats: 'rock', verb: 'wraps' },
    { id: 'scissors', emoji: '✌️', name: 'Scissors', beats: 'paper', verb: 'snip' },
  ];
  const RPS_BIAS = { sweet: 'paper', witty: 'scissors', adventurous: 'rock' };   // each type's comfort pick
  const rpsHand = id => RPS.find(h => h.id === id);
  // Random throw, ~44% on the archetype's favourite
  function rpsPick(arch, rand = Math.random) {
    const fav = RPS_BIAS[arch];
    const w = RPS.map(h => (h.id === fav ? 1.6 : 1));
    let x = rand() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < 3; i++) if ((x -= w[i]) < 0) return RPS[i].id;
    return RPS[2].id;
  }
  const rpsOutcome = (a, b) => (a === b ? 0 : rpsHand(a).beats === b ? 1 : -1);   // 1 = a wins

  function mountRps(root, k) {
    const name = k.name, WIN = 2, MAX_THROWS = 7;
    let me = 0, them = 0, throws = 0, busy = false;
    root.innerHTML = `
      <div class="gp-rps-score">
        <div class="gp-side-score"><small>You</small><b data-me>0</b></div>
        <span class="gp-first">First to ${WIN}</span>
        <div class="gp-side-score"><small>${esc(name)}</small><b data-them>0</b></div>
      </div>
      <div class="gp-arena" aria-hidden="true">
        <span class="gp-hand" data-mine>❔</span><span class="gp-vs">vs</span><span class="gp-hand" data-theirs>❔</span>
      </div>
      <p class="gp-status" aria-live="polite">Pick your hand!</p>
      <div class="gp-rps-row">${RPS.map(h => `
        <button class="gp-rps-btn" data-h="${h.id}" aria-label="Throw ${h.name}"><span aria-hidden="true">${h.emoji}</span><small>${h.name}</small></button>`).join('')}
      </div>`;
    const $ = s => root.querySelector(s);
    const mine = $('[data-mine]'), theirs = $('[data-theirs]'), status = $('.gp-status');
    const btns = [...root.querySelectorAll('.gp-rps-btn')];
    const lock = on => btns.forEach(b => { b.disabled = on; });
    k.say('rpsStart');

    function play(myId) {
      if (busy || k.over) return;
      busy = true; lock(true); k.buzz();
      const theirId = rpsPick(k.arch);
      mine.textContent = theirs.textContent = '✊';
      mine.className = 'gp-hand'; theirs.className = 'gp-hand gp-theirs';
      if (!k.reduced) { void mine.offsetWidth; mine.classList.add('gp-shake'); theirs.classList.add('gp-shake'); }
      status.textContent = 'Rock… paper… scissors…';
      k.life.later(() => reveal(myId, theirId), k.reduced ? 250 : 700);
    }

    function reveal(myId, theirId) {
      throws++;
      const a = rpsHand(myId), b = rpsHand(theirId), res = rpsOutcome(myId, theirId);
      mine.textContent = a.emoji; theirs.textContent = b.emoji;
      mine.classList.remove('gp-shake'); theirs.classList.remove('gp-shake');
      if (res > 0) { me++; mine.classList.add('gp-won'); }
      if (res < 0) { them++; theirs.classList.add('gp-won'); }
      $('[data-me]').textContent = me; $('[data-them]').textContent = them;
      const score = `You ${me}, ${name} ${them}.`;
      if (res > 0) { status.textContent = `${a.name} ${a.verb} ${b.name.toLowerCase()}. You take the round! ${score}`; k.say('rpsYouWin'); }
      else if (res < 0) { status.textContent = `${b.name} ${b.verb} ${a.name.toLowerCase()}. ${name} takes the round. ${score}`; k.say('rpsTheyWin'); }
      else { status.textContent = `Both ${a.name.toLowerCase()}! Tie, go again. ${score}`; k.say('rpsTie', {}, 0.7); }

      let result = null;
      if (me >= WIN) result = 'win';
      else if (them >= WIN) result = 'lose';
      else if (throws >= MAX_THROWS) result = me > them ? 'win' : me < them ? 'lose' : 'draw';
      if (result) {
        status.textContent += { win: ' You win the match!', lose: ` ${name} wins the match!`, draw: ' It\'s a draw!' }[result];
        k.finish(result, 900);
        return;
      }
      busy = false; lock(false);
    }

    btns.forEach(b => k.life.on(b, 'click', () => play(b.dataset.h)));
  }

  /* =================== HOW WELL DO YOU KNOW ME? =================== */
  const QUIZ_FALLBACK = {
    jobs: ['Barista', 'Librarian', 'Nurse', 'Graphic designer', 'Chef', 'Teacher', 'Florist', 'Engineer', 'Musician'],
    hobbies: ['Rock climbing', 'Baking', 'Video games', 'Gardening', 'Karaoke', 'Photography', 'Yoga', 'Painting'],
    venues: ['Moonlit Rooftop', 'Starlight Cinema', 'Riverside Picnic', 'Retro Arcade', 'Night Market', 'Pottery Studio'],
    gifts: ['Scented candle', 'Vinyl record', 'Houseplant', 'Board game', 'Handmade mixtape', 'Cozy scarf'],
  };
  // Personality questions: the right answer is the partner's archetype
  const QUIZ_VIBES = [
    { q: 'What would I pick on a lazy Sunday?',
      a: { sweet: 'Baking cookies to share', witty: 'A crossword in bed and too much coffee', adventurous: 'A spontaneous hike somewhere new' },
      decoy: 'Reorganising my sock drawer' },
    { q: 'Rainy day. What\'s my move?',
      a: { sweet: 'Blanket fort and a cozy movie', witty: 'Board games and loving trash talk', adventurous: 'Puddle jumping. Obviously.' },
      decoy: 'Doing my taxes early' },
  ];

  // Correct answer + up to 3 distractors: deduped (case-insensitive), never the answer or anything in `exclude`
  function quizOptions(correct, pool, fallback, exclude = [], rand = Math.random) {
    const key = x => String(x).trim().toLowerCase();
    const bad = new Set([correct, ...exclude].map(key)), seen = new Set(), out = [];
    for (const x of [...shuffle(pool || [], rand), ...shuffle(fallback || [], rand)]) {
      if (x == null || String(x).trim() === '') continue;
      const kx = key(x);
      if (bad.has(kx) || seen.has(kx)) continue;
      seen.add(kx); out.push(x);
      if (out.length === 3) break;
    }
    return shuffle([correct, ...out], rand);
  }

  // Five questions from the partner's facts. Gift and personality always make the cut.
  function quizBuild(p, pool = {}, rand = Math.random) {
    const qs = [];
    if (p.job) qs.push({ key: 'job', q: 'What do I do for work?', answer: p.job, options: quizOptions(p.job, pool.jobs, QUIZ_FALLBACK.jobs, [], rand) });
    if (p.hobbies && p.hobbies.length) {
      const h = pick(p.hobbies, rand);
      qs.push({ key: 'hobby', q: 'Which of these is one of my hobbies?', answer: h, options: quizOptions(h, pool.hobbies, QUIZ_FALLBACK.hobbies, p.hobbies, rand) });
    }
    if (p.venue) qs.push({ key: 'venue', q: 'Where\'s my favourite date spot?', answer: p.venue, options: quizOptions(p.venue, pool.venues, QUIZ_FALLBACK.venues, [], rand) });
    if (p.age) {
      const near = [-4, -3, -2, -1, 1, 2, 3, 5].map(d => Number(p.age) + d).filter(n => n >= 18);
      qs.push({ key: 'age', q: 'How old am I? Careful now.', answer: p.age, options: quizOptions(p.age, pool.ages, near, [], rand) });
    }
    while (qs.length > 3) qs.splice(rnd(qs.length, rand), 1);   // keep 3 facts, room for the two specials
    if (p.favGift) qs.push({ key: 'gift', q: 'Bet you can\'t guess my dream gift…', answer: p.favGift, options: quizOptions(p.favGift, pool.gifts, QUIZ_FALLBACK.gifts, [], rand) });
    const vibe = pick(QUIZ_VIBES, rand), right = vibe.a[p.archetype] || vibe.a.sweet;
    qs.push({ key: 'vibe', q: vibe.q, answer: right, options: shuffle([...Object.values(vibe.a), vibe.decoy], rand) });
    return shuffle(qs, rand).slice(0, 5);
  }
  const quizResult = score => (score >= 4 ? 'win' : score === 3 ? 'draw' : 'lose');

  function mountQuiz(root, k) {
    const qs = quizBuild(k.partner, k.ctx.pool || {});
    let n = 0, score = 0;
    root.innerHTML = `
      <div class="gp-hud"><span class="gp-chip" data-count></span>
        <span class="gp-dots" aria-hidden="true">${qs.map(() => '<i></i>').join('')}</span>
        <span class="gp-chip">Score <b data-score>0</b></span></div>
      <div class="gp-qcard">
        <p class="gp-q" id="gp-q-${k.uid}"></p>
        <div class="gp-opts" role="group" aria-labelledby="gp-q-${k.uid}"></div>
      </div>
      <p class="gp-status" aria-live="polite"></p>
      <button class="btn primary gp-next" hidden></button>`;
    const $ = s => root.querySelector(s);
    const opts = $('.gp-opts'), status = $('.gp-status'), next = $('.gp-next'), dots = root.querySelectorAll('.gp-dots i');
    k.say('quizStart');

    function show() {
      const q = qs[n];
      $('[data-count]').textContent = `Question ${n + 1} of ${qs.length}`;
      $('.gp-q').textContent = q.q;
      opts.innerHTML = q.options.map((o, i) => `<button class="gp-opt" data-i="${i}"><span>${esc(o)}</span><i aria-hidden="true"></i></button>`).join('');
      status.textContent = '';
      next.hidden = true;
      const first = opts.querySelector('button');
      if (n > 0 && first) first.focus();
    }

    function answer(i) {
      const q = qs[n], btns = [...opts.querySelectorAll('.gp-opt')];
      if (btns.some(b => b.disabled)) return;
      k.buzz();
      const chosen = q.options[i], ok = String(chosen) === String(q.answer);
      btns.forEach((b, j) => {
        b.disabled = true;
        const right = String(q.options[j]) === String(q.answer);
        if (right) { b.classList.add('gp-right'); b.querySelector('i').textContent = '✓'; }
        else if (j === i) { b.classList.add('gp-wrong'); b.querySelector('i').textContent = '✗'; }
      });
      if (ok) score++;
      dots[n].className = ok ? 'gp-dot-ok' : 'gp-dot-no';
      $('[data-score]').textContent = score;
      status.textContent = ok ? `Correct! ${score} of ${n + 1} so far.` : `Not quite. The answer: ${q.answer}. ${score} of ${n + 1} so far.`;
      if (q.key === 'gift') k.say(ok ? 'giftRight' : 'giftWrong', { gift: q.answer });
      else k.say(ok ? 'quizRight' : 'quizWrong');
      n++;
      next.textContent = n < qs.length ? 'Next question' : 'See how I did 💌';
      next.hidden = false;
      next.focus();
    }

    k.life.on(opts, 'click', e => { const b = e.target.closest('.gp-opt'); if (b && !b.disabled) answer(Number(b.dataset.i)); });
    k.life.on(next, 'click', () => {
      if (n < qs.length) { show(); return; }
      next.hidden = true;
      const r = quizResult(score);
      status.textContent = `You got ${score} out of ${qs.length}. ` + { win: 'You know me so well!', draw: 'Not bad at all!', lose: 'We need more dates!' }[r];
      k.finish(r, 0);
    });
    show();
  }

  /* =================== SEA BATTLE =================== */
  const SEA_N = 6, SEA_BOATS = [3, 2, 2];
  const seaNbrs = i => {
    const r = Math.floor(i / SEA_N), c = i % SEA_N, out = [];
    if (r > 0) out.push(i - SEA_N); if (r < SEA_N - 1) out.push(i + SEA_N);
    if (c > 0) out.push(i - 1); if (c < SEA_N - 1) out.push(i + 1);
    return out;
  };
  // Random fleet: [{ cells: [flat index...], hits }]. Boats don't touch unless we're unlucky.
  function seaPlace(rand = Math.random) {
    for (let tries = 0; tries < 300; tries++) {
      const taken = new Set(), boats = [], apart = tries < 250;
      for (const len of SEA_BOATS) {
        for (let t = 0; t < 60; t++) {
          const horiz = rand() < 0.5;
          const r = rnd(horiz ? SEA_N : SEA_N - len + 1, rand), c = rnd(horiz ? SEA_N - len + 1 : SEA_N, rand);
          const cells = Array.from({ length: len }, (_, j) => (horiz ? r * SEA_N + c + j : (r + j) * SEA_N + c));
          if (cells.some(i => taken.has(i) || (apart && seaNbrs(i).some(x => taken.has(x))))) continue;
          cells.forEach(i => taken.add(i));
          boats.push({ cells, hits: 0 });
          break;
        }
      }
      if (boats.length === SEA_BOATS.length) return boats;
    }
    throw new Error('seaPlace failed');
  }
  // shots: 0 untried, 1 miss, 2 hit, 3 sunk. Mutates shots and boats.
  function seaFire(boats, shots, i) {
    const boat = boats.find(b => b.cells.includes(i));
    if (!boat) { shots[i] = 1; return { kind: 'miss' }; }
    shots[i] = 2; boat.hits++;
    if (boat.hits < boat.cells.length) return { kind: 'hit', boat };
    boat.cells.forEach(x => { shots[x] = 3; });
    return { kind: 'sunk', boat };
  }
  const seaAllSunk = boats => boats.every(b => b.hits >= b.cells.length);
  // Hunt-then-target: extend a line of hits, else try next to a hit, else hunt on a checkerboard
  function seaAi(shots, rand = Math.random) {
    const N = SEA_N, at = (r, c) => (r >= 0 && r < N && c >= 0 && c < N ? shots[r * N + c] : -1);
    const line = [], near = [];
    shots.forEach((s, i) => {
      if (s !== 2) return;
      const r = Math.floor(i / N), c = i % N;
      for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        if (at(r + dr, c + dc) === 0) near.push((r + dr) * N + c + dc);
        if (at(r - dr, c - dc) === 2) {   // hits run this way: aim past the end of the run
          let j = 1;
          while (at(r + dr * j, c + dc * j) === 2) j++;
          if (at(r + dr * j, c + dc * j) === 0) line.push((r + dr * j) * N + c + dc * j);
        }
      }
    });
    if (line.length) return pick(line, rand);
    if (near.length) return pick(near, rand);
    const open = [];
    shots.forEach((s, i) => { if (s === 0) open.push(i); });
    const even = open.filter(i => (Math.floor(i / N) + (i % N)) % 2 === 0);   // smallest boat is 2 long
    return pick(even.length ? even : open, rand);
  }

  function mountSea(root, k) {
    const name = k.name, N = SEA_N;
    const theirBoats = seaPlace(), myBoats = seaPlace();
    const atThem = Array(N * N).fill(0), atMe = Array(N * N).fill(0);
    let busy = false;
    const myBoatAt = new Set(myBoats.flatMap(b => b.cells));
    root.innerHTML = `
      <div class="gp-sea-head"><b>${esc(name)}'s waters</b><span data-their-left></span></div>
      <div class="gp-sea gp-sea-big" role="group" aria-label="${esc(name)}'s waters, 6 by 6. Tap a square to fire."></div>
      <p class="gp-status" aria-live="polite">Your shot! Tap a square to fire.</p>
      <div class="gp-sea-mine">
        <div class="gp-sea gp-sea-small" role="img"></div>
        <div class="gp-sea-legend"><b>Your waters</b><span data-my-left></span>
          <small>⛵ boat · 💥 hit · ⚓ sunk · 🌊 miss</small></div>
      </div>`;
    const big = root.querySelector('.gp-sea-big'), small = root.querySelector('.gp-sea-small'), status = root.querySelector('.gp-status');
    const bigCells = atThem.map((_, i) => {
      const b = document.createElement('button');
      b.className = 'gp-cell'; b.dataset.i = i; big.appendChild(b); return b;
    });
    const smallCells = atMe.map(() => { const s = document.createElement('span'); s.className = 'gp-cell'; small.appendChild(s); return s; });
    const MARK = ['', '🌊', '💥', '⚓'], WORD = ['unexplored', 'miss', 'hit', 'sunk'], CLS = ['', 'gp-miss', 'gp-hit', 'gp-sunk'];
    const afloat = boats => boats.filter(b => b.hits < b.cells.length).length;
    const where = i => `row ${Math.floor(i / N) + 1}, column ${(i % N) + 1}`;

    function draw() {
      bigCells.forEach((b, i) => {
        const s = atThem[i];
        b.textContent = MARK[s];
        b.className = 'gp-cell ' + CLS[s];
        b.setAttribute('aria-label', `Row ${Math.floor(i / N) + 1}, column ${(i % N) + 1}, ${WORD[s]}`);
        b.setAttribute('aria-disabled', s || busy || k.over ? 'true' : 'false');
      });
      smallCells.forEach((s, i) => {
        const v = atMe[i], boat = myBoatAt.has(i);
        s.textContent = v ? MARK[v] : boat ? '⛵' : '';
        s.className = 'gp-cell ' + (v ? CLS[v] : boat ? 'gp-boat' : '');
      });
      const tl = afloat(theirBoats), ml = afloat(myBoats);
      root.querySelector('[data-their-left]').textContent = `${tl} of 3 boats afloat`;
      root.querySelector('[data-my-left]').textContent = `${ml} of 3 boats afloat`;
      small.setAttribute('aria-label', `Your waters: ${ml} of 3 boats afloat, ${atMe.filter(v => v >= 2).length} squares hit.`);
    }

    function fire(i) {
      if (busy || k.over || atThem[i]) return;
      k.buzz();
      const res = seaFire(theirBoats, atThem, i);
      if (res.kind === 'miss') { status.textContent = `Miss at ${where(i)}.`; k.say('youMiss', {}, 0.4); }
      else if (res.kind === 'hit') { status.textContent = `Hit at ${where(i)}!`; k.say('youHit', {}, 0.7); }
      else { status.textContent = `You sank a boat, ${res.boat.cells.length} long!`; k.say('youSink'); }
      if (seaAllSunk(theirBoats)) {
        status.textContent += ` That's all of ${name}'s boats. You win!`;
        draw(); k.finish('win', 900); return;
      }
      busy = true; draw();
      k.life.later(() => { status.textContent = `${name} is aiming…`; }, 500);
      k.life.later(theirTurn, 1100);
    }

    function theirTurn() {
      const i = seaAi(atMe), res = seaFire(myBoats, atMe, i);
      if (res.kind === 'miss') { status.textContent = `${name} fired at ${where(i)} and missed. Your shot!`; k.say('theyMiss', {}, 0.4); }
      else if (res.kind === 'hit') { status.textContent = `${name} hit your boat at ${where(i)}! Your shot.`; k.say('theyHit', {}, 0.7); }
      else { status.textContent = `${name} sank your boat, ${res.boat.cells.length} long! Your shot.`; k.say('theySink'); }
      busy = false;
      if (seaAllSunk(myBoats)) {
        status.textContent = `${name} sank your last boat. ${name} wins!`;
        draw(); k.finish('lose', 900); return;
      }
      draw();
    }

    k.life.on(big, 'click', e => { const b = e.target.closest('.gp-cell'); if (b) fire(Number(b.dataset.i)); });
    k.say('seaStart');
    draw();
  }

  /* =================== SWEET SWAP (match-3) =================== */
  const SW_N = 7, SW_MOVES = 20;
  const SW_TILES = ['💌', '🌹', '🍫', '💍', '🧸', '💐'];
  const SW_NAMES = ['love letter', 'rose', 'chocolate', 'ring', 'teddy bear', 'bouquet'];
  // Board: flat array of N*N tile types, -1 = empty

  // Fresh board with no ready-made matches and at least one possible move
  function swNew(rand = Math.random, N = SW_N) {
    for (;;) {
      const b = [];
      for (let i = 0; i < N * N; i++) {
        const r = Math.floor(i / N), c = i % N;
        let t;
        do t = rnd(SW_TILES.length, rand);
        while ((c >= 2 && b[i - 1] === t && b[i - 2] === t) || (r >= 2 && b[i - N] === t && b[i - 2 * N] === t));
        b.push(t);
      }
      if (swHasMove(b, N)) return b;
    }
  }
  // Every cell in a horizontal or vertical run of 3+
  function swMatches(b, N = SW_N) {
    const hit = new Set();
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      const i = r * N + c, t = b[i];
      if (t < 0) continue;
      if (c === 0 || b[i - 1] !== t) {
        let n = 1; while (c + n < N && b[i + n] === t) n++;
        if (n >= 3) for (let j = 0; j < n; j++) hit.add(i + j);
      }
      if (r === 0 || b[i - N] !== t) {
        let n = 1; while (r + n < N && b[i + n * N] === t) n++;
        if (n >= 3) for (let j = 0; j < n; j++) hit.add(i + j * N);
      }
    }
    return hit;
  }
  const swAdjacent = (i, j, N = SW_N) => (Math.abs(i - j) === 1 && Math.floor(i / N) === Math.floor(j / N)) || Math.abs(i - j) === N;
  function swSwap(b, i, j) { const o = b.slice(); [o[i], o[j]] = [o[j], o[i]]; return o; }
  function swHasMove(b, N = SW_N) {
    for (let i = 0; i < N * N; i++) {
      if (i % N < N - 1 && swMatches(swSwap(b, i, i + 1), N).size) return true;
      if (i + N < N * N && swMatches(swSwap(b, i, i + N), N).size) return true;
    }
    return false;
  }
  // Tiles fall down each column; new tiles drop in from the top. Returns indices that changed.
  function swGravity(b, rand = Math.random, N = SW_N) {
    const changed = [];
    for (let c = 0; c < N; c++) {
      const col = [];
      for (let r = N - 1; r >= 0; r--) if (b[r * N + c] >= 0) col.push(b[r * N + c]);
      for (let r = N - 1, j = 0; r >= 0; r--, j++) {
        const t = j < col.length ? col[j] : rnd(SW_TILES.length, rand), i = r * N + c;
        if (b[i] !== t || j >= col.length) changed.push(i);
        b[i] = t;
      }
    }
    return changed;
  }
  // One clear step: null if nothing matches. Points = tiles × 10 × chain level.
  function swStep(b, chain = 1, rand = Math.random, N = SW_N) {
    const cleared = swMatches(b, N);
    if (!cleared.size) return null;
    const board = b.slice();
    cleared.forEach(i => { board[i] = -1; });
    const dropped = swGravity(board, rand, N);
    return { cleared, board, dropped, gained: cleared.size * 10 * chain };
  }
  // Run all cascades at once (used by tests)
  function swResolve(b, rand = Math.random, N = SW_N) {
    let score = 0, chains = 0, step;
    while ((step = swStep(b, chains + 1, rand, N))) { chains++; score += step.gained; b = step.board; }
    return { board: b, score, chains };
  }
  // Random valid swaps score ~1200 over 20 moves (simulated), so that's ~20 sparkles
  const swSparkles = score => Math.max(0, Math.min(40, Math.round(score / 60)));

  function mountSwap(root, k) {
    const N = SW_N;
    let board = swNew(), sel = -1, moves = SW_MOVES, score = 0, busy = false, swiped = false, start = null;
    root.innerHTML = `
      <div class="gp-hud"><span class="gp-chip">Moves <b data-moves>${moves}</b></span><span class="gp-chip">Score <b data-score>0</b></span></div>
      <div class="gp-swap-board" role="group" aria-label="Sweet Swap board, 7 by 7. Pick a tile, then a neighbouring tile to swap."></div>
      <p class="gp-status" aria-live="polite">Swap two neighbours to line up 3 or more.</p>`;
    const grid = root.querySelector('.gp-swap-board'), status = root.querySelector('.gp-status');
    const cells = board.map((_, i) => {
      const b = document.createElement('button');
      b.className = 'gp-tile'; b.dataset.i = i; grid.appendChild(b); return b;
    });

    function draw(marks) {
      if (marks) { cells.forEach(b => { b.className = 'gp-tile'; }); void grid.offsetWidth; }   // restart animations
      cells.forEach((b, i) => {
        const t = board[i];
        b.textContent = t < 0 ? '' : SW_TILES[t];
        b.className = 'gp-tile' + (i === sel ? ' gp-sel' : '') + (marks && marks[i] ? ' ' + marks[i] : '');
        b.setAttribute('aria-label', `Row ${Math.floor(i / N) + 1}, column ${(i % N) + 1}, ${t < 0 ? 'empty' : SW_NAMES[t]}${i === sel ? ', selected' : ''}`);
        b.setAttribute('aria-pressed', i === sel ? 'true' : 'false');
      });
      root.querySelector('[data-moves]').textContent = moves;
      root.querySelector('[data-score]').textContent = score;
    }
    const marks = (idx, cls) => { const m = {}; idx.forEach(i => { m[i] = cls; }); return m; };

    function attempt(i, j) {
      if (busy || k.over || !swAdjacent(i, j)) return;
      k.buzz();
      sel = -1;
      const next = swSwap(board, i, j);
      busy = true;
      board = next;
      if (!swMatches(board).size) {   // no match: bounce back
        draw(marks([i, j], 'gp-bump'));
        status.textContent = 'No match there. Swapped back.';
        k.life.later(() => { board = swSwap(board, i, j); busy = false; draw(); }, k.anim(280));
        return;
      }
      moves--;
      draw();
      cascade(1, 0);
    }

    function cascade(chain, gainedSoFar) {
      const step = swStep(board, chain);
      if (!step) return endTurn(chain - 1, gainedSoFar);
      score += step.gained;
      draw(marks(step.cleared, 'gp-pop'));
      k.life.later(() => {
        board = step.board;
        draw(marks(step.dropped, 'gp-fall'));
        k.life.later(() => cascade(chain + 1, gainedSoFar + step.gained), k.anim(200));
      }, k.anim(240));
    }

    function endTurn(chains, gained) {
      status.textContent = `${chains > 1 ? `Cascade ×${chains}! ` : 'Sweet! '}+${gained}. ${moves} ${moves === 1 ? 'move' : 'moves'} left.`;
      if (moves <= 0) {
        status.textContent = `Out of moves! Final score ${score}.`;
        draw();
        k.finish({ score, sparkles: swSparkles(score) }, 900);
        return;
      }
      if (!swHasMove(board)) {   // stuck: deal a fresh board, keep the score
        board = swNew();
        status.textContent += ' No swaps left, so the board was reshuffled.';
      }
      busy = false;
      draw();
    }

    // Tap a tile, then a neighbour. Keyboard clicks (detail 0) skip the swipe check.
    k.life.on(grid, 'click', e => {
      const b = e.target.closest('.gp-tile');
      if (!b || busy || k.over) return;
      if (swiped && e.detail !== 0) { swiped = false; return; }
      const i = Number(b.dataset.i);
      if (sel < 0 || !swAdjacent(sel, i)) { sel = sel === i ? -1 : i; draw(); }
      else attempt(sel, i);
    });
    // Swipe: drag from a tile toward a neighbour
    k.life.on(grid, 'pointerdown', e => {
      swiped = false;
      const b = e.target.closest('.gp-tile');
      start = b && !busy && !k.over ? { i: Number(b.dataset.i), x: e.clientX, y: e.clientY } : null;
    });
    k.life.on(grid, 'pointermove', e => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
      const i = start.i, r = Math.floor(i / N), c = i % N;
      start = null; swiped = true;
      let j = -1;
      if (Math.abs(dx) > Math.abs(dy)) j = dx > 0 ? (c < N - 1 ? i + 1 : -1) : (c > 0 ? i - 1 : -1);
      else j = dy > 0 ? (r < N - 1 ? i + N : -1) : (r > 0 ? i - N : -1);
      if (j >= 0) attempt(i, j);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => k.life.on(grid, ev, () => { start = null; }));
    draw();
  }

  /* =================== HEART DROP (falling trio) =================== */
  const HD_W = 6, HD_H = 12;
  const HD_GEMS = ['💗', '⭐', '🌸', '🍀', '💎'];
  // Board: HD_H rows of HD_W cells, -1 = empty. Trio: { x, y, gems: [top, middle, bottom] }, y = top row.
  const hdEmpty = () => Array.from({ length: HD_H }, () => Array(HD_W).fill(-1));
  const hdTrio = (rand = Math.random) => [0, 1, 2].map(() => rnd(HD_GEMS.length, rand));
  function hdFits(b, x, y) {
    if (x < 0 || x >= HD_W) return false;
    for (let j = 0; j < 3; j++) {
      const r = y + j;
      if (r >= HD_H) return false;
      if (r >= 0 && b[r][x] >= 0) return false;
    }
    return true;
  }
  // Cells in a run of 3+ across, down or on either diagonal. Returns a Set of "r,c".
  function hdMatches(b) {
    const hit = new Set(), at = (r, c) => (r >= 0 && r < HD_H && c >= 0 && c < HD_W ? b[r][c] : -2);
    for (let r = 0; r < HD_H; r++) for (let c = 0; c < HD_W; c++) {
      const t = b[r][c];
      if (t < 0) continue;
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        if (at(r - dr, c - dc) === t) continue;   // only count from the start of a run
        let n = 1; while (at(r + dr * n, c + dc * n) === t) n++;
        if (n >= 3) for (let j = 0; j < n; j++) hit.add(`${r + dr * j},${c + dc * j}`);
      }
    }
    return hit;
  }
  function hdGravity(b) {
    for (let c = 0; c < HD_W; c++) {
      const col = [];
      for (let r = HD_H - 1; r >= 0; r--) if (b[r][c] >= 0) col.push(b[r][c]);
      for (let r = HD_H - 1, j = 0; r >= 0; r--, j++) b[r][c] = j < col.length ? col[j] : -1;
    }
    return b;
  }
  // One clear step: null if nothing matches. Points = gems × 10 × chain level.
  function hdStep(b, chain = 1) {
    const cleared = hdMatches(b);
    if (!cleared.size) return null;
    const board = b.map(row => row.slice());
    cleared.forEach(key => { const [r, c] = key.split(',').map(Number); board[r][c] = -1; });
    hdGravity(board);
    return { cleared, board, gained: cleared.size * 10 * chain };
  }
  function hdResolve(b) {
    let score = 0, chains = 0, gems = 0, step;
    while ((step = hdStep(b, chains + 1))) { chains++; score += step.gained; gems += step.cleared.size; b = step.board; }
    return { board: b, score, chains, gems };
  }
  const hdSparkles = score => Math.max(0, Math.min(40, Math.round(score / 40)));

  function mountDrop(root, k) {
    let board = hdEmpty(), piece = null, next = hdTrio(), score = 0, gems = 0, lvl = 1;
    let state = 'ready', fast = false, fastSteps = 0, pointerDrop = false, raf = 0, last = 0, acc = 0;
    const level = () => 1 + Math.floor(gems / 15);
    const interval = () => Math.max(170, 720 - (level() - 1) * 55);
    root.innerHTML = `
      <div class="gp-drop">
        <div class="gp-well-wrap">
          <div class="gp-well" aria-hidden="true"></div>
          <button class="btn primary gp-start">▶ Start</button>
        </div>
        <div class="gp-drop-side">
          <div class="gp-stat"><small>Next</small><div class="gp-next-trio" aria-hidden="true"><span></span><span></span><span></span></div></div>
          <div class="gp-stat"><small>Score</small><b data-score>0</b></div>
          <div class="gp-stat"><small>Level</small><b data-level>1</b></div>
        </div>
      </div>
      <p class="gp-status" aria-live="polite">Line up 3 matching gems across, down or diagonally.</p>
      <div class="gp-pad">
        <button data-k="left" aria-label="Move left">◀</button>
        <button data-k="cycle" aria-label="Cycle the trio's order">🔄</button>
        <button data-k="down" aria-label="Drop faster">⬇</button>
        <button data-k="right" aria-label="Move right">▶</button>
      </div>
      <p class="gp-keys">Keys: ← → move · ↑ or Space cycle · ↓ drop</p>`;
    const well = root.querySelector('.gp-well'), status = root.querySelector('.gp-status'), startBtn = root.querySelector('.gp-start');
    const cells = [];
    for (let i = 0; i < HD_W * HD_H; i++) { const s = document.createElement('span'); s.className = 'gp-dcell'; well.appendChild(s); cells.push(s); }
    const nextCells = root.querySelectorAll('.gp-next-trio span');

    function draw(flash) {
      cells.forEach((s, i) => {
        const r = Math.floor(i / HD_W), c = i % HD_W;
        let v = board[r][c], live = false;
        if (piece && piece.x === c && r >= piece.y && r < piece.y + 3) { v = piece.gems[r - piece.y]; live = true; }
        const txt = v >= 0 ? HD_GEMS[v] : '', cls = 'gp-dcell' + (live ? ' gp-live' : '') + (flash && flash.has(`${r},${c}`) ? ' gp-flash' : '');
        if (s.textContent !== txt) s.textContent = txt;
        if (s.className !== cls) s.className = cls;
      });
      nextCells.forEach((s, j) => { s.textContent = HD_GEMS[next[j]]; });
      root.querySelector('[data-score]').textContent = score;
      root.querySelector('[data-level]').textContent = level();
    }

    function spawn() {
      piece = { x: 2, y: -2, gems: next };
      next = hdTrio();
      if (!hdFits(board, piece.x, piece.y)) return gameOver();
      state = 'falling'; acc = 0;
      draw();
    }
    function tick(soft) {
      if (hdFits(board, piece.x, piece.y + 1)) { piece.y++; if (soft) score++; draw(); return; }
      lock();
    }
    function lock() {
      if (piece.y < 0) return gameOver();   // landed sticking out of the top
      piece.gems.forEach((g, j) => { board[piece.y + j][piece.x] = g; });
      piece = null; state = 'resolving'; fast = false;
      resolve(1);
    }
    function resolve(chain) {
      const step = hdStep(board, chain);
      if (!step) return spawn();
      score += step.gained; gems += step.cleared.size;
      k.buzz();
      status.textContent = chain > 1 ? `Chain ×${chain}! +${step.gained}` : `Cleared ${step.cleared.size}! +${step.gained}`;
      if (level() > lvl) { lvl = level(); status.textContent += ` Level ${lvl}, a little faster now.`; }
      draw(step.cleared);
      k.life.later(() => {
        board = step.board; draw();
        k.life.later(() => resolve(chain + 1), k.anim(120));
      }, k.anim(260));
    }
    function gameOver() {
      state = 'over'; piece = null;
      draw();
      status.textContent = `No room for the next trio. Final score ${score}.`;
      k.finish({ score, sparkles: hdSparkles(score) }, 900);
    }

    // Controls
    function act(key) {
      if (state !== 'falling') return;
      if (key === 'left' || key === 'right') {
        const nx = piece.x + (key === 'left' ? -1 : 1);
        if (hdFits(board, nx, piece.y)) { piece.x = nx; draw(); }
      } else if (key === 'cycle') {
        const g = piece.gems; piece.gems = [g[2], g[0], g[1]]; draw();   // bottom gem jumps to the top
      } else if (key === 'down') tick(true);
    }
    root.querySelectorAll('.gp-pad button').forEach(b => {
      const key = b.dataset.k;
      k.life.on(b, 'click', e => {
        if (key === 'down' && pointerDrop) { pointerDrop = false; return; }   // a held press already dropped
        if (state === 'falling') k.buzz();
        act(key);
        if (e.detail === 0) b.focus();
      });
      if (key === 'down') {   // hold to fall fast
        k.life.on(b, 'pointerdown', () => { fast = true; fastSteps = 0; });
        const up = () => { if (fast) { pointerDrop = fastSteps > 0; fast = false; } };
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => k.life.on(b, ev, up));
      }
    });
    k.life.on(document, 'keydown', e => {
      if (state !== 'falling' || !root.isConnected || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target, tag = t && t.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
      const map = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'cycle', ' ': 'cycle', ArrowDown: 'down' };
      const key = map[e.key];
      if (!key) return;
      if (e.key === ' ' && (tag === 'BUTTON' || tag === 'A')) return;   // let the focused button handle Space
      e.preventDefault();
      act(key);
    });
    k.life.on(startBtn, 'click', () => {
      startBtn.remove();
      status.textContent = 'Go! Line up 3 or more.';
      spawn();
      root.querySelector('[data-k="cycle"]').focus();
    });
    k.life.on(document, 'visibilitychange', () => {
      last = 0;
      if (state === 'falling') status.textContent = document.hidden ? 'Paused.' : 'Back in the game!';
    });

    // Gravity loop: pauses while the tab is hidden or the board is detached
    function frame(t) {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(100, t - last) : 0;
      last = t;
      if (document.hidden || !root.isConnected || state !== 'falling') return;
      acc += dt;
      const step = fast ? 45 : interval();
      while (acc >= step && state === 'falling') {
        acc -= step;
        if (fast) fastSteps++;
        tick(fast);
      }
    }
    raf = requestAnimationFrame(frame);
    k.life.add(() => cancelAnimationFrame(raf));
    draw();
  }

  /* =================== registry =================== */
  const MOUNTS = { rps: mountRps, quiz: mountQuiz, sea: mountSea, swap: mountSwap, drop: mountDrop };
  let uid = 0;

  return {
    games: [
      { id: 'rps', name: 'Rock Paper Scissors', emoji: '✊', blurb: 'Best of three. Read their mind.', mode: 'vs' },
      { id: 'quiz', name: 'How Well Do You Know Me?', emoji: '💭', blurb: 'Five questions about your match.', mode: 'vs' },
      { id: 'sea', name: 'Sea Battle', emoji: '⚓', blurb: 'Find and sink their three little boats.', mode: 'vs' },
      { id: 'swap', name: 'Sweet Swap', emoji: '🍫', blurb: 'Match 3 sweets in 20 moves.', mode: 'solo' },
      { id: 'drop', name: 'Heart Drop', emoji: '💗', blurb: 'Line up falling gems, diagonals count.', mode: 'solo' },
    ],

    mount(id, el, ctx = {}) {
      const run = MOUNTS[id];
      if (!run) throw new Error(`GAMES_PACK: unknown game "${id}"`);
      const life = lifecycle(), partner = ctx.partner || { name: 'Your match', archetype: 'sweet' };
      const voice = LINES[partner.archetype] || LINES.sweet;
      const k = {
        ctx, life, partner, uid: ++uid,
        name: partner.name || 'Your match',
        arch: partner.archetype,
        reduced: !!ctx.reducedMotion,
        over: false,
        anim: ms => (ctx.reducedMotion ? 0 : ms),
        buzz() { try { if (ctx.haptic) ctx.haptic(); } catch (e) { /* optional */ } },
        // Partner line by key; `chance` keeps the chatter from getting spammy
        say(key, vars = {}, chance = 1) {
          if (!ctx.say || !voice[key] || Math.random() > chance) return;
          ctx.say(fill(pick(voice[key]), vars));
        },
        // End the game once: lock input now, report after a short beat
        finish(result, delay = 0) {
          if (k.over) return;
          k.over = true;
          root.classList.add('gp-over');
          root.querySelectorAll('button').forEach(b => { b.disabled = true; });
          const report = () => { if (ctx.done) ctx.done(result); };
          if (delay) life.later(report, delay); else report();
        },
      };
      el.innerHTML = '';
      const root = document.createElement('div');
      root.className = `gp gp-game-${id}${k.reduced ? ' gp-still' : ''}`;
      el.appendChild(root);
      run(root, k);
      // Stops timers, listeners and the Heart Drop loop. A done() still pending after the
      // end-of-game beat is dropped too, so a forfeit during that beat can't double-report.
      return { destroy() { life.destroy(); } };
    },

    // Pure logic, exposed for tests
    _logic: {
      rpsPick, rpsOutcome, quizOptions, quizBuild, quizResult,
      seaPlace, seaFire, seaAi, seaAllSunk, SEA_N,
      swNew, swMatches, swSwap, swHasMove, swGravity, swStep, swResolve, swSparkles, SW_N,
      hdEmpty, hdFits, hdMatches, hdGravity, hdStep, hdResolve, hdSparkles, HD_W, HD_H,
    },
  };
})();
