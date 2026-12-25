// ZK Project · cabeçalho, rodapé, línguas, feed ao vivo, doações e imagens
(function () {
  const C = window.ZK || {};
  const T = window.ZK_TEXT || {};
  const LANGS = ['pt', 'en', 'fr', 'es', 'de'];
  const store = {
    get() { try { return localStorage.getItem('zk-lang'); } catch { return null; } },
    set(v) { try { localStorage.setItem('zk-lang', v); } catch { /* sem armazenamento */ } },
  };
  function pickLang() {
    const saved = store.get();
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.languages || [navigator.language || 'en']).map((l) => l.slice(0, 2).toLowerCase());
    return nav.find((l) => LANGS.includes(l)) || 'en';
  }
  let lang = pickLang();
  const t = (k) => (T[lang] && T[lang][k] != null ? T[lang][k] : (T.en && T.en[k]) || k);

  // ---------- modo de manutenção ----------
  // os Termos e a Privacidade ficam sempre visíveis, mesmo em manutenção
  const legal = ['terms', 'privacy'].includes(document.body.dataset.page);
  if (C.maintenance && !legal && !/[?&]preview/.test(location.search)) {
    lang = 'en'; // o aviso aparece sempre em inglês; não muda a língua guardada do visitante
    document.documentElement.lang = lang;
    document.title = 'ZK Project · ' + t('maint.h');
    const disc = C.discordServer ? `<div class="actions"><a class="btn btn-main" href="${C.discordServer}" target="_blank" rel="noopener">Discord</a></div>` : '';
    document.body.innerHTML = `<main class="wrap" style="min-height:90vh;display:grid;place-content:center">
      <p class="hud">ZK://MAINTENANCE</p><h1>${t('maint.h')}</h1><p class="lead">${t('maint.p')}</p>${disc}</main>`;
    return;
  }
  const page = document.body.dataset.page || '';
  // ---------- páginas escondidas ----------
  const preview = /[?&]preview/.test(location.search);
  // as abas escondidas nunca aparecem no menu; com ?preview ainda dá para abrir a página pelo endereço
  const hidden = new Set(C.hide || []);
  const FILE = { bot: 'moderation-bot.html', scripts: 'scripts.html', roadmap: 'roadmap.html', support: 'support.html' };
  if (hidden.has(page) && !preview) { location.replace('index.html'); return; }
  const hiddenFiles = [...hidden].map((k) => FILE[k]).filter(Boolean);
  const icon = {
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    panel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M9 4v16"/></svg>',
  };
  const mark = '<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M6 2h20l4 4v20l-4 4H6l-4-4V6z" fill="none" stroke="#6fe6cf" stroke-width="1.6"/><path d="M9 10h9l-9 12h9" fill="none" stroke="#e4eef4" stroke-width="2.2" stroke-linejoin="bevel"/><path d="M20 10v12M20 16l5-6M20 16l5 6" fill="none" stroke="#6fe6cf" stroke-width="2.2"/></svg>';

  // ---------- cabeçalho ----------
  const top = document.querySelector('[data-part="top"]');
  if (top) {
    const link = (href, key, id) => (hidden.has(id) ? '' : `<a href="${href}" data-t="${key}"${page === id ? ' aria-current="page"' : ''}></a>`);
    top.className = 'top';
    top.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html">${mark}<span>ZK Project</span></a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" data-t="nav.menu"></button>
      <nav class="nav" id="nav">
        ${link('moderation-bot.html', 'nav.bot', 'bot')}
        ${link('scripts.html', 'nav.scripts', 'scripts')}
        ${link('roadmap.html', 'nav.roadmap', 'roadmap')}
        ${link('support.html', 'nav.support', 'support')}
        ${C.store ? `<a href="${C.store}" target="_blank" rel="noopener" class="nav-store" data-t="nav.store"></a>` : ''}
      </nav>
      <label class="lang"><span class="sr" style="position:absolute;left:-9999px">Language</span>
        <select id="langSel">${LANGS.map((l) => `<option value="${l}">${l.toUpperCase()} · ${(T[l] || {})['lang.name'] || l}</option>`).join('')}</select>
      </label>
    </div>`;
    const btn = top.querySelector('.menu-btn');
    const nav = top.querySelector('.nav');
    btn.addEventListener('click', () => { const o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', String(o)); });
    const sel = top.querySelector('#langSel');
    sel.value = lang;
    // em ecrãs pequenos o seletor mostra só o código da língua
    const fit = () => sel.querySelectorAll('option').forEach((o) => { o.textContent = innerWidth < 820 ? o.value.toUpperCase() : `${o.value.toUpperCase()} · ${(T[o.value] || {})['lang.name'] || o.value}`; });
    fit(); addEventListener('resize', fit);
    sel.addEventListener('change', () => { lang = sel.value; store.set(lang); apply(); });
  }

  // ---------- rodapé ----------
  const foot = document.querySelector('[data-part="foot"]');
  if (foot) {
    foot.className = 'foot';
    const ext = (url, label, key) => (url ? `<li><a href="${url}" target="_blank" rel="noopener"${key ? ` data-t="${key}"` : ''}>${label || ''}</a></li>` : '');
    foot.innerHTML = `<div class="wrap">
      <div><a class="brand" href="index.html">${mark}<span>ZK Project</span></a><p class="small" style="margin-top:12px" data-t="foot.about"></p></div>
      <div><h4 data-t="foot.projects"></h4><ul>
        <li><a href="moderation-bot.html">ZK Moderation</a></li>
        <li><a href="scripts.html" data-t="nav.scripts"></a></li>
        ${ext(C.store, '', 'nav.store')}
        ${ext(C.botDashboard, '', 'foot.dash')}
      </ul></div>
      <div><h4 data-t="foot.community"></h4><ul>
        ${ext(C.discordServer, 'Discord')}${ext(C.github, 'GitHub')}
        <li><a href="roadmap.html" data-t="nav.roadmap"></a></li>
        <li><a href="support.html" data-t="nav.support"></a></li>
      </ul></div>
      <div><h4 data-t="foot.legal"></h4><ul>
        <li><a href="terms.html" data-t="foot.terms"></a></li>
        <li><a href="privacy.html" data-t="foot.privacy"></a></li>
      </ul></div>
    </div>
    <div class="wrap" style="display:block;margin-top:32px"><p class="small" data-t="foot.rights"></p></div>`;
  }

  // tira os links para as páginas escondidas (rodapé, página inicial…)
  if (hiddenFiles.length) {
    document.querySelectorAll('[data-hide-with]').forEach((el) => { if (hidden.has(el.dataset.hideWith)) el.remove(); });
    document.querySelectorAll('a[href]').forEach((a) => {
      if (!hiddenFiles.includes(a.getAttribute('href'))) return;
      const li = a.closest('li'); if (li && li.closest('.foot')) li.remove(); else if (!a.closest('[data-hide-with]')) a.remove();
    });
  }

  // ---------- links vindos do site-config.js ----------
  document.querySelectorAll('[data-link]').forEach((a) => {
    const url = C[a.dataset.link];
    if (url) { a.href = url; if (/^https?:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; } } else if (a.dataset.hideEmpty !== undefined) a.remove();
  });
  document.querySelectorAll('[data-if]').forEach((el) => { if (!C[el.dataset.if]) el.remove(); });
  document.querySelectorAll('[data-icon]').forEach((el) => el.insertAdjacentHTML('afterbegin', icon[el.dataset.icon] || ''));

  // ---------- doações ----------
  const give = document.getElementById('give');
  if (give) {
    const ways = [['paypal', 'PayPal'], ['revolut', 'Revolut'], ['kofi', 'Ko-fi']].filter(([k]) => C[k]);
    const wallets = (C.crypto || []).filter((w) => w.address && w.address.trim());
    let html = ways.map(([k, name]) => `<article class="give-way cut"><h3>${name}</h3><p data-t="${k}.p"></p>
      <a class="btn btn-main" href="${C[k]}" target="_blank" rel="noopener" data-t="${k}.btn"></a></article>`).join('');
    if (wallets.length) {
      html += `<article class="give-way cut" style="grid-column:1/-1"><h3 data-t="crypto.h"></h3><p data-t="crypto.p"></p><div class="crypto">
        ${wallets.map((w) => `<div class="wallet"><span class="wallet-name">${w.name}<span class="wallet-net">${w.network || ''}</span></span>
          <button class="copy" type="button" data-copy="${w.address.trim()}" data-t="copy"></button>
          <code class="wallet-addr">${w.address.trim()}</code></div>`).join('')}</div></article>`;
    }
    give.innerHTML = html || '<p class="muted" data-t="sup.none"></p>';
  }
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch {
      const r = document.createRange(); r.selectNodeContents(b.parentElement.querySelector('.wallet-addr'));
      const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy');
    }
    b.classList.add('done'); b.textContent = t('copied');
    setTimeout(() => { b.classList.remove('done'); b.textContent = t('copy'); }, 1800);
  });

  // contacto nos textos legais
  document.querySelectorAll('[data-contact]').forEach((el) => {
    el.innerHTML = C.contactEmail ? `<span data-t="legal.contact"></span> <a href="mailto:${C.contactEmail}">${C.contactEmail}</a>` : C.discordServer ? `<a href="${C.discordServer}" target="_blank" rel="noopener" data-t="legal.contactDiscord"></a>` : '<span data-t="legal.contactDiscord"></span>';
  });

  // ---------- imagens em grande ----------
  const lb = document.createElement('div');
  lb.className = 'lightbox'; lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  document.querySelectorAll('[data-zoom]').forEach((img) => img.addEventListener('click', () => { lb.querySelector('img').src = img.src; lb.querySelector('img').alt = img.alt; lb.classList.add('open'); }));
  lb.addEventListener('click', () => lb.classList.remove('open'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('open'); });

  // ---------- feed de moderação ao vivo ----------
  const feed = document.getElementById('feedList');
  const SCRIPT = [
    { who: 'feed.who', color: '#ff7fae', text: 'feed.scam', strike: true },
    { who: 'ZK Moderation', bot: true, card: 'feed.scamAct' },
    { who: 'ZK Moderation', bot: true, card: 'feed.raid', warn: true },
    { who: 'feed.who', color: '#f6c177', text: 'feed.spam', strike: true },
    { who: 'ZK Moderation', bot: true, card: 'feed.spamAct' },
    { who: 'ZK Moderation', bot: true, card: 'feed.ticket' },
    { who: 'ZK Moderation', bot: true, card: 'feed.welcome' },
  ];
  let step = 0;
  function feedItem(m, isNew) {
    const li = document.createElement('li');
    li.className = 'feed-item' + (isNew ? ' new' : '');
    const av = m.bot ? '<div class="avatar" style="background:#6fe6cf">ZK</div>' : `<div class="avatar" style="background:${m.color}">${t(m.who)[0]}</div>`;
    const now = new Date();
    const time = now.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' });
    li.innerHTML = `${av}<div><div class="feed-who">${m.bot ? m.who : `<span data-t="${m.who}">${t(m.who)}</span>`}${m.bot ? '<span class="tag">BOT</span>' : ''}<span class="feed-time">${time}</span></div>
      ${m.text ? `<div class="feed-text">${m.strike ? '<s>' : ''}<span data-t="${m.text}">${t(m.text)}</span>${m.strike ? '</s>' : ''}</div>` : ''}
      ${m.card ? `<div class="feed-card${m.warn ? ' warn' : ''}" data-t="${m.card}">${t(m.card)}</div>` : ''}</div>`;
    return li;
  }
  function feedTick() {
    const m = SCRIPT[step % SCRIPT.length]; step++;
    feed.append(feedItem(m, true));
    while (feed.children.length > 4) feed.firstElementChild.remove();
  }
  if (feed) {
    for (let i = 0; i < 3; i++) feedTick();
    feed.querySelectorAll('.new').forEach((n) => n.classList.remove('new'));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) setInterval(feedTick, 3200);
  }

  // ---------- aplicar a língua ----------
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach((el) => { el.innerHTML = t(el.dataset.t); });
    document.querySelectorAll('[data-t-alt]').forEach((el) => { el.alt = t(el.dataset.tAlt); });
    document.querySelectorAll('[data-t-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.tAria)); });
    if (document.body.dataset.title) document.title = t(document.body.dataset.title);
    // textos longos (termos e privacidade): um <article data-doc> por língua; se faltar, mostra o inglês
    const docs = document.querySelectorAll('[data-doc]');
    if (docs.length) {
      const show = [...docs].some((d) => d.dataset.doc === lang) ? lang : 'en';
      docs.forEach((d) => { d.hidden = d.dataset.doc !== show; });
      const note = document.getElementById('docNote');
      if (note) { const n = show === lang ? '' : t('legal.onlyEnPt'); note.textContent = n; note.hidden = !n; }
    }
  }
  apply();
})();
