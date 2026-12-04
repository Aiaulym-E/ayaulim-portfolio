(() => {
  const LANGS = ['kz', 'ru', 'en', 'zh'];
  const STORAGE_KEY = 'site-lang';
  const DEFAULT_LANG = 'kz';
  const localeCache = {};
  const state = { lang: readLanguage(), locale: null, english: null, activeProject: null, sound: false, lastFocus: null };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function readLanguage() {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get('lang');
      if (LANGS.includes(fromUrl)) return fromUrl;
    } catch (_) {}
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return LANGS.includes(value) ? value : DEFAULT_LANG;
    } catch (_) {
      return DEFAULT_LANG;
    }
  }

  async function loadLocale(lang) {
    if (localeCache[lang]) return localeCache[lang];
    const response = await fetch(`locales/${lang}.json`, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Unable to load ${lang}`);
    localeCache[lang] = await response.json();
    return localeCache[lang];
  }

  function get(object, path) {
    return path.split('.').reduce((value, key) => value == null ? undefined : value[key], object);
  }

  function text(path, ...args) {
    let value = get(state.locale, path);
    if (value === undefined) value = get(state.english, path);
    for (const arg of args) value = value == null ? undefined : value[arg];
    return typeof value === 'string' ? value : '';
  }

  function data(path) {
    const value = get(state.locale, path);
    return value === undefined ? get(state.english, path) : value;
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
  }

  function icon(type) {
    const paths = {
      medal: '<circle cx="12" cy="14.5" r="4.5"/><path d="m12 12.7.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3.9-1.8Z" stroke-width="1.4"/><path d="M8.5 3.5h7L14 9h-4L8.5 3.5Z"/>',
      heart: '<path d="M12 8.8S9.4 7.2 9.4 5.5c0-1 .8-1.7 1.7-1.7.6 0 1 .3 1 .3s.4-.3 1-.3c.9 0 1.7.7 1.7 1.7 0 1.7-2.8 3.3-2.8 3.3Z"/><path d="M4 14.5h3.5c1.4 0 2.5 1.1 2.5 2.5h4.5a1.5 1.5 0 0 1 0 3H9"/><path d="M14.5 17h3a2.5 2.5 0 0 0 2.5-2.5"/>',
      dance: '<circle cx="9" cy="4.5" r="1.8"/><path d="M9 6.5v6l-3 7M9 12.5l3.5-2.5L16 12l4-1.5M9 8.5c2 .5 4 .3 5.5-.7"/>',
      ticket: '<path d="M3.5 9V7A1.5 1.5 0 0 1 5 5.5h14A1.5 1.5 0 0 1 20.5 7v2a2.5 2.5 0 0 0 0 6v2a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17v-2a2.5 2.5 0 0 0 0-6Z"/><path d="M14 5.5v13" stroke-dasharray="2 2.4"/>',
      quiz: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" stroke-width="2.1"/>',
      books: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z"/><path d="M8 8.5h1M15 8.5h1"/>',
      films: '<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9h17M3.5 15h17M8 4.5v15M16 4.5v15"/>',
      painting: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-.9 2-1.8 0-1.3-1.2-1.7-1.2-2.7 0-.8.7-1.5 1.7-1.5H16a4.5 4.5 0 0 0 4.5-4.5C20.5 6 16.7 3.5 12 3.5Z"/><circle cx="8" cy="10" r="1.1"/><circle cx="12" cy="7.5" r="1.1"/><circle cx="16" cy="10" r="1.1"/>',
      yoga: '<circle cx="12" cy="5" r="2"/><path d="M12 7.5v5M5.5 10.5 12 12l6.5-1.5M12 12.5 7 19M12 12.5 17 19"/>',
      climbing: '<path d="M5 20 10.5 7.5a2 2 0 0 1 3.6-.2L19 20M8 14h8"/><circle cx="15" cy="5" r="1.6"/>',
      swimming: '<circle cx="16.5" cy="7" r="2.2"/><path d="M3 16c1.8-1.6 3.7-1.6 5.5 0 1.8 1.6 3.7 1.6 5.5 0 1.8-1.6 3.7-1.6 5.5 0M5 20c1.8-1.6 3.7-1.6 5.5 0 1.8 1.6 3.7 1.6 5.5 0 1.1-1 2.3-1.4 3.5-1"/>'
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[type] || paths.medal}</svg>`;
  }

  function setTranslations() {
    document.documentElement.lang = ({ kz: 'kk', ru: 'ru', en: 'en', zh: 'zh' })[state.lang];
    document.title = text('meta.title');
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = text('meta.description');
    document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = text(element.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach((element) => { element.setAttribute('aria-label', text(element.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-alt]').forEach((element) => { element.alt = text(element.dataset.i18nAlt); });
    document.querySelectorAll('[data-lang]').forEach((button) => { button.classList.toggle('is-active', button.dataset.lang === state.lang); button.setAttribute('aria-pressed', String(button.dataset.lang === state.lang)); });
    updateSoundButton();
  }

  function updateSoundButton() {
    const button = document.getElementById('sound-toggle');
    if (!button) return;
    button.textContent = text(state.sound ? 'ui.soundOn' : 'ui.soundOff');
    button.setAttribute('aria-pressed', String(state.sound));
  }

  function initPaint() {
    const canvas = document.getElementById('paint-canvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    let drawing = false, last = null, hue = 180;
    function size() { const r = window.devicePixelRatio || 1; canvas.width = Math.floor(canvas.clientWidth * r); canvas.height = Math.floor(220 * r); ctx.setTransform(r, 0, 0, r, 0, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
    function pos(e) { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
    canvas.addEventListener('pointerdown', (e) => { drawing = true; last = pos(e); canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => { if (!drawing) return; const p = pos(e); hue = (hue + 2) % 360; ctx.strokeStyle = `hsl(${hue} 100% 65%)`; ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 12; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; });
    ['pointerup', 'pointercancel'].forEach((n) => canvas.addEventListener(n, () => { drawing = false; }));
    document.getElementById('paint-clear').addEventListener('click', () => ctx.clearRect(0, 0, canvas.width, canvas.height));
    size(); let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(size, 200); });
  }

  function renderEducation() {
    const list = document.getElementById('education-list');
    const items = data('education.items') || [];
    list.innerHTML = items.map((item, index) => `<li class="reveal is-visible"><span class="quest-node ${escapeHTML(item.status)}" aria-hidden="true"><span>${String(index + 1).padStart(2, '0')}</span></span><div class="quest-copy"><div class="quest-status">${escapeHTML(text(`ui.${item.status}`))}</div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.detail)}${item.place ? ` · ${escapeHTML(item.place)}` : ''}</p></div><span class="quest-xp">+${(index + 1) * 25} XP</span></li>`).join('');
  }

  function renderAchievements() {
    const grid = document.getElementById('achievement-grid');
    const items = data('achievements.items') || [];
    const icons = { regionalPhysics: 'medal', regionalMath: 'medal', districtPhysics: 'medal', marathon: 'heart', dance: 'dance' };
    const colors = { '1st': 'cyan', '2nd': 'pink', '3rd': 'violet', volunteer: 'green', participant: 'orange', score: 'green' };
    grid.innerHTML = items.map((item, index) => `<article class="achievement-card glass-card ${colors[item.place] || 'cyan'} reveal is-visible" style="transition-delay:${(index % 4) * 45}ms"><div class="achievement-top">${icon(icons[item.event])}<span>${item.year}</span></div><strong>${escapeHTML(text('achievements.labels', item.place))}</strong><p>${escapeHTML(text('achievements.events', item.event))}</p><span class="achievement-seal" aria-hidden="true">✦</span></article>`).join('');
  }

  function renderProjects() {
    const grid = document.getElementById('project-grid');
    const projects = [{ key: 'tickets', icon: 'ticket', color: 'cyan' }, { key: 'quiz', icon: 'quiz', color: 'pink' }];
    grid.innerHTML = projects.map((project, index) => `<button type="button" class="project-card glass-card ${project.color} reveal is-visible" data-project="${project.key}" aria-label="${escapeHTML(text('ui.openProject'))}"><span class="project-number">0${index + 1}</span>${icon(project.icon)}<span class="quest-status">${escapeHTML(text(`projects.items.${project.key}.type`))}</span><h3>${escapeHTML(text(`projects.items.${project.key}.title`))}</h3><p>${escapeHTML(text(`projects.items.${project.key}.short`))}</p><span class="open-arrow" aria-hidden="true">↗</span></button>`).join('');
    grid.querySelectorAll('[data-project]').forEach((button) => button.addEventListener('click', () => openProject(button.dataset.project)));
  }

  function renderInterests() {
    const grid = document.getElementById('interest-grid');
    const keys = ['books', 'films', 'painting', 'yoga', 'climbing', 'swimming'];
    grid.innerHTML = keys.map((key, index) => `<div class="interest-orb glass-card reveal is-visible" style="transition-delay:${index * 45}ms"><span class="orb-index">0${index + 1}</span>${icon(key)}<span>${escapeHTML(text(`interests.items.${key}`))}</span></div>`).join('');
  }

  function renderPlans() {
    const tree = document.getElementById('skill-tree');
    const keys = ['short', 'medium', 'long'];
    const cards = keys.map((key) => {
      const plan = data('plans.' + key);
      return '<article class="skill-node node-' + key + ' glass-card reveal is-visible">' +
        '<div class="skill-node-head"><span class="node-dot"></span><span>' + escapeHTML(plan.label) + '</span></div>' +
        '<h3>' + escapeHTML(plan.title) + '</h3><ul>' +
        plan.items.map((item) => '<li><span aria-hidden="true">+</span>' + escapeHTML(item) + '</li>').join('') +
        '</ul></article>';
    }).join('');
    tree.innerHTML = '<div class="tree-path" aria-hidden="true"></div>' + cards;
  }

  function renderExperience() {
    const grid = document.getElementById('exp-grid');
    const items = data('experience.items') || [];
    grid.innerHTML = items.map((item) => '<article class="win reveal is-visible"><div class="win-bar"><span>' + escapeHTML(text('experience.types', item.type)) + '</span><i aria-hidden="true">_ □ ✕</i></div><div class="win-body"><h3>' + escapeHTML(item.title) + '</h3><p class="win-org">' + escapeHTML(item.org) + (item.year ? ' · ' + escapeHTML(item.year) : '') + '</p><p>' + escapeHTML(item.detail) + '</p>' + (item.tags ? '<div class="tag-row">' + item.tags.map((tag) => '<span>' + escapeHTML(tag) + '</span>').join('') + '</div>' : '') + '</div></article>').join('');
  }

  function renderSkills() {
    const board = document.getElementById('skill-board');
    const items = data('skills.items') || [];
    board.innerHTML = items.map((item) => {
      const level = Math.max(0, Math.min(100, Number(item.level) || 0));
      return '<div class="skill-row glass-card reveal is-visible"><div class="skill-top"><strong>' + escapeHTML(item.name) + '</strong><span>' + level + '%</span></div><div class="bar" role="progressbar" aria-label="' + escapeHTML(item.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + level + '"><span style="width:' + level + '%"></span></div><p>' + escapeHTML(item.note) + '</p></div>';
    }).join('');
  }

  function renderShelf() {
    [['book-grid', 'shelf.books', 'books'], ['film-grid', 'shelf.films', 'films']].forEach(([id, path, ic]) => {
      document.getElementById(id).innerHTML = (data(path) || []).map((item) => '<div class="shelf-card glass-card reveal is-visible">' + icon(ic) + '<strong>' + escapeHTML(item.title) + '</strong><span>' + escapeHTML(item.by) + '</span></div>').join('');
    });
  }

  const game = { score: 0, time: 20, best: 0, active: -1, run: null, tick: null };

  function printCmd(index) {
    const cmds = data('terminal.cmds') || [];
    if (!cmds[index]) return;
    state.cmd = index;
    document.getElementById('term-out').textContent = '> ' + cmds[index].cmd + '\n' + cmds[index].out;
  }

  function renderTerminal() {
    const cmds = data('terminal.cmds') || [];
    document.getElementById('term-btns').innerHTML = cmds.map((c, i) => '<button type="button" class="px-btn sm" data-cmd="' + i + '">' + escapeHTML(c.cmd) + '</button>').join('');
    printCmd(state.cmd || 0);
    document.querySelectorAll('.gcell').forEach((cell, i) => { cell.setAttribute('aria-label', text('terminal.cell') + ' ' + (i + 1)); });
  }

  function setCell(index) {
    document.querySelectorAll('.gcell').forEach((cell, n) => { cell.classList.toggle('on', n === index); cell.textContent = n === index ? '🐞' : ''; });
    game.active = index;
  }

  function endGame() {
    clearInterval(game.run); clearInterval(game.tick); game.run = null; setCell(-1);
    game.best = Math.max(game.best, game.score);
    document.getElementById('g-best').textContent = game.best;
    document.getElementById('g-msg').textContent = text('terminal.over') + ' ' + game.score;
  }

  function startGame() {
    clearInterval(game.run); clearInterval(game.tick);
    game.score = 0; game.time = 20;
    document.getElementById('g-score').textContent = '0';
    document.getElementById('g-time').textContent = '20';
    document.getElementById('g-msg').textContent = '';
    game.run = setInterval(() => { let n; do { n = Math.floor(Math.random() * 9); } while (n === game.active); setCell(n); }, 700);
    game.tick = setInterval(() => { game.time -= 1; document.getElementById('g-time').textContent = game.time; if (game.time <= 0) endGame(); }, 1000);
  }

  function initTerminal() {
    const grid = document.getElementById('g-grid');
    grid.addEventListener('click', (event) => {
      const cell = event.target.closest('.gcell');
      if (!cell || !game.run) return;
      if ([...grid.children].indexOf(cell) === game.active) { game.score += 1; document.getElementById('g-score').textContent = game.score; setCell(-1); }
    });
    document.getElementById('g-start').addEventListener('click', startGame);
    document.getElementById('term-btns').addEventListener('click', (event) => { const b = event.target.closest('[data-cmd]'); if (b) printCmd(Number(b.dataset.cmd)); });
  }

  function openWelcome() {
    const welcome = document.getElementById('welcome');
    welcome.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('go-home').focus();
  }

  function initWelcome() {
    const welcome = document.getElementById('welcome');
    let seen = false;
    try { seen = window.sessionStorage.getItem('welcome-seen') === '1'; } catch (_) {}
    if (seen) return;
    openWelcome();
  }

  function closeWelcome(target) {
    const welcome = document.getElementById('welcome');
    if (welcome.hidden) return;
    welcome.hidden = true;
    document.body.style.overflow = '';
    try { window.sessionStorage.setItem('welcome-seen', '1'); } catch (_) {}
    if (target) { const el = document.getElementById(target); if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); }
  }

  function renderContact() {
    const email = text('contact.email');
    const emailLink = document.getElementById('email-link');
    const sendLink = document.getElementById('send-email');
    emailLink.textContent = email;
    emailLink.href = `mailto:${email}`;
    sendLink.href = `mailto:${email}`;
  }

  function render() {
    setTranslations();
    renderEducation();
    renderAchievements();
    renderProjects();
    renderInterests();
    renderPlans();
    renderContact();
    renderExperience();
    renderSkills();
    renderShelf();
    renderTerminal();
    document.getElementById('ground-marq').textContent = (text('nav.about') + ' ★ ').repeat(14);
    document.querySelector('.holo-name').classList.remove('language-change');
    requestAnimationFrame(() => document.querySelector('.holo-name').classList.add('language-change'));
  }

  async function switchLanguage(lang) {
    if (!LANGS.includes(lang) || lang === state.lang) return;
    try {
      state.locale = await loadLocale(lang);
      state.lang = lang;
      try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
      render();
      try { const u = new URL(window.location.href); u.searchParams.set('lang', lang); window.history.replaceState(null, '', u); } catch (_) {}
      playClickSound();
    } catch (_) {
      state.locale = state.english;
      render();
    }
  }

  function playClickSound() {
    if (!state.sound) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(520, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(760, context.currentTime + .08);
    gain.gain.setValueAtTime(.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.035, context.currentTime + .01);
    gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + .11);
    oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); oscillator.stop(context.currentTime + .12);
    oscillator.addEventListener('ended', () => context.close());
  }

  function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    document.querySelector('.hud-links')?.classList.remove('is-open');
    document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
    playClickSound();
  }

  function openProject(project) {
    state.activeProject = project;
    state.lastFocus = document.activeElement;
    document.getElementById('modal-icon').innerHTML = icon(project === 'tickets' ? 'ticket' : 'quiz');
    document.getElementById('modal-type').textContent = text(`projects.items.${project}.type`);
    document.getElementById('modal-title').textContent = text(`projects.items.${project}.title`);
    document.getElementById('modal-description').textContent = text(`projects.items.${project}.description`);
    document.getElementById('modal-tags').innerHTML = data(`projects.items.${project}.tags`).map((tag) => `<span>${escapeHTML(tag)}</span>`).join('');
    document.getElementById('modal-email').href = `mailto:${text('contact.email')}?subject=${encodeURIComponent(text(`projects.items.${project}.title`))}`;
    document.getElementById('project-modal').hidden = false;
    document.getElementById('modal-close').focus();
    document.body.style.overflow = 'hidden';
    playClickSound();
  }

  function closeProject() {
    document.getElementById('project-modal').hidden = true;
    document.body.style.overflow = '';
    state.activeProject = null;
    if (state.lastFocus && state.lastFocus.focus) state.lastFocus.focus();
  }

  function bindInteractions() {
    document.querySelectorAll('[data-lang]').forEach((button) => button.addEventListener('click', () => switchLanguage(button.dataset.lang)));
    document.querySelectorAll('[data-scroll]').forEach((button) => button.addEventListener('click', () => scrollToSection(button.dataset.scroll)));
    document.querySelector('.menu-toggle').addEventListener('click', () => { const nav = document.querySelector('.hud-links'); const open = nav.classList.toggle('is-open'); document.querySelector('.menu-toggle').setAttribute('aria-expanded', String(open)); playClickSound(); });
    document.getElementById('modal-close').addEventListener('click', closeProject);
    document.getElementById('project-modal').addEventListener('click', (event) => { if (event.target.id === 'project-modal') closeProject(); });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') { closeProject(); closeWelcome(); }
      if (event.key !== 'Tab') return;
      ['project-modal', 'welcome'].forEach((id) => {
        const box = document.getElementById(id);
        if (box.hidden) return;
        const f = box.querySelectorAll('a[href],button'); const first = f[0], last = f[f.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });
    });
    document.getElementById('go-home').addEventListener('click', () => closeWelcome('top'));
    document.getElementById('meet-me').addEventListener('click', () => closeWelcome('about'));
    document.getElementById('show-welcome').addEventListener('click', openWelcome);
    initTerminal();
    document.getElementById('sound-toggle').addEventListener('click', () => { state.sound = !state.sound; updateSoundButton(); playClickSound(); });
    initPaint();
    document.getElementById('copy-email').addEventListener('click', async () => { const email = text('contact.email'); try { await navigator.clipboard.writeText(email); } catch (_) { const input = document.createElement('textarea'); input.value = email; input.style.position = 'fixed'; input.style.opacity = '0'; document.body.appendChild(input); input.select(); document.execCommand('copy'); input.remove(); } document.getElementById('copy-status').textContent = text('ui.emailCopied'); document.getElementById('copy-email').querySelector('span').textContent = text('ui.copied'); playClickSound(); window.setTimeout(() => { document.getElementById('copy-status').textContent = text('ui.contactHint'); document.getElementById('copy-email').querySelector('span').textContent = text('ui.copyEmail'); }, 1800); });
    const cursor = document.querySelector('.cursor-glow');
    if (cursor && !window.matchMedia('(pointer: coarse)').matches && !reducedMotion) window.addEventListener('pointermove', (event) => { cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`; }, { passive: true });
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }), { threshold: .14 });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  }

  async function start() {
    try {
      state.english = await loadLocale('en');
      try { state.locale = state.lang === 'en' ? state.english : await loadLocale(state.lang); } catch (_) { state.lang = 'en'; state.locale = state.english; }
      render();
      bindInteractions();
      initWelcome();
    } catch (_) {
      document.body.innerHTML = '<main style="padding:2rem;color:white;background:#0b0f19;min-height:100vh">Unable to load the portfolio files. Please reload the page.</main>';
    }
  }

  start();
})();
