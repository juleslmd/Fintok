/* FinTok — moteur de l'app. Le contenu du cours est dans content.js */
(() => {
  const C = window.COURSE;
  const $ = (s, r = document) => r.querySelector(s);
  const feed = $('#feed');

  /* ---------- Sauvegarde locale ---------- */
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem('fintok_' + k)); return v ?? d; } catch { return d; } };
  const save = (k, v) => localStorage.setItem('fintok_' + k, JSON.stringify(v));
  const S = {
    muted: load('muted', false),
    speed: load('speed', 1),
    likes: new Set(load('likes', [])),
    seen: new Set(load('seen', [])),
    missed: new Set(load('missed', [])),
    xp: load('xp', 0),
    streak: load('streak', { n: 0, day: null }),
  };
  const persist = () => {
    save('muted', S.muted); save('speed', S.speed); save('xp', S.xp); save('streak', S.streak);
    save('likes', [...S.likes]); save('seen', [...S.seen]); save('missed', [...S.missed]);
  };

  // série de jours
  (() => {
    const today = new Date().toDateString();
    const yest = new Date(Date.now() - 864e5).toDateString();
    if (S.streak.day !== today) {
      S.streak = { n: S.streak.day === yest ? S.streak.n + 1 : 1, day: today };
      persist();
    }
  })();

  const byId = Object.fromEntries(C.cards.map(c => [c.id, c]));
  const chapter = id => C.chapters.find(ch => ch.id === id) || { name: '', emoji: '📘' };

  /* ---------- UI générale ---------- */
  function updateStats(bump) {
    $('#xp').textContent = '⭐ ' + S.xp;
    $('#streak').textContent = '🔥 ' + S.streak.n;
    if (bump) { const el = $('#xp'); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }
  function addXp(n) { S.xp += n; persist(); updateStats(true); }
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1600);
  }
  function confetti() {
    const cols = ['#ff2d55', '#25f4ee', '#ffe600', '#3dff8a', '#fff'];
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('i');
      p.className = 'confetti';
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = cols[i % cols.length];
      p.style.animationDuration = 1 + Math.random() * 1.2 + 's';
      p.style.animationDelay = Math.random() * .3 + 's';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 2800);
    }
  }

  /* ---------- Voix (synthèse vocale de l'appareil, gratuite) ---------- */
  const hasTTS = 'speechSynthesis' in window;
  let voice = null;
  // voix « gadget » d'Apple à éviter (robotiques ou comiques)
  const NOVELTY = /eddy|flo\b|grand|reed|rocko|sandy|shelley|jacques|albert|bahh|bells|boing|bubbles|cellos|wobble|good news|bad news|jester|organ|superstar|trinoids|whisper|zarvox|fred|junior|kathy|ralph/i;
  const frVoices = () => hasTTS ? speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang)) : [];
  const vScore = v => (/premium/i.test(v.name) ? 40 : 0) + (/enhanced|amélior/i.test(v.name) ? 30 : 0)
    + (/natural|online|neural/i.test(v.name) ? 28 : 0) + (/siri/i.test(v.name) ? 15 : 0) + (/google/i.test(v.name) ? 12 : 0)
    + (/fr[-_]FR/i.test(v.lang) ? 5 : 0) + (/amélie|thomas|audrey|aurélie|marie|daniel|denise|henri|vivienne/i.test(v.name) ? 3 : 0)
    - (NOVELTY.test(v.name) ? 100 : 0);
  function pickVoice() {
    if (!hasTTS) return;
    const vs = frVoices();
    const chosen = load('voice', null);
    voice = (chosen && vs.find(v => v.name === chosen)) || vs.sort((a, b) => vScore(b) - vScore(a))[0] || null;
  }
  if (hasTTS) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  const toSpeech = window.FinSpeech.toSpeech;
  // Découpe en phrases courtes : pauses naturelles, et évite les coupures d'iOS sur les longs textes
  const chunks = t => (t.match(/[^.!?;:…]+[.!?;:…]*/g) || [t]).map(x => x.trim()).filter(x => /\w/.test(x));

  /* ---------- Voix naturelle FinTok (audio pré-généré avec Piper) ---------- */
  const NEURAL = '__fintok';
  // 0,1 s de vrai silence (sert à « déverrouiller » le son d'iOS au premier tap)
  const SILENT = (() => {
    const n = 2205, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
    const w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 22050, true); v.setUint32(28, 44100, true);
    v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
    let bin = ''; new Uint8Array(buf).forEach(x => (bin += String.fromCharCode(x)));
    return 'data:audio/wav;base64,' + btoa(bin);
  })();
  const AUD = { idx: null, el: new Audio(), poll: null, status: 'chargement…' };
  AUD.el.preload = 'auto'; AUD.el.setAttribute('playsinline', ''); AUD.el.setAttribute('webkit-playsinline', '');
  function setStatus(t) { AUD.status = t; const n = $('#audioStatus'); if (n) n.textContent = 'Voix FinTok : ' + t; }
  fetch('audio/index.json', { cache: 'no-cache' })
    .then(r => (r.ok ? r.json() : Promise.reject('index ' + r.status)))
    .then(j => { AUD.idx = j; setStatus('prête ✅'); renderVoices(); })
    .catch(e => setStatus('introuvable (' + e + ')'));
  const useNeural = () => !!AUD.idx && load('voice', NEURAL) === NEURAL;
  const clipFor = t => (useNeural() && AUD.idx[t]) || null;

  // durée d'une phrase (barre de progression, mode muet) : exacte si l'audio existe, sinon estimée
  const estimate = txt => {
    const c = clipFor(txt);
    return c ? ((c[2] - c[1]) * 1000 + 350) / S.speed : Math.max(2200, (txt.split(/\s+/).length * 380 + 400) / S.speed);
  };

  let speakTimer = null, speakTok = 0;
  function stopSpeech() {
    clearTimeout(speakTimer); clearInterval(AUD.poll); speakTok++;
    if (hasTTS) speechSynthesis.cancel();
    if (!AUD.el.paused) AUD.el.pause();
  }
  function speak(text, done) {
    stopSpeech();
    const tok = speakTok;
    let fired = false, mode = 'audio';
    const once = () => { if (!fired && tok === speakTok) { fired = true; clearTimeout(speakTimer); clearInterval(AUD.poll); done && done(); } };
    const clip = !S.muted && clipFor(text);
    if (!clip) return system();

    const [file, a, b] = clip, el = AUD.el;
    const alive = () => tok === speakTok && mode === 'audio';
    const fail = why => { if (alive()) { clearTimeout(speakTimer); setStatus('problème (' + why + ') · voix de l\'iPhone utilisée'); system(); } };
    speakTimer = setTimeout(() => fail('réseau trop lent'), 15000);
    new Promise((res, rej) => {
      if (el.dataset.f === file && el.readyState >= 1) return res();
      el.dataset.f = file;
      const ok = () => { el.removeEventListener('error', ko); res(); };
      const ko = () => { el.removeEventListener('loadedmetadata', ok); delete el.dataset.f; rej('fichier, code ' + (el.error ? el.error.code : '?')); };
      el.addEventListener('loadedmetadata', ok, { once: true });
      el.addEventListener('error', ko, { once: true });
      el.src = 'audio/' + file; el.load();
    })
      .then(() => new Promise(res => {
        // se placer au début de la phrase ; si cette partie du fichier n'est pas encore accessible, on attend qu'elle arrive
        const t = Math.max(0, a - 0.02);
        const reach = () => { const sk = el.seekable; if (sk.length && sk.end(sk.length - 1) >= t) el.currentTime = t; };
        const stop = () => { clearInterval(iv); el.removeEventListener('seeked', check); el.removeEventListener('progress', check); };
        const check = () => { if (!alive()) return stop(); if (Math.abs(el.currentTime - t) < 0.3) { stop(); res(); } else reach(); };
        el.addEventListener('seeked', check); el.addEventListener('progress', check);
        const iv = setInterval(check, 250);
        reach(); check();
      }))
      .then(() => {
        if (!alive()) return;
        el.defaultPlaybackRate = el.playbackRate = S.speed;
        return el.play().then(() => {
          if (!alive()) { el.pause(); return; }
          clearTimeout(speakTimer); setStatus('prête ✅');
          el.playbackRate = S.speed;
          speakTimer = setTimeout(once, ((b - a) * 1000 + 4000) / S.speed);
          AUD.poll = setInterval(() => {
            if (el.currentTime >= b + 0.08 || el.ended) { clearInterval(AUD.poll); el.pause(); once(); }
          }, 40);
        });
      })
      .catch(e => fail((e && e.name) || e));

    // Voix de l'appareil (secours, ou si l'utilisateur la choisit)
    function system() {
      mode = 'system';
      const said = toSpeech(text);
      if (S.muted || !hasTTS || !said) { speakTimer = setTimeout(once, estimate(text || '')); return; }
      const parts = chunks(said);
      let i = 0;
      const next = () => {
        if (tok !== speakTok) return;
        if (i >= parts.length) return once();
        const u = new SpeechSynthesisUtterance(parts[i++]);
        u.lang = (voice && voice.lang) || 'fr-FR'; if (voice) u.voice = voice;
        u.rate = S.speed; u.pitch = 1;
        u.onend = () => setTimeout(next, 120); u.onerror = () => setTimeout(next, 0);
        speechSynthesis.speak(u);
      };
      next();
      // filet de sécurité si iOS ne déclenche pas onend
      speakTimer = setTimeout(once, estimate(said) * 2.2 + 2500 + parts.length * 300);
    }
  }

  // Choix de la voix (dans le panneau Chapitres)
  function renderVoices() {
    const box = $('#voiceBox'); if (!box) return;
    const vs = frVoices().sort((a, b) => vScore(b) - vScore(a));
    const neural = useNeural();
    if (!vs.length && !AUD.idx) { box.innerHTML = '<small>Aucune voix française trouvée sur cet appareil.</small>'; return; }
    box.innerHTML = `<select id="voiceSel">${AUD.idx ? `<option value="${NEURAL}" ${neural ? 'selected' : ''}>✨ FinTok · voix naturelle</option>` : ''}${vs.map(v => `<option value="${v.name}" ${!neural && voice && v.name === voice.name ? 'selected' : ''}>${v.name}${NOVELTY.test(v.name) ? ' 🤪' : ''} · ${v.lang}</option>`).join('')}</select>
      <button id="voiceTest">▶︎ Tester</button>`;
    setStatus(AUD.status);
    $('#voiceSel').onchange = e => { save('voice', e.target.value); pickVoice(); speak('Salut ! Voici ma voix pour t\'expliquer la finance.'); };
    $('#voiceTest').onclick = () => speak('La VAN, c\'est la valeur actuelle nette : 1 250 € aujourd\'hui, à 5 %.');
  }

  /* ---------- Construction des cartes ---------- */
  let hue = 0;
  function shell(card, opts = {}) {
    const el = document.createElement('section');
    el.className = 'card ' + card.type + (card.story ? ' story' : '');
    el.dataset.id = card.id;
    el.style.setProperty('--h', (hue = (hue + 47) % 360));
    const ch = chapter(card.ch);
    el.innerHTML = `<div class="bg"></div>${card.date ? `<div class="ribbon"><b>📰 HISTOIRE VRAIE</b> · ${card.date}</div>` : ''}
      <div class="rail">
        <button class="like ${S.likes.has(card.id) ? 'liked' : ''}"><span class="ic">${S.likes.has(card.id) ? '❤️' : '🤍'}</span>Sauver</button>
        <button class="mute"><span class="ic">${S.muted ? '🔇' : '🔊'}</span>Son</button>
        <button class="speed"><span class="ic" style="font-size:17px;font-weight:900">${S.speed}x</span>Vitesse</button>
        <button class="chap"><span class="ic">📚</span>Chapitres</button>
      </div>
      <div class="meta"><div class="handle">${ch.emoji} ${ch.name}</div>
        <div class="caption">${opts.review ? '🔁 Révision · ' : ''}${card.title || card.story && 'Et toi ? 🤔' || card.type === 'quiz' && 'Quiz rapide ⚡' || card.type === 'flash' && 'Flashcard 🃏' || ''} ${(card.tags || []).map(t => '#' + t).join(' ')}</div></div>`;
    return el;
  }

  function buildVideo(card, opts) {
    const el = shell(card, opts);
    el.insertAdjacentHTML('beforeend', `
      <div class="segs">${card.scenes.map(() => '<div class="seg"><i></i></div>').join('')}</div>
      <div class="stage"></div>
      <div class="subs"></div>
      <div class="playicon">▶︎</div>
      <div class="endbox"><button class="replay">↻ Revoir</button><div class="swipe">⬆︎ Swipe pour la suite</div></div>`);
    const stage = $('.stage', el), subs = $('.subs', el), segs = [...el.querySelectorAll('.seg')];
    let i = 0, playing = false, token = 0;

    function render() {
      const sc = card.scenes[i];
      stage.innerHTML = sc.show || '';
      [...stage.children].forEach((c, k) => (c.style.animationDelay = k * 0.35 + 's'));
      stage.querySelectorAll('.formula .t, .list li').forEach((c, k) => (c.style.animationDelay = 0.3 + k * 0.28 + 's'));
      stage.querySelectorAll('.bars .b i').forEach((c, k) => (c.style.animationDelay = 0.3 + k * 0.25 + 's'));
      subs.innerHTML = `<span>${sc.say}</span>`;
      segs.forEach((s, k) => { s.className = 'seg' + (k < i ? ' done' : k === i ? ' on' : ''); });
      const cur = segs[i]; cur.style.setProperty('--d', estimate(sc.say) + 'ms');
      const bar = cur.firstElementChild; bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
    }
    function step() {
      const tok = ++token;
      if (i >= card.scenes.length) return finish();
      render();
      speak(card.scenes[i].say, () => { if (tok !== token || !playing) return; i++; step(); });
    }
    function finish() {
      playing = false;
      el.classList.add('ended');
      segs.forEach(s => (s.className = 'seg done'));
      if (!S.seen.has(card.id)) { S.seen.add(card.id); addXp(5); }
      persist();
    }
    const api = {
      activate() { el.classList.remove('ended', 'paused'); i = 0; playing = true; step(); },
      deactivate() { playing = false; token++; stopSpeech(); },
      toggle() {
        if (el.classList.contains('ended')) return;
        if (playing) { playing = false; token++; stopSpeech(); el.classList.add('paused'); }
        else { playing = true; el.classList.remove('paused'); step(); }
      },
    };
    $('.replay', el).onclick = e => { e.stopPropagation(); api.activate(); };
    return [el, api];
  }

  function buildFlash(card, opts) {
    const el = shell(card, opts);
    el.insertAdjacentHTML('beforeend', `
      <div class="flip"><div class="inner">
        <div class="face"><div class="lbl">🃏 Flashcard</div><div class="q">${card.front}</div><div class="hint">👆 Touche pour retourner</div></div>
        <div class="face back"><div class="lbl">✅ Réponse</div><div class="a">${card.back}</div></div>
      </div></div>
      <div class="fbtns"><button class="again">🔁 À revoir</button><button class="ok">😎 Je savais</button></div>`);
    const flip = $('.flip', el), btns = $('.fbtns', el);
    const api = {
      activate() { flip.classList.remove('on'); btns.classList.remove('show'); speak(card.sayFront || card.front.replace(/<[^>]+>/g, '')); },
      deactivate() { stopSpeech(); },
      toggle() {
        flip.classList.toggle('on');
        if (flip.classList.contains('on')) { btns.classList.add('show'); speak(card.sayBack || card.back.replace(/<[^>]+>/g, '')); }
      },
    };
    $('.ok', el).onclick = e => {
      e.stopPropagation(); S.missed.delete(card.id);
      if (!S.seen.has(card.id)) { S.seen.add(card.id); addXp(5); }
      persist(); toast('Bien vu 😎 +5'); next(el);
    };
    $('.again', el).onclick = e => {
      e.stopPropagation(); S.missed.add(card.id); S.seen.add(card.id); persist();
      requeue(card, el); toast('On la revoit bientôt 🔁'); next(el);
    };
    return [el, api];
  }

  function buildQuiz(card, opts) {
    const el = shell(card, opts);
    el.insertAdjacentHTML('beforeend', `
      <div class="quiz">
        <span class="badge ${opts.review ? 'rev' : ''}">${opts.review ? '🔁 Tu l\'avais ratée' : '⚡ Quiz rapide'}</span>
        <div class="timer"><i></i></div>
        <div class="qt">${card.q}</div>
        ${card.options.map((o, k) => `<button class="opt" data-k="${k}">${String.fromCharCode(65 + k)}. ${o}</button>`).join('')}
        <div class="explain">${card.explain || ''}</div>
      </div>`);
    let done = false;
    const timer = $('.timer i', el);
    const api = {
      activate() { if (!done) { timer.classList.remove('run'); void timer.offsetWidth; timer.classList.add('run'); speak(card.sayQ || card.q.replace(/<[^>]+>/g, '')); } },
      deactivate() { stopSpeech(); },
      toggle() {},
    };
    el.querySelectorAll('.opt').forEach(b => (b.onclick = e => {
      e.stopPropagation(); if (done) return; done = true;
      timer.style.animationPlayState = 'paused';
      const k = +b.dataset.k, ok = k === card.answer;
      el.querySelectorAll('.opt').forEach((o, j) => o.classList.add(j === card.answer ? 'good' : j === k ? 'bad' : 'dim'));
      $('.explain', el).classList.add('show');
      S.seen.add(card.id);
      const plain = (card.explain || '').replace(/<[^>]+>/g, '');
      if (ok) { S.missed.delete(card.id); addXp(10); confetti(); toast('Correct ! +10 ⭐'); speak('Bien joué ! ' + plain); }
      else { S.missed.add(card.id); requeue(card, el); toast('Raté… elle reviendra 🔁'); speak('Pas tout à fait. ' + plain); }
      persist();
    }));
    return [el, api];
  }

  const builders = { video: buildVideo, flash: buildFlash, quiz: buildQuiz };
  const apis = new WeakMap();
  const observer = new IntersectionObserver(onIntersect, { root: feed, threshold: 0.6 });

  function make(card, opts = {}) {
    const [el, api] = builders[card.type](card, opts);
    apis.set(el, api);
    wire(el, card);
    observer.observe(el);
    return el;
  }

  // remet une carte ratée un peu plus loin dans le fil
  function requeue(card, fromEl) {
    let target = fromEl;
    for (let k = 0; k < 4 && target.nextElementSibling; k++) target = target.nextElementSibling;
    target.after(make(card, { review: true }));
  }
  function next(el) { const n = el.nextElementSibling; if (n) setTimeout(() => n.scrollIntoView({ behavior: 'smooth' }), 500); }

  /* ---------- Interactions communes ---------- */
  function wire(el, card) {
    const likeBtn = $('.like', el);
    const setLike = on => {
      on ? S.likes.add(card.id) : S.likes.delete(card.id); persist();
      document.querySelectorAll(`.card[data-id="${card.id}"] .like`).forEach(b => {
        b.classList.toggle('liked', on); b.firstElementChild.textContent = on ? '❤️' : '🤍';
      });
    };
    likeBtn.onclick = e => { e.stopPropagation(); const on = !S.likes.has(card.id); setLike(on); toast(on ? 'Ajouté aux favoris ❤️' : 'Retiré des favoris'); };
    $('.mute', el).onclick = e => {
      e.stopPropagation(); S.muted = !S.muted; persist();
      document.querySelectorAll('.mute .ic').forEach(i => (i.textContent = S.muted ? '🔇' : '🔊'));
      toast(S.muted ? 'Son coupé — sous-titres activés' : 'Son activé 🔊');
      const a = current && apis.get(current); if (a) { a.deactivate(); a.activate(); }
    };
    $('.speed', el).onclick = e => {
      e.stopPropagation(); S.speed = S.speed === 1 ? 1.25 : S.speed === 1.25 ? 1.5 : 1; persist();
      document.querySelectorAll('.speed .ic').forEach(i => (i.textContent = S.speed + 'x'));
      toast('Vitesse ' + S.speed + 'x');
    };
    $('.chap', el).onclick = e => { e.stopPropagation(); openChapters(); };

    // simple tap = pause/retourner ; double tap = like (comme TikTok)
    let lastTap = 0, tapT;
    el.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      const now = Date.now();
      if (now - lastTap < 280) {
        clearTimeout(tapT); lastTap = 0;
        if (!S.likes.has(card.id)) setLike(true);
        const h = document.createElement('div'); h.className = 'burst'; h.textContent = '❤️';
        h.style.left = e.clientX + 'px'; h.style.top = e.clientY + 'px';
        document.body.appendChild(h); setTimeout(() => h.remove(), 800);
        return;
      }
      lastTap = now;
      tapT = setTimeout(() => apis.get(el).toggle(), 280);
    });
  }

  let current = null, started = false;
  function onIntersect(entries) {
    if (!started) return;
    entries.forEach(en => {
      if (en.isIntersecting && en.target !== current) {
        if (current) { apis.get(current).deactivate(); current.classList.remove('active'); }
        current = en.target; current.classList.add('active');
        apis.get(current).activate();
      }
    });
  }

  /* ---------- Fil ---------- */
  function buildFeed() {
    // on commence là où on s'était arrêté, et les cartes ratées reviennent en révision
    const missed = C.cards.filter(c => S.missed.has(c.id));
    let startIdx = C.cards.findIndex(c => !c.story && !S.seen.has(c.id));
    if (startIdx < 0) startIdx = 0;
    let order = [...C.cards.slice(startIdx), ...C.cards.slice(0, startIdx)];
    // histoires vraies pas encore vues mais situées avant le point de reprise : on les glisse dans les premières cartes
    const late = [...new Set(C.cards.slice(0, startIdx).filter(c => c.story && !S.seen.has(c.id)).map(c => c.story))];
    if (late.length) {
      const groups = late.map(k => order.filter(c => c.story === k));
      order = order.filter(c => !late.includes(c.story));
      groups.forEach((g, k) => order.splice(Math.min(order.length, 3 + k * 8), 0, ...g));
    }
    order.forEach((c, k) => {
      feed.appendChild(make(c));
      if (k % 4 === 3 && missed.length) feed.appendChild(make(missed.shift(), { review: true }));
    });
    missed.forEach(c => feed.appendChild(make(c, { review: true })));
  }

  /* ---------- Panneaux ---------- */
  function openChapters() {
    renderVoices();
    const list = $('#chapList');
    list.innerHTML = C.chapters.map(ch => {
      const cs = C.cards.filter(c => c.ch === ch.id);
      const pct = cs.length ? Math.round(cs.filter(c => S.seen.has(c.id)).length / cs.length * 100) : 0;
      return `<button class="item" data-ch="${ch.id}"><span class="ico">${ch.emoji}</span><div style="flex:1">${ch.name}
        <small>${cs.length} cartes · ${pct}% vu</small><div class="pbar"><i style="width:${pct}%"></i></div></div></button>`;
    }).join('');
    list.querySelectorAll('.item').forEach(b => (b.onclick = () => {
      $('#chapters').classList.add('hidden');
      const first = C.cards.find(c => c.ch === b.dataset.ch);
      const el = first && feed.querySelector(`.card[data-id="${first.id}"]`);
      el && el.scrollIntoView();
    }));
    $('#chapters').classList.remove('hidden');
  }
  $('[data-close="chapters"]').onclick = () => { stopSpeech(); $('#chapters').classList.add('hidden'); if (current && started) { const a = apis.get(current); a.deactivate(); a.activate(); } };

  function showTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    const favs = $('#favs');
    if (tab === 'favs') {
      if (current) apis.get(current).deactivate();
      const items = [...S.likes].map(id => byId[id]).filter(Boolean);
      $('#favList').innerHTML = items.length ? items.map(c => `<button class="item" data-id="${c.id}">
        <span class="ico">${c.type === 'video' ? '🎬' : c.type === 'flash' ? '🃏' : '⚡'}</span>
        <div>${(c.title || c.front || c.q).replace(/<[^>]+>/g, '')}<small>${chapter(c.ch).name}</small></div></button>`).join('')
        : '<p class="empty">Aucun favori pour l\'instant.<br>Touche 🤍 ou double-tape une vidéo pour la sauver.</p>';
      $('#favList').querySelectorAll('.item').forEach(b => (b.onclick = () => {
        const el = feed.querySelector(`.card[data-id="${b.dataset.id}"]`);
        showTab('feed'); if (el) { el.scrollIntoView(); if (el === current) apis.get(el).activate(); }
      }));
      favs.classList.remove('hidden');
    } else {
      favs.classList.add('hidden');
      if (current) apis.get(current).activate();
    }
  }
  document.querySelectorAll('.tab').forEach(t => (t.onclick = () => showTab(t.dataset.tab)));

  /* ---------- Démarrage ---------- */
  $('#courseTitle').textContent = C.title;
  updateStats();
  buildFeed();
  $('#startBtn').onclick = () => {
    // iOS : la voix doit être lancée une première fois par un geste de l'utilisateur
    if (hasTTS) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); pickVoice(); }
    AUD.el.src = SILENT; AUD.el.play().catch(() => {}); delete AUD.el.dataset.f;
    $('#splash').classList.add('gone');
    started = true;
    current = feed.firstElementChild; current.classList.add('active');
    setTimeout(() => apis.get(current).activate(), 300);
  };

  // arrêter la voix si l'app passe en arrière-plan
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && current) { const a = apis.get(current); a.deactivate(); current.classList.add('paused'); }
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
