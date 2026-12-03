(() => {
  'use strict';

  const PRODUCTS = [
    {id:'p01',name:'Aurora Curved Sofa',collection:'Aurora',meta:'Olive fabric · 3-seat',price:239,moq:20,tags:['curved'],badge:'bestseller',
      desc:'Our signature curve — a continuous back that wraps the seat, a fully removable cover and a seat you can sink into. The piece that built our European order book.',
      dims:'248 × 98 × 72 cm',frame:'Kiln-dried hardwood, corner-blocked',fill:'38D foam with latex wrap',fabric:'Olive fabric, removable',ctn:'1 pc · 2.1 m³'},
    {id:'p02',name:'Aurora Sofa — Forest',collection:'Aurora',meta:'Forest chenille · 3-seat',price:199,moq:20,tags:['curved'],badge:'',
      desc:'A denser chenille with vintage drape and a slightly firmer seat. Same Aurora geometry, a more traditional hand.',
      dims:'240 × 95 × 70 cm',frame:'Kiln-dried hardwood, corner-blocked',fill:'35D foam + latex wrap',fabric:'Forest chenille, removable',ctn:'1 pc · 2.0 m³'},
    {id:'p03',name:'Cloud Puff Sofa',collection:'Cloud',meta:'Cream bouclé · 3-seat',price:239,moq:20,tags:['boucle'],badge:'new',
      desc:'Pillowy volumes in cream bouclé with a low, lounge-height seat. A boutique-hotel favourite in compact rooms.',
      dims:'220 × 100 × 68 cm',frame:'Plywood + hardwood, corner-blocked',fill:'High-resilience foam, feather topper',fabric:'Cream bouclé, removable',ctn:'1 pc · 1.9 m³'},
    {id:'p04',name:'Aurora Grand',collection:'Aurora',meta:'Deep olive · 4-seat',price:269,moq:20,tags:['curved'],badge:'',
      desc:'A 3-metre interpretation of the Aurora curve for lobbies and open-plan living. Available with a matching ottoman.',
      dims:'300 × 105 × 72 cm',frame:'Kiln-dried hardwood, corner-blocked',fill:'38D foam + latex wrap',fabric:'Deep olive fabric',ctn:'2 pc · 3.4 m³'},
    {id:'p05',name:'Arc Bouclé Sofa — Ivory',collection:'Cloud',meta:'Ivory bouclé · 3-seat',price:259,moq:20,tags:['boucle'],badge:'',
      desc:'A softer arc with a tighter seat and a slim plinth base. Built to photograph well and wear evenly.',
      dims:'236 × 96 × 70 cm',frame:'Hardwood + ply, corner-blocked',fill:'36D foam, wrapped',fabric:'Ivory bouclé, removable',ctn:'1 pc · 2.0 m³'},
    {id:'p06',name:'Aurora Velvet Two-Seat',collection:'Aurora',meta:'Crushed olive velvet · 2-seat',price:109,moq:10,tags:['curved'],badge:'low',
      desc:'A compact 1.76 m two-seater in crushed olive velvet for apartments, dressing rooms and hotel suites. Lowest entry MOQ in the range.',
      dims:'176 × 88 × 70 cm',frame:'Hardwood + ply, corner-blocked',fill:'35D foam, wrapped',fabric:'Olive crushed velvet, removable',ctn:'1 pc · 1.5 m³'},
    {id:'p07',name:'Arc Bouclé Sofa — Oat',collection:'Cloud',meta:'Oat bouclé · 3-seat',price:235,moq:20,tags:['boucle'],badge:'',
      desc:'The Arc in a warm oat tone that hides everyday marks. Same frame, same removable cover system.',
      dims:'236 × 96 × 70 cm',frame:'Hardwood + ply, corner-blocked',fill:'36D foam, wrapped',fabric:'Oat bouclé, removable',ctn:'1 pc · 2.0 m³'},
    {id:'p08',name:'Heritage Curved Sofa',collection:'Heritage',meta:'Black full-grain · 3-seat',price:256,moq:15,tags:['leather','curved'],badge:'bestseller',
      desc:'Channel-tufted back, polished walnut plinth and a hide that takes on a patina rather than peeling. A contract-grade statement.',
      dims:'250 × 100 × 74 cm',frame:'Kiln-dried hardwood, walnut plinth',fill:'35D foam + pocket springs',fabric:'Black full-grain leather',ctn:'1 pc · 2.4 m³'},
    {id:'p09',name:'Lawrence Modular',collection:'Heritage',meta:'Cognac leather · modular',price:376,moq:10,tags:['leather'],badge:'',
      desc:'A low Italian-style modular system in cognac leather. Sell as a corner, a two-plus-one, or a single lounge chair.',
      dims:'320 × 105 × 70 cm (as shown)',frame:'Hardwood + ply modular base',fill:'Foam + feather blend',fabric:'Cognac full-grain leather',ctn:'3 pc · 4.1 m³'},
    {id:'p10',name:'Heritage Chesterfield',collection:'Heritage',meta:'Waxed cognac · 3-seat',price:337,moq:15,tags:['leather'],badge:'',
      desc:'A softened Chesterfield — deep buttoning, rolled arms and a waxed aniline hide that darkens with use.',
      dims:'260 × 100 × 76 cm',frame:'Kiln-dried hardwood',fill:'Foam + pocket springs',fabric:'Waxed cognac leather',ctn:'1 pc · 2.5 m³'},
    {id:'p11',name:'Bauhaus Leather Sofa',collection:'Heritage',meta:'Cream leather · 3-seat',price:369,moq:15,tags:['leather'],badge:'',
      desc:'Horizontal channel quilting, a walnut plinth and a pale hide — drawn from 1970s German leather programmes.',
      dims:'268 × 98 × 72 cm',frame:'Hardwood + ply',fill:'35D foam + latex',fabric:'Cream full-grain leather',ctn:'1 pc · 2.3 m³'},
    {id:'p12',name:'Atelier Armchair',collection:'Heritage',meta:'Espresso leather · lounge',price:69,moq:30,tags:['leather','chairs'],badge:'',
      desc:'A compact leather lounge chair with a solid ash frame and a loose seat cushion. Pairs with the Heritage sofa.',
      dims:'82 × 86 × 74 cm',frame:'Solid ash + ply shell',fill:'35D foam',fabric:'Espresso full-grain leather',ctn:'1 pc · 0.7 m³'},
    {id:'p13',name:'Motion Recliner — Moss',collection:'Motion',meta:'Moss chenille · power',price:209,moq:20,tags:['recliners'],badge:'bestseller',
      desc:'Zero-wall power recliner with a USB-C port and a whisper-quiet motor. Reclines 12 cm from the wall.',
      dims:'96 × 98 × 104 cm (closed)',frame:'Steel mechanism + hardwood',fill:'36D foam',fabric:'Moss chenille',ctn:'1 pc · 1.1 m³'},
    {id:'p14',name:'Cloud Recliner — Voice',collection:'Motion',meta:'Cream weave · smart',price:289,moq:20,tags:['recliners'],badge:'new',
      desc:'Power recliner with a smart-voice module, ambient reading light and a swivel base. Ships with EU/US/UK plugs.',
      dims:'100 × 100 × 106 cm (closed)',frame:'Steel mechanism + hardwood',fill:'38D foam',fabric:'Cream performance weave',ctn:'1 pc · 1.2 m³'},
    {id:'p15',name:'First Class Recliner',collection:'Motion',meta:'Black leather · power',price:219,moq:20,tags:['recliners','leather'],badge:'',
      desc:'A pilots-seat silhouette in black leather with power recline and a manual headrest.',
      dims:'98 × 100 × 105 cm (closed)',frame:'Steel mechanism + hardwood',fill:'36D foam + memory layer',fabric:'Black leather',ctn:'1 pc · 1.15 m³'},
    {id:'p16',name:'Motion Chaise — Navy',collection:'Motion',meta:'Navy weave · power',price:259,moq:20,tags:['recliners'],badge:'',
      desc:'A one-arm power chaise for the end of a modular run. Single motor, wall-hugger glide.',
      dims:'160 × 95 × 100 cm (closed)',frame:'Steel mechanism + hardwood',fill:'36D foam',fabric:'Navy performance weave',ctn:'1 pc · 1.6 m³'},
    {id:'p17',name:'Haven Swivel Chair',collection:'Cloud',meta:'Ivory shearling · swivel',price:289,moq:30,tags:['chairs','boucle'],badge:'',
      desc:'A generous swivel chair in ivory shearling with a hidden 360° base. Widely specified for hotel suites and reading corners.',
      dims:'88 × 90 × 76 cm',frame:'Plywood shell + steel swivel',fill:'38D foam',fabric:'Ivory shearling',ctn:'1 pc · 0.9 m³'},
    {id:'p18',name:'Luna Power Rocker',collection:'Motion',meta:'Sage chenille · power rocker',price:199,moq:30,tags:['chairs'],badge:'',
      desc:'A modern rocker with an electric recline and a deep sage seat. Small, shippable and a strong add-on SKU.',
      dims:'90 × 92 × 78 cm',frame:'Curved plywood + hardwood',fill:'35D foam',fabric:'Sage chenille',ctn:'1 pc · 0.8 m³'}
  ];

  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const badgeLabel = {bestseller:['badge-sale','Bestseller'],new:['badge-new','New'],low:['badge-low','Low MOQ']};
  const money = n => '$' + n;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- state ---------- */
  let activeFilter = 'all';
  let currentProduct = null;

  const store = {
    get() { try { return JSON.parse(localStorage.getItem('senlan-enquiry') || '[]'); } catch { return []; } },
    set(v) { try { localStorage.setItem('senlan-enquiry', JSON.stringify(v)); } catch {} }
  };
  let enquiry = store.get().filter(id => byId[id]);

  /* ---------- toast ---------- */
  let toastTimer;
  const toastEl = $('#toast');
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }

  /* ---------- product cards ---------- */
  const track = $('#track');
  function cardHTML(p) {
    const b = badgeLabel[p.badge];
    return `<article class="card" data-id="${p.id}">
      <button class="card-media" type="button" data-quick="${p.id}" aria-label="Quick view ${esc(p.name)}">
        <img src="assets/products/${p.id}.jpg" alt="${esc(p.name)}" loading="lazy" width="1000" height="800">
        ${b ? `<span class="badge ${b[0]}">${b[1]}</span>` : ''}
        <span class="card-moq">MOQ ${p.moq}</span>
        <span class="card-quick">Quick view</span>
      </button>
      <div class="card-body">
        <div class="card-top"><h3>${esc(p.name)}</h3><span class="card-price">${money(p.price)}<small>FOB</small></span></div>
        <p class="card-meta">${esc(p.meta)}</p>
        <button class="card-add${enquiry.includes(p.id) ? ' is-added' : ''}" type="button" data-add="${p.id}">
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5v9M1.5 6h9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          ${enquiry.includes(p.id) ? 'Added to enquiry' : 'Add to enquiry'}
        </button>
      </div>
    </article>`;
  }
  function renderProducts() {
    const list = activeFilter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.tags.includes(activeFilter));
    track.innerHTML = list.map(cardHTML).join('');
    $('#resultCount').textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;
    track.scrollTo({left: 0});
    requestAnimationFrame(syncArrows);
    $$('.filter').forEach(b => {
      const on = b.dataset.filter === activeFilter;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on);
    });
  }

  /* ---------- enquiry ---------- */
  const drawer = $('#drawer');
  const backdrop = $('#backdrop');
  function syncEnquiry() {
    store.set(enquiry);
    const badge = $('#enquiryCount');
    badge.textContent = enquiry.length;
    badge.hidden = enquiry.length === 0;
    $('#drawerCount').textContent = enquiry.length;
    $$('[data-add]').forEach(btn => {
      const on = enquiry.includes(btn.dataset.add);
      btn.classList.toggle('is-added', on);
      btn.lastChild.textContent = on ? ' Added to enquiry' : ' Add to enquiry';
    });
    renderDrawer();
    updateRfqItems();
  }
  function renderDrawer() {
    const body = $('#drawerBody');
    if (!enquiry.length) {
      body.innerHTML = `<div class="drawer-empty"><b>Your list is empty.</b>Add pieces from the catalogue and send them to our export desk in one go.</div>`;
      $('#drawerCta').setAttribute('aria-disabled', 'true');
      $('#drawerCta').style.opacity = .45;
      return;
    }
    $('#drawerCta').style.opacity = 1;
    body.innerHTML = enquiry.map(id => {
      const p = byId[id];
      return `<div class="d-item">
        <img src="assets/products/${p.id}.jpg" alt="">
        <span class="d-item-txt"><b>${esc(p.name)}</b><span>${esc(p.meta)}</span><i>from ${money(p.price)} · MOQ ${p.moq}</i></span>
        <button class="d-remove" type="button" data-remove="${p.id}" aria-label="Remove ${esc(p.name)}">
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 2 8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </button>
      </div>`;
    }).join('');
  }
  function addToEnquiry(id, silent) {
    if (!byId[id]) return;
    if (!enquiry.includes(id)) { enquiry.push(id); syncEnquiry(); }
    if (!silent) toast(`${byId[id].name} added to enquiry`);
    document.querySelectorAll(`[data-add="${id}"]`).forEach(b => {
      b.classList.add('is-added');
      b.lastChild.textContent = ' Added to enquiry';
    });
  }
  function openDrawer() {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add('is-on'));
    document.body.classList.add('is-locked');
    $('#drawerClose').focus();
  }
  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('is-on');
    document.body.classList.remove('is-locked');
    setTimeout(() => { if (!drawer.classList.contains('is-open')) backdrop.hidden = true; }, 300);
  }

  /* ---------- modal ---------- */
  const modal = $('#modal');
  let lastFocus = null;
  function openProduct(id) {
    const p = byId[id];
    if (!p) return;
    searchPanel.hidden = true;
    currentProduct = id;
    lastFocus = document.activeElement;
    $('#modalImg').src = `assets/products/${p.id}.jpg`;
    $('#modalImg').alt = p.name;
    $('#modalKicker').innerHTML = `<span class="dot"></span> ${esc(p.collection)} collection · MOQ ${p.moq}`;
    $('#modalTitle').textContent = p.name;
    $('#modalPrice').innerHTML = `${money(p.price)} <small>FOB · USD</small>`;
    $('#modalDesc').textContent = p.desc;
    $('#modalSpecs').innerHTML = [
      ['Dimensions', p.dims], ['Frame', p.frame], ['Filling', p.fill],
      ['Fabric', p.fabric], ['Lead time', '35–45 days · 7 days on stock'], ['Packing', p.ctn]
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
    const add = $('#modalAdd');
    add.textContent = enquiry.includes(p.id) ? 'Added to enquiry' : 'Add to enquiry';
    add.classList.toggle('btn-outline', enquiry.includes(p.id));
    add.classList.toggle('btn-dark', !enquiry.includes(p.id));
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    $('#modalClose').focus();
  }
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!drawer.classList.contains('is-open')) document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- search ---------- */
  const searchInput = $('#searchInput');
  const searchPanel = $('#searchPanel');
  const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function runSearch(q) {
    q = fold(q.trim());
    if (!q) { searchPanel.hidden = true; return; }
    const hits = PRODUCTS.filter(p =>
      fold(p.name + ' ' + p.collection + ' ' + p.meta + ' ' + p.tags.join(' ')).includes(q)
    ).slice(0, 6);
    searchPanel.innerHTML = hits.length
      ? hits.map(p => `<button class="search-hit" type="button" data-quick="${p.id}">
          <img src="assets/products/${p.id}.jpg" alt="">
          <span><b>${esc(p.name)}</b><span>${esc(p.meta)} · from ${money(p.price)}</span></span></button>`).join('')
      : `<p class="search-empty">No match. Try “curved”, “leather” or “recliner”.</p>`;
    searchPanel.hidden = false;
  }

  /* ---------- countdown ---------- */
  const pad = n => String(n).padStart(2, '0');
  function tick() {
    const now = new Date();
    let target = new Date(now.getFullYear(), now.getMonth() + 1, 1, 0, 0, 0);
    if (target - now < 864e5) target = new Date(now.getFullYear(), now.getMonth() + 2, 1);
    const d = Math.max(0, target - now);
    $('#tD').textContent = pad(Math.floor(d / 864e5));
    $('#tH').textContent = pad(Math.floor(d / 36e5) % 24);
    $('#tM').textContent = pad(Math.floor(d / 6e4) % 60);
    $('#tS').textContent = pad(Math.floor(d / 1e3) % 60);
  }

  /* ---------- rfq ---------- */
  function updateRfqItems() {
    const el = $('#rfqItems');
    if (!el) return;
    if (!enquiry.length) { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = 'Enquiry list: ' + enquiry.map(id => `${byId[id].name} (from ${money(byId[id].price)}, MOQ ${byId[id].moq})`).join(' · ');
  }
  const form = $('#rfqForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    let ok = true;
    ['name', 'company', 'email'].forEach(k => {
      const input = form.elements[k];
      const bad = !input.value.trim() || (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value));
      input.classList.toggle('is-error', bad);
      if (bad) ok = false;
    });
    if (!ok) { toast('Please complete the required fields'); return; }
    const lines = [
      `Name: ${data.name}`, `Company: ${data.company}`, `Email: ${data.email}`,
      `Market: ${data.market || '—'}`, `Interest: ${data.interest}`, `Volume: ${data.volume}`,
      enquiry.length ? `Enquiry list: ${enquiry.map(id => byId[id].name).join(', ')}` : '',
      '', data.message || ''
    ].filter(Boolean).join('\n');
    const mail = `mailto:export@senlanfurniture.com?subject=${encodeURIComponent('Quote request — ' + data.company)}&body=${encodeURIComponent(lines)}`;
    $('#rfqSuccess').hidden = false;
    const link = $('#rfqSuccess a');
    link.href = mail;
    setTimeout(() => { window.location.href = mail; }, 500);
    toast('Enquiry prepared — check your mail app');
  });

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const quick = e.target.closest('[data-quick]');
    if (quick) { e.preventDefault(); openProduct(quick.dataset.quick); return; }

    const add = e.target.closest('[data-add]');
    if (add) { addToEnquiry(add.dataset.add); return; }

    const remove = e.target.closest('[data-remove]');
    if (remove) { enquiry = enquiry.filter(id => id !== remove.dataset.remove); syncEnquiry(); return; }

    const jump = e.target.closest('[data-jump]');
    if (jump) {
      e.preventDefault();
      activeFilter = jump.dataset.jump;
      renderProducts();
      closeNav();
      $('.shop').scrollIntoView({behavior: 'smooth', block: 'start'});
      return;
    }

    if (!e.target.closest('.search')) searchPanel.hidden = true;
    if (!e.target.closest('[data-mega]')) {
      $$('.nav-item.is-open').forEach(i => { i.classList.remove('is-open'); i.querySelector('.nav-link')?.setAttribute('aria-expanded', 'false'); });
    }
  });

  /* filters */
  $$('.filter').forEach(btn => btn.addEventListener('click', () => {
    activeFilter = btn.dataset.filter;
    renderProducts();
  }));

  /* carousel */
  const step = () => {
    const card = track.querySelector('.card');
    return card ? card.getBoundingClientRect().width + 18 : 320;
  };
  $('#nextBtn').addEventListener('click', () => track.scrollBy({left: step() * 2, behavior: 'smooth'}));
  $('#prevBtn').addEventListener('click', () => track.scrollBy({left: -step() * 2, behavior: 'smooth'}));
  function syncArrows() {
    const max = track.scrollWidth - track.clientWidth - 4;
    $('#prevBtn').disabled = track.scrollLeft <= 4;
    $('#nextBtn').disabled = track.scrollLeft >= max;
  }
  track.addEventListener('scroll', syncArrows, {passive: true});
  window.addEventListener('resize', syncArrows);

  /* drag to scroll */
  let drag = null;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    drag = {x: e.clientX, left: track.scrollLeft, moved: false};
  });
  track.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) {
      drag.moved = true;
      track.classList.add('is-dragging');
      track.scrollLeft = drag.left - dx;
    }
  });
  const endDrag = () => { drag = null; track.classList.remove('is-dragging'); };
  track.addEventListener('pointerup', endDrag);
  track.addEventListener('pointercancel', endDrag);
  track.addEventListener('pointerleave', endDrag);
  track.addEventListener('click', e => { if (drag && drag.moved) e.stopPropagation(); }, true);

  /* header */
  const header = $('#siteHeader');
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, {passive: true});
  onScroll();

  /* mega */
  $$('[data-mega]').forEach(item => {
    const btn = item.querySelector('.nav-link');
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
    });
    item.addEventListener('mouseenter', () => { if (window.innerWidth > 980) item.classList.add('is-open'); });
    item.addEventListener('mouseleave', () => { if (window.innerWidth > 980) item.classList.remove('is-open'); });
  });

  /* mobile nav */
  const menuBtn = $('#menuBtn');
  function closeNav() {
    document.body.classList.remove('nav-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
  }
  menuBtn.addEventListener('click', () => {
    const open = !document.body.classList.contains('nav-open');
    document.body.classList.toggle('nav-open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('.nav a').forEach(a => a.addEventListener('click', closeNav));

  /* drawer / modal triggers */
  $('#enquiryBtn').addEventListener('click', openDrawer);
  $('#drawerClose').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  $('#clearEnquiry').addEventListener('click', () => {
    enquiry = [];
    syncEnquiry();
    toast('Enquiry list cleared');
  });
  $('#drawerCta').addEventListener('click', e => {
    if (!enquiry.length) { e.preventDefault(); toast('Add a piece first'); return; }
    closeDrawer();
  });
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  $('#modalAdd').addEventListener('click', () => {
    if (!currentProduct) return;
    addToEnquiry(currentProduct);
    $('#modalAdd').textContent = 'Added to enquiry';
    $('#modalAdd').classList.remove('btn-dark');
    $('#modalAdd').classList.add('btn-outline');
  });
  $('#modalQuote').addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal(); closeDrawer(); closeNav();
      $$('.nav-item.is-open').forEach(i => i.classList.remove('is-open'));
      searchPanel.hidden = true;
    }
    if (e.key === '/' && document.activeElement !== searchInput && window.innerWidth > 980) {
      e.preventDefault(); searchInput.focus();
    }
  });

  /* search */
  searchInput.addEventListener('input', () => runSearch(searchInput.value));
  searchInput.addEventListener('focus', () => { if (searchInput.value) runSearch(searchInput.value); });
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const q = searchInput.value.trim().toLowerCase();
      if (!q) return;
      const hit = PRODUCTS.find(p => (p.name + ' ' + p.meta).toLowerCase().includes(q));
      if (hit) { openProduct(hit.id); searchPanel.hidden = true; }
    }
  });

  /* copy code */
  document.addEventListener('click', e => {
    const copy = e.target.closest('[data-copy]');
    if (!copy) return;
    const text = copy.dataset.copy;
    const done = () => toast('Code ' + text + ' copied');
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done).catch(done);
    else done();
  });

  /* newsletter */
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) { toast('Enter a valid work email'); return; }
    $('#newsDone').hidden = false;
    input.value = '';
    toast('Subscribed — talk soon');
  });

  /* reveal */
  if ('IntersectionObserver' in window) {
    const targets = $$('.section-head, .promo, .coll, .quote-panel, .offer, .materials-card, .card, .factory-media, .factory-copy, .testi-panel, .detail, .value, .gallery-grid figure, .contact-copy, .rfq, .cats-row');
    targets.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, {rootMargin: '0px 0px -8% 0px', threshold: .08});
    targets.forEach(el => io.observe(el));
  }

  /* init */
  renderProducts();
  syncEnquiry();
  syncArrows();
  tick();
  setInterval(tick, 1000);
})();
