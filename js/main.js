/* =========================================================================
   JULI MM TATTOO — LÓGICA DA PÁGINA
   -------------------------------------------------------------------------
   Este arquivo lê o js/config.js e monta as seções, além de cuidar das
   animações e interações. Para mudar CONTEÚDO, edite o config.js.

   Índice
   01. Utilidades
   02. Links de WhatsApp e Instagram
   03. Hero (título letra por letra)
   04. Marquee de estilos
   05. Sobre, processo, biossegurança, valores, cuidados
   06. Estilos (lista + miniatura que segue o cursor)
   07. Portfólio (filtros + lightbox)
   08. Flashes
   09. Depoimentos (carrossel arrastável)
   10. Formulário de pré-orçamento → WhatsApp
   11. FAQ (acordeão)
   12. Contato, localização e rodapé
   13. Dados estruturados (SEO local)
   14. Header, menu mobile e botão flutuante
   15. Entradas ao rolar, parallax e SVG que se desenha
   16. Cursor customizado
   17. Inicialização
   ========================================================================= */

(function () {
  'use strict';

  const C = window.SITE_CONFIG;
  if (!C) {
    console.error('SITE_CONFIG não encontrado. Confira se js/config.js está carregando antes do main.js.');
    return;
  }

  /* =======================================================================
     01. UTILIDADES
     ======================================================================= */
  const $  = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer  = window.matchMedia('(hover: hover) and (pointer: fine)');

  /** Escapa texto vindo do config antes de colocar no HTML */
  const esc = (str) => String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  /** Um campo está "preenchido" se não estiver vazio nem começar com [PREENCHER] */
  const filled = (v) => typeof v === 'string' && v.trim() !== '' && !v.trim().startsWith('[');

  const pad = (n, size = 3) => String(n).padStart(size, '0');

  /** Link do WhatsApp com mensagem */
  const waLink = (msg) =>
    `https://wa.me/${C.contato.whatsappNumero}${msg ? '?text=' + encodeURIComponent(msg) : ''}`;

  /** Ícone do sprite SVG */
  const icon = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  /**
   * Imagem com proporção fixa + placeholder estilizado.
   * Se o arquivo não existir, o onerror esconde a <img> e mostra o placeholder.
   */
  function media({ src, alt = '', ratio = '4 / 5', label = '', lazy = true, cls = '' }) {
    return `
      <div class="media ${cls}" style="--ratio: ${ratio}">
        <img src="${esc(src)}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : ''} decoding="async"
             onerror="this.parentNode.classList.add('is-missing')">
        <div class="ph" aria-hidden="true"><span class="ph__label">${esc(label)}</span></div>
      </div>`;
  }

  const styleById = (id) => C.estilos.find((s) => s.id === id);
  const styleName = (id) => (styleById(id) || {}).nome || id;

  /* =======================================================================
     02. LINKS DE WHATSAPP E INSTAGRAM
     Qualquer elemento com data-wa="chave" recebe o link com a mensagem
     correspondente em C.whatsapp[chave].
     ======================================================================= */
  function initLinks() {
    $$('[data-wa]').forEach((a) => {
      const key = a.dataset.wa;
      a.href = waLink(C.whatsapp[key] || C.whatsapp.flutuante);
    });
    $$('[data-ig]').forEach((a) => { a.href = C.contato.instagramUrl; });
  }

  /* =======================================================================
     03. HERO
     ======================================================================= */
  function initHero() {
    // Título: separa em letras para a animação (leitores de tela leem o texto inteiro)
    const title = $('[data-split]');
    if (title) {
      const full = $$('.hero__line', title).map((l) => l.textContent.trim()).join(' ');
      title.setAttribute('aria-label', full);
      let ci = 0;
      $$('.hero__line', title).forEach((line) => {
        const text = line.textContent.trim();
        line.setAttribute('aria-hidden', 'true');
        line.innerHTML = Array.from(text).map((ch) => {
          if (ch === ' ') return ' ';
          return `<span class="char" style="--ci:${ci++}">${esc(ch)}</span>`;
        }).join('');
      });
    }
  }

  /* =======================================================================
     04. MARQUEE DE ESTILOS
     ======================================================================= */
  function initMarquee() {
    const track = $('#marquee-track');
    if (!track) return;
    const seps = [icon('star'), icon('moon')];
    const group = C.estilos.map((s, i) =>
      `<span class="marquee__item">${esc(s.nome)}<span class="marquee__sep">${seps[i % 2]}</span></span>`
    ).join('');
    // repete o grupo para preencher telas largas e duplica para o loop infinito
    const half = group.repeat(2);
    track.innerHTML =
      `<div class="marquee__group">${half}</div>` +
      `<div class="marquee__group" aria-hidden="true">${half}</div>`;
  }

  /* =======================================================================
     05. SEÇÕES DE TEXTO
     ======================================================================= */
  function initAbout() {
    const t = $('#sobre-title'); if (t) t.textContent = C.sobre.titulo;
    const b = $('#sobre-body');  if (b) b.innerHTML = C.sobre.paragrafos.map((p) => `<p>${esc(p)}</p>`).join('');
    const s = $('#sobre-sign');  if (s) s.textContent = C.sobre.assinatura;
  }

  function initProcess() {
    const list = $('#process-list');
    if (!list) return;
    list.innerHTML = C.processo.map((p, i) => `
      <li class="tab" style="--i:${i}">
        <span class="tab__num" aria-hidden="true">${pad(i + 1, 2)}</span>
        <span class="tab__paper" aria-hidden="true"></span>
        <div class="tab__body">
          <h3 class="tab__title"><span class="sr-only">Passo ${i + 1}: </span>${esc(p.titulo)}</h3>
          <p class="tab__text">${esc(p.texto)}</p>
        </div>
      </li>`).join('');
  }

  function initBio() {
    const t = $('#bio-title'); if (t) t.textContent = C.biosseguranca.titulo;
    const list = $('#bio-list');
    if (!list) return;
    list.innerHTML = C.biosseguranca.itens.map((it) => `
      <li class="bio__item">
        <h3>${esc(it.titulo)}</h3><p>${esc(it.texto)}</p>
      </li>`).join('');
  }

  function initValues() {
    const grid = $('#values-grid');
    if (!grid) return;
    const rots = [-3.5, 2.5, -2, 3.5, -1.5, 2];
    grid.innerHTML = C.valores.map((v, i) => {
      // leve rotação "aleatória" (embaralhada a cada visita)
      const rot = rots[(i + Math.floor(Math.random() * rots.length)) % rots.length];
      return `
      <li class="value">
        <div class="value__stamp" style="--rot:${rot}deg">
          <div class="value__inner stamp">
            <div class="value__content">
              ${icon('star', 'value__icon')}
              <h3 class="value__title">${esc(v.titulo)}</h3>
              <p class="value__text">${esc(v.texto)}</p>
            </div>
          </div>
        </div>
      </li>`;
    }).join('');
  }

  function initCare() {
    const grid = $('#care-grid');
    if (!grid) return;
    grid.innerHTML = C.cuidados.map((c, i) => `
      <li class="care-card">
        <span class="care-card__num" aria-hidden="true">${pad(i + 1, 2)}</span>
        <h3>${esc(c.titulo)}</h3>
        <p>${esc(c.texto)}</p>
      </li>`).join('');
  }

  /* =======================================================================
     06. ESTILOS
     ======================================================================= */
  function initStyles() {
    const list = $('#styles-list');
    if (!list) return;

    const thumbFor = (id) => C.portfolio.find((p) => p.estilo === id) || C.portfolio[0];

    list.innerHTML = C.estilos.map((s, i) => {
      const th = thumbFor(s.id);
      return `
      <li>
        <button class="style-row" type="button" data-style="${esc(s.id)}"
                aria-label="${esc(s.nome)}: ver tattoos desse estilo no portfólio">
          <span class="style-row__num" aria-hidden="true">${pad(i + 1, 2)}</span>
          <span class="style-row__main">
            <span class="style-row__name">${esc(s.nome)}</span>
            <span class="style-row__desc">${esc(s.descricao)}</span>
          </span>
          <span class="style-row__end">
            ${th ? `<span class="style-row__thumb">${media({ src: th.arquivo, alt: '', ratio: '4 / 5', cls: 'media--mini' })}</span>` : ''}
            <span class="circle-arrow">${icon('arrow')}</span>
          </span>
        </button>
      </li>`;
    }).join('');

    // clique: filtra o portfólio e rola até ele
    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.style-row');
      if (!btn) return;
      setPortfolioFilter(btn.dataset.style);
      const target = $('#portfolio');
      target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    });

    // miniatura que segue o cursor (desktop)
    const preview = $('#styles-preview');
    if (!preview || !finePointer.matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = null, current = null;

    const loop = () => {
      const k = reduceMotion.matches ? 1 : 0.18;
      cx += (x - cx) * k;
      cy += (y - cy) * k;
      preview.style.transform = `translate3d(${cx + 30}px, ${cy - 140}px, 0) scale(1)`;
      raf = preview.classList.contains('is-on') ? requestAnimationFrame(loop) : null;
    };

    list.addEventListener('mousemove', (e) => {
      x = e.clientX; y = e.clientY;
      const row = e.target.closest('.style-row');
      if (!row) return;
      if (row.dataset.style !== current) {
        current = row.dataset.style;
        const th = thumbFor(current);
        preview.innerHTML = th ? media({
          src: th.arquivo, alt: '', ratio: '4 / 5', lazy: false,
          label: `${styleName(current)} — 4:5 — ${th.arquivo}`
        }) : '';
      }
      if (!preview.classList.contains('is-on')) {
        cx = x; cy = y;
        preview.classList.add('is-on');
        if (!raf) raf = requestAnimationFrame(loop);
      }
    });
    list.addEventListener('mouseleave', () => { preview.classList.remove('is-on'); current = null; });
  }

  /* =======================================================================
     07. PORTFÓLIO
     ======================================================================= */
  let portfolioFilter = 'todos';
  let filterToken = 0;

  function initPortfolio() {
    const grid = $('#portfolio-grid');
    const filters = $('#portfolio-filters');
    if (!grid || !filters) return;

    // filtros: "Todos" + estilos que têm pelo menos uma tattoo
    const used = C.estilos.filter((s) => C.portfolio.some((p) => p.estilo === s.id));
    filters.innerHTML = [{ id: 'todos', nome: 'Todos' }, ...used].map((s) =>
      `<button class="filter" type="button" data-filter="${esc(s.id)}" aria-pressed="${s.id === 'todos'}">${esc(s.nome)}</button>`
    ).join('');
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('.filter');
      if (b) setPortfolioFilter(b.dataset.filter);
    });

    grid.innerHTML = C.portfolio.map((p, i) => {
      const n = pad(i + 1);
      return `
      <li class="work-item" data-style="${esc(p.estilo)}" data-index="${i}">
        <button class="work" type="button" aria-label="Ampliar tattoo ${n}: ${esc(styleName(p.estilo))}">
          ${media({
            src: p.arquivo, alt: p.alt, ratio: '4 / 5',
            label: `TATTOO ${n} — ${styleName(p.estilo)} — 4:5 — ${p.arquivo}`
          })}
          <span class="work__cap">
            <span class="work__style">${esc(styleName(p.estilo))}</span>
            <span class="circle-arrow">${icon('arrow-diag')}</span>
          </span>
        </button>
      </li>`;
    }).join('');

    grid.addEventListener('click', (e) => {
      const item = e.target.closest('.work-item');
      if (item) openLightbox(Number(item.dataset.index), item.querySelector('.work'));
    });
  }

  function setPortfolioFilter(id) {
    const grid = $('#portfolio-grid');
    if (!grid) return;
    if (!$(`.filter[data-filter="${CSS.escape(id)}"]`)) id = 'todos';
    portfolioFilter = id;

    $$('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === id)));

    const items = $$('.work-item', grid);
    const match = (li) => id === 'todos' || li.dataset.style === id;
    const token = ++filterToken;
    const instant = reduceMotion.matches;

    // 1) some com os que não combinam (fade + scale)
    items.forEach((li) => { if (!match(li) && !li.hidden) li.classList.add('is-hiding'); });

    // 2) depois, esconde de vez e mostra os que combinam
    setTimeout(() => {
      if (token !== filterToken) return;
      items.forEach((li) => {
        if (match(li)) {
          const wasHidden = li.hidden;
          li.hidden = false;
          if (wasHidden && !instant) {
            li.classList.add('is-hiding');
            requestAnimationFrame(() => requestAnimationFrame(() => li.classList.remove('is-hiding')));
          } else {
            li.classList.remove('is-hiding');
          }
        } else {
          li.hidden = true;
          li.classList.remove('is-hiding');
        }
      });
    }, instant ? 0 : 320);

    const count = items.filter(match).length;
    const status = $('#portfolio-status');
    if (status) {
      status.textContent = id === 'todos'
        ? `Mostrando todas as ${count} tattoos.`
        : `Mostrando ${count} tattoo${count === 1 ? '' : 's'} de ${styleName(id)}.`;
    }
  }

  /* ---------- Lightbox ----------
     Usado pelo portfólio (modo 'portfolio') e pelos flashes (modo 'flash'). */
  let lbIndex = 0;
  let lbMode = 'portfolio';
  let lbReturnFocus = null;

  const visibleWorks = () =>
    $$('.work-item').filter((li) => !li.hidden).map((li) => Number(li.dataset.index));
  const visibleFlashes = () =>
    $$('.flash-card:not([hidden])').map((li) => Number(li.dataset.index));

  function renderLightbox() {
    const lb = $('#lightbox');
    const isFlash = lbMode === 'flash';
    lb.classList.toggle('lightbox--flash', isFlash);
    $('.lightbox__prev', lb).setAttribute('aria-label', isFlash ? 'Flash anterior' : 'Tattoo anterior');
    $('.lightbox__next', lb).setAttribute('aria-label', isFlash ? 'Próximo flash' : 'Próxima tattoo');

    if (isFlash) {
      const f = C.flashes[lbIndex];
      const msg = C.whatsapp.flash.replace('{flash}', f.nome);
      $('#lightbox-media').innerHTML = media({
        src: f.arquivo, alt: f.alt, ratio: '1 / 1', lazy: false,
        label: `FLASH ${pad(lbIndex + 1, 2)} — 1:1 — ${f.arquivo}`
      });
      $('#lightbox-caption').innerHTML = `
        <span class="lightbox__name">${esc(f.nome)}</span>
        <a class="btn btn--solid btn--sm" href="${waLink(msg)}" target="_blank" rel="noopener"
           aria-label="Quero o flash ${esc(f.nome)} (abre o WhatsApp)">
          <span class="btn__label">Quero esse flash</span>
        </a>`;
      return;
    }

    const p = C.portfolio[lbIndex];
    const n = pad(lbIndex + 1);
    $('#lightbox-media').innerHTML = media({
      src: p.arquivo, alt: p.alt, ratio: '4 / 5', lazy: false,
      label: `TATTOO ${n} — 4:5 — ${p.arquivo}`
    });
    $('#lightbox-caption').innerHTML =
      `<span class="work__style">${esc(styleName(p.estilo))}</span>`;
  }

  function stepLightbox(dir) {
    const list = lbMode === 'flash' ? visibleFlashes() : visibleWorks();
    if (!list.length) return;
    const pos = list.indexOf(lbIndex);
    lbIndex = list[(pos + dir + list.length) % list.length];
    renderLightbox();
  }

  function openLightbox(index, trigger, mode = 'portfolio') {
    const lb = $('#lightbox');
    if (!lb) return;
    lbMode = mode;
    lbIndex = index;
    lbReturnFocus = trigger || document.activeElement;
    renderLightbox();
    lb.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    $('.lightbox__close', lb).focus();
  }

  function closeLightbox() {
    const lb = $('#lightbox');
    if (lb.hidden) return;
    lb.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => { lb.hidden = true; }, reduceMotion.matches ? 0 : 300);
    if (lbReturnFocus) lbReturnFocus.focus();
  }

  function initLightbox() {
    const lb = $('#lightbox');
    if (!lb) return;
    $('.lightbox__close', lb).addEventListener('click', closeLightbox);
    $('.lightbox__prev', lb).addEventListener('click', () => stepLightbox(-1));
    $('.lightbox__next', lb).addEventListener('click', () => stepLightbox(1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });

    lb.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
      else if (e.key === 'Tab') trapFocus(e, lb);
    });

    // swipe no celular
    let sx = 0, sy = 0;
    lb.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /** Mantém o foco do teclado dentro de um modal */
  function trapFocus(e, container) {
    const f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* =======================================================================
     08. FLASHES
     ======================================================================= */
  function initFlashes() {
    // contador "N desenhos disponíveis"
    const total = C.flashes.length;
    $$('[data-flash-count]').forEach((el) => {
      el.textContent = total === 1 ? '1 desenho disponível agora' : `${total} desenhos disponíveis agora`;
    });

    const grid = $('#flashes-grid');
    if (!grid) return;
    // na página inicial (data-limit) mostra só os primeiros; em flashes.html, todos
    const limit = grid.hasAttribute('data-limit') ? (C.flashesNaInicial || 6) : Infinity;
    grid.innerHTML = C.flashes.slice(0, limit).map((f, i) => {
      const tag = filled(f.valor) ? f.valor : 'disponível';
      const msg = C.whatsapp.flash.replace('{flash}', f.nome);
      return `
      <li class="flash-card" data-index="${i}">
        <div class="tag tag--vinho" aria-hidden="true">
          <img src="img/elementos/etiquetas-vinho.webp" alt="" width="240" height="550" loading="lazy" decoding="async">
          <span class="tag__text">${esc(tag)}</span>
        </div>
        <button class="flash-card__zoom" type="button" aria-label="Ampliar o flash ${esc(f.nome)}">
          ${media({ src: f.arquivo, alt: f.alt, ratio: '1 / 1', label: `FLASH ${pad(i + 1, 2)} — 1:1 — ${f.arquivo}` })}
          <span class="flash-card__hint" aria-hidden="true">${icon('arrow-up')}</span>
        </button>
        <h3 class="flash-card__name">${esc(f.nome)}
          <span class="sr-only">— ${filled(f.valor) ? 'valor: ' + esc(f.valor) : 'disponível'}</span>
        </h3>
        <a class="btn btn--solid btn--sm" href="${waLink(msg)}" target="_blank" rel="noopener"
           aria-label="Quero o flash ${esc(f.nome)} (abre o WhatsApp)">
          <span class="btn__label">Quero esse flash</span>
        </a>
      </li>`;
    }).join('');

    // página de todos os flashes: mostra aos poucos (lista longa cansa no celular)
    const porVez = C.flashesPorVez || 24;
    if (limit === Infinity && total > porVez) {
      const cards = $$('.flash-card', grid);
      let shown = porVez;
      cards.forEach((li, i) => { li.hidden = i >= shown; });
      const wrap = document.createElement('div');
      wrap.className = 'flashes__more';
      wrap.innerHTML = `
        <button class="btn btn--solid" type="button" aria-controls="flashes-grid">
          <span class="btn__label">Ver mais flashes</span>
        </button>
        <p class="flashes__count flashes__shown" aria-live="polite"></p>`;
      grid.after(wrap);
      const btn = $('button', wrap);
      const info = $('.flashes__shown', wrap);
      const update = () => {
        info.textContent = `Mostrando ${Math.min(shown, total)} de ${total}`;
        btn.hidden = shown >= total;
        $('.btn__label', btn).textContent = `Ver mais ${Math.max(0, Math.min(porVez, total - shown))} flashes`;
      };
      btn.addEventListener('click', () => {
        const first = cards[shown];
        shown += porVez;
        cards.forEach((li, i) => { if (i < shown) li.hidden = false; });
        update();
        // leva o foco para o primeiro flash novo (teclado / leitor de tela)
        const zoom = first && $('.flash-card__zoom', first);
        if (zoom) zoom.focus({ preventScroll: true });
      });
      update();
    }

    // toque no desenho (ou na etiqueta por cima dele) amplia o flash na tela
    grid.addEventListener('click', (e) => {
      if (!e.target.closest('.flash-card__zoom, .tag')) return;
      const card = e.target.closest('.flash-card');
      if (card) openLightbox(Number(card.dataset.index), $('.flash-card__zoom', card), 'flash');
    });
  }

  /* =======================================================================
     09. DEPOIMENTOS
     ======================================================================= */
  function initTestimonials() {
    const track = $('#testimonials-track');
    if (!track) return;
    const fmt = (t) => esc(t).replace(/\n/g, '<br>');
    track.innerHTML = C.depoimentos.map((d, k) => `
      <li class="chat" aria-label="Conversa no WhatsApp: ${esc(d.tattoo)}">
        <span class="chat__sticker" aria-hidden="true">feedback <span>♥</span></span>
        <div class="chat__head">
          <span class="chat__avatar" aria-hidden="true">${filled(d.quem) ? esc(d.quem.charAt(0)) : icon('heart-mail')}</span>
          <span class="chat__who">
            <strong>${filled(d.quem) ? esc(d.quem) : 'Cliente'}</strong>
            <small>via WhatsApp</small>
          </span>
        </div>
        <ol class="chat__body">
          ${d.mensagens.map((m) => `
          <li class="msg msg--${m.de === 'juli' ? 'juli' : 'cliente'}${m.img ? ' msg--img' : ''}${m.reacao ? ' has-reaction' : ''}">
            <span class="sr-only">${m.de === 'juli' ? 'Juli' : 'Cliente'}:</span>
            ${m.img ? `<img src="${esc(m.img)}" alt="${esc(m.alt || '')}" loading="lazy" decoding="async">` : ''}
            ${filled(m.texto) ? `<span class="msg__text">${fmt(m.texto)}</span>` : ''}
            ${m.hora ? `<span class="msg__time" aria-hidden="true">${esc(m.hora)}</span>` : ''}
            ${m.reacao ? `<span class="msg__reaction" aria-label="reagiu com ${esc(m.reacao)}">${esc(m.reacao)}</span>` : ''}
          </li>`).join('')}
        </ol>
      </li>`).join('');

    // arrastar com o mouse (no celular o toque já rola nativamente)
    let down = false, startX = 0, startScroll = 0, moved = false;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || track.scrollWidth <= track.clientWidth) return;
      down = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      track.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return;
      down = false;
      track.classList.remove('is-dragging');
    });
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  }

  /* =======================================================================
     10. FORMULÁRIO DE PRÉ-ORÇAMENTO → WHATSAPP
     ======================================================================= */
  function initForm() {
    const form = $('#quote-form');
    if (!form) return;

    const fillSelect = (sel, options, placeholder) => {
      sel.innerHTML = (placeholder ? `<option value="">${esc(placeholder)}</option>` : '') +
        options.map((o) => `<option value="${esc(o)}">${esc(o)}</option>`).join('');
    };
    fillSelect($('#f-local'), C.formulario.locais, 'Escolha o local');
    fillSelect($('#f-tamanho'), C.formulario.tamanhos, 'Escolha o tamanho');
    fillSelect($('#f-estilo'), [C.formulario.estiloAjuda, ...C.estilos.map((s) => s.nome)]);

    const rules = [
      { name: 'nome',    el: $('#f-nome'),    msg: 'Me diz seu nome pra eu saber com quem estou falando.', test: (v) => v.trim().length >= 2 },
      { name: 'ideia',   el: $('#f-ideia'),   msg: 'Conta um pouquinho da sua ideia (pode ser bem curtinho).', test: (v) => v.trim().length >= 3 },
      { name: 'local',   el: $('#f-local'),   msg: 'Escolha o local do corpo (ou "Outro").', test: (v) => v !== '' },
      { name: 'tamanho', el: $('#f-tamanho'), msg: 'Escolha um tamanho aproximado (pode ser "Não sei").', test: (v) => v !== '' },
      { name: 'tattoo',  el: null,            msg: 'Me conta se você já tem tattoo.', test: () => !!form.querySelector('input[name="tattoo"]:checked') },
      { name: 'idade',   el: $('#f-idade'),   msg: 'Para tatuar é preciso ter 18 anos ou mais.', test: () => $('#f-idade').checked }
    ];

    const setError = (rule, on) => {
      const err = $('#e-' + rule.name);
      const field = err.closest('.field');
      field.classList.toggle('has-error', on);
      err.textContent = on ? rule.msg : '';
      if (rule.el) rule.el.setAttribute('aria-invalid', String(on));
      else $$('input[name="tattoo"]', form).forEach((r) => r.setAttribute('aria-invalid', String(on)));
    };

    const validate = (rule) => {
      const ok = rule.test(rule.el ? rule.el.value : '');
      setError(rule, !ok);
      return ok;
    };

    // revalida o campo quando a pessoa corrige
    rules.forEach((rule) => {
      const targets = rule.el ? [rule.el] : $$('input[name="tattoo"]', form);
      targets.forEach((el) => el.addEventListener('change', () => {
        if (el.closest('.field').classList.contains('has-error')) validate(rule);
      }));
      if (rule.el && rule.el.tagName !== 'SELECT' && rule.el.type !== 'checkbox') {
        rule.el.addEventListener('input', () => {
          if (rule.el.closest('.field').classList.contains('has-error')) validate(rule);
        });
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const invalid = rules.filter((r) => !validate(r));
      const summary = $('#form-summary');

      if (invalid.length) {
        summary.hidden = false;
        summary.textContent = invalid.length === 1
          ? 'Falta 1 campo: confere a mensagem abaixo.'
          : `Faltam ${invalid.length} campos: confere as mensagens abaixo.`;
        const first = invalid[0];
        (first.el || form.querySelector('input[name="tattoo"]')).focus();
        return;
      }
      summary.hidden = true;

      const v = (id) => $(id).value.trim();
      const tattoo = form.querySelector('input[name="tattoo"]:checked').value;
      const msg = [
        C.whatsapp.formulario,
        `Nome: ${v('#f-nome')}`,
        `Ideia: ${v('#f-ideia')}`,
        `Local: ${v('#f-local')}`,
        `Tamanho: ${v('#f-tamanho')}`,
        `Estilo: ${v('#f-estilo')}`,
        `Já tenho tattoo: ${tattoo}`,
        'Tenho 18 anos ou mais: sim'
      ].join('\n');

      const url = waLink(msg);
      const win = window.open(url, '_blank', 'noopener');
      if (!win) window.location.href = url; // se o navegador bloquear a nova aba
    });
  }

  /* =======================================================================
     11. FAQ (acordeão: um item aberto por vez)
     ======================================================================= */
  function initFaq() {
    const box = $('#faq-list');
    if (!box) return;
    box.innerHTML = C.faq.map((f, i) => `
      <div class="acc__item reveal" style="--i:${i % 4}">
        <h3>
          <button class="acc__btn" type="button" id="acc-btn-${i}" aria-expanded="false" aria-controls="acc-panel-${i}">
            <span>${esc(f.pergunta)}</span>
            <span class="circle-arrow">${icon('arrow-diag')}</span>
          </button>
        </h3>
        <div class="acc__panel" id="acc-panel-${i}" role="region" aria-labelledby="acc-btn-${i}" hidden>
          <div class="acc__panel-inner"><p>${esc(f.resposta)}</p></div>
        </div>
      </div>`).join('');

    box.addEventListener('click', (e) => {
      const btn = e.target.closest('.acc__btn');
      if (!btn) return;
      const open = btn.getAttribute('aria-expanded') === 'true';
      $$('.acc__btn', box).forEach((b) => {
        b.setAttribute('aria-expanded', 'false');
        $('#' + b.getAttribute('aria-controls')).hidden = true;
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        $('#' + btn.getAttribute('aria-controls')).hidden = false;
      }
    });
  }

  /* =======================================================================
     12. CONTATO, LOCALIZAÇÃO E RODAPÉ
     ======================================================================= */
  function initContact() {
    // Só cidade (e bairro, se preenchido). O endereço exato vai pelo WhatsApp.
    const L = C.contato.localizacao;
    const place = (filled(L.bairro) ? L.bairro + ', ' : '') + `${L.cidade} – ${L.estado}`;
    const p = $('#contact-place'); if (p) p.textContent = place;
    const n = $('#contact-note');  if (n) n.textContent = L.texto;
    const cardCity = $('#loc-card-city');
    if (cardCity) cardCity.textContent = `em ${filled(L.bairro) ? L.bairro + ', ' : ''}${L.cidade}`;

    const hours = $('#contact-hours');
    if (hours) {
      hours.innerHTML = C.contato.horarios
        .map((h) => `<span class="contact__hours-line">${esc(h.dias)}${filled(h.horas) ? ': ' + esc(h.horas) : ''}</span>`).join('');
    }

    const wa = $('#contact-wa'); if (wa) wa.textContent = C.contato.whatsappExibicao;
    const ig = $('#contact-ig'); if (ig) ig.textContent = C.contato.instagramUsuario;

    const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
  }

  /* =======================================================================
     13. DADOS ESTRUTURADOS (JSON-LD) — SEO LOCAL
     ======================================================================= */
  function initSchema() {
    // Sem rua nem CEP: só cidade e estado (o endereço exato não é público)
    const L = C.contato.localizacao;
    const address = { '@type': 'PostalAddress', addressLocality: L.cidade, addressRegion: L.estado, addressCountry: 'BR' };

    const data = {
      '@context': 'https://schema.org',
      '@type': 'TattooParlor',
      name: C.marca.nome,
      description: C.marca.descricao,
      slogan: C.marca.assinatura,
      url: C.marca.siteUrl,
      image: C.marca.siteUrl + 'img/og-image.jpg',
      telephone: C.contato.telefoneInternacional,
      address,
      areaServed: `${C.marca.cidade} e região`,
      sameAs: [C.contato.instagramUrl]
    };
    const hours = (C.contato.horariosGoogle || []).filter(filled);
    if (hours.length) data.openingHours = hours;

    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(data);
    document.head.appendChild(s);
  }

  /* =======================================================================
     14. HEADER, MENU MOBILE E BOTÃO FLUTUANTE
     ======================================================================= */
  function initHeader() {
    const header = $('.header');
    const float = $('.wa-float');
    const hero = $('.hero');

    const onScroll = () => {
      const y = window.scrollY;
      // sem hero (página de flashes) o fundo da barra fica sempre: o listrado atrapalha a leitura
      header.classList.toggle('is-scrolled', !hero || y > 30);
      // sem hero (página de flashes): o botão aparece logo após começar a rolar
      if (float) float.classList.toggle('is-visible', y > (hero ? hero.offsetHeight * 0.8 : 160));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // link ativo no menu
    // só os links "#secao" desta página (em flashes.html eles apontam para a inicial)
    const links = $$('.nav__link').filter((a) => (a.getAttribute('href') || '').startsWith('#'));
    // observa todas as seções: nas que não estão no menu (ex.: depoimentos), nenhum link fica aceso
    const sections = $$('main section[id]');
    if (links.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      sections.forEach((s) => io.observe(s));
    }
  }

  function initMenu() {
    const toggle = $('.menu-toggle');
    const menu = $('#menu-mobile');
    if (!toggle || !menu) return;
    const closeBtn = $('.menu-mobile__close', menu);
    $$('.menu-mobile__list a', menu).forEach((a, i) => a.style.setProperty('--i', i));

    const open = () => {
      menu.hidden = false;
      document.body.classList.add('is-locked');
      toggle.setAttribute('aria-expanded', 'true');
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      closeBtn.focus();
    };
    const close = (returnFocus = true) => {
      menu.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      toggle.setAttribute('aria-expanded', 'false');
      setTimeout(() => { menu.hidden = true; }, reduceMotion.matches ? 0 : 350);
      if (returnFocus) toggle.focus();
    };

    toggle.addEventListener('click', open);
    closeBtn.addEventListener('click', () => close());
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'Tab') trapFocus(e, menu);
    });
    $$('a', menu).forEach((a) => a.addEventListener('click', () => close(false)));
  }

  /* =======================================================================
     15. ENTRADAS AO ROLAR, PARALLAX E SVG QUE SE DESENHA
     ======================================================================= */
  function initReveal() {
    // índice para o stagger
    // listas longas (ex.: todos os flashes) entram card a card; as curtas, inteiras
    const longLists = [];
    $$('[data-stagger]').forEach((list) => {
      const kids = Array.from(list.children);
      const long = kids.length > 12;
      if (long) longLists.push(list);
      kids.forEach((child, i) => child.style.setProperty('--i', long ? i % 3 : Math.min(i, 8)));
    });

    const targets = [
      ...$$('.reveal, .final'),
      ...$$('[data-stagger]').filter((l) => !longLists.includes(l)),
      ...longLists.flatMap((l) => Array.from(l.children))
    ];
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((t) => io.observe(t));
  }

  function initScrollEffects() {
    const parallax = $$('[data-parallax]');
    const draws = $$('.draw-on-scroll');
    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const still = reduceMotion.matches;

      // parallax: usa o retângulo do PAI (que não se move) para não "tremer"
      if (!still) {
        parallax.forEach((el) => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const speed = parseFloat(el.dataset.parallax) || 0;
          const offset = (r.top + r.height / 2 - vh / 2) * speed;
          el.style.setProperty('--py', `${offset.toFixed(1)}px`);
        });
      }

      // traço que se desenha conforme a rolagem
      draws.forEach((svg) => {
        if (still) { svg.style.setProperty('--p', 1); return; }
        const r = svg.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.75)));
        svg.style.setProperty('--p', p.toFixed(3));
      });
    };

    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* =======================================================================
     16. CURSOR CUSTOMIZADO (só desktop com mouse)
     ======================================================================= */
  function initCursor() {
    const cursor = $('.cursor');
    if (!cursor || !finePointer.matches || reduceMotion.matches) return;

    let x = -100, y = -100, cx = -100, cy = -100;
    const hoverSel = 'a, button, .media, label, select, input, textarea, [data-cursor]';

    window.addEventListener('mousemove', (e) => {
      x = e.clientX; y = e.clientY;
      cursor.classList.add('is-active');
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
    document.addEventListener('mouseover', (e) => {
      cursor.classList.toggle('is-hover', !!e.target.closest(hoverSel));
    });

    const loop = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* =======================================================================
     17. INICIALIZAÇÃO
     ======================================================================= */
  function init() {
    initLinks();
    initHero();
    initMarquee();
    initAbout();
    initProcess();
    initStyles();
    initPortfolio();
    initFlashes();
    initLightbox();
    initBio();
    initValues();
    initTestimonials();
    initForm();
    initCare();
    initFaq();
    initContact();
    initSchema();
    initHeader();
    initMenu();
    initReveal();
    initScrollEffects();
    initCursor();

    // Esc fecha o lightbox mesmo se o foco sair dele
    document.addEventListener('keydown', (e) => {
      const lb = $('#lightbox');
      if (e.key === 'Escape' && lb && !lb.hidden) closeLightbox();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
