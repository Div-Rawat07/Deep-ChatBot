/* ==========================================================================
   DeepChatBot – front-end logic
   Protocol (defined by server.js, unchanged):
     client -> server : { "type": "message", "message": "<text>" }
     server -> client : { "type": "response", "message": "<reply>" }
                        { "type": "error",    "message": "<reason>" }
   Modules: Socket · Chat · Pipeline · Scene (particles + parallax) · UI
   ========================================================================== */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

  /* ------------------------------------------------------------------ *
   * Socket: connection, auto-reconnect, status broadcasting
   * ------------------------------------------------------------------ */
  const Socket = (() => {
    const handlers = { open: [], close: [], message: [], state: [] };
    let ws = null;
    let attempt = 0;
    let timer = null;
    let state = 'connecting';

    // Override with window.DEEPCHAT_WS_URL = 'ws://host:port' if needed.
    function resolveUrl() {
      if (window.DEEPCHAT_WS_URL) return window.DEEPCHAT_WS_URL;
      const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
      if (!isHttp) return 'ws://localhost:3001'; // opened straight from disk
      const scheme = location.protocol === 'https:' ? 'wss' : 'ws';
      // Served by server.js (port 3001) -> same host. Live Server etc. -> port 3001.
      return location.port === '3001' ? `${scheme}://${location.host}` : `${scheme}://${location.hostname}:3001`;
    }

    const emit = (name, data) => handlers[name].forEach((fn) => fn(data));
    const setState = (s) => { state = s; emit('state', s); };

    function scheduleReconnect() {
      clearTimeout(timer);
      attempt += 1;
      timer = setTimeout(connect, clamp(600 * 2 ** (attempt - 1), 600, 8000));
    }

    function connect() {
      setState('connecting');
      try {
        ws = new WebSocket(resolveUrl());
      } catch (err) {
        setState('offline');
        scheduleReconnect();
        return;
      }
      ws.addEventListener('open', () => { attempt = 0; setState('online'); emit('open'); });
      ws.addEventListener('message', (ev) => {
        let data;
        try { data = JSON.parse(ev.data); } catch (_) { return; }
        emit('message', data);
      });
      ws.addEventListener('close', () => { setState('offline'); emit('close'); scheduleReconnect(); });
      ws.addEventListener('error', () => { try { ws.close(); } catch (_) { /* noop */ } });
    }

    return {
      url: resolveUrl,
      on: (name, fn) => handlers[name].push(fn),
      connect,
      get state() { return state; },
      isOpen: () => ws && ws.readyState === WebSocket.OPEN,
      send(text) {
        if (!this.isOpen()) return false;
        ws.send(JSON.stringify({ type: 'message', message: text }));
        return true;
      },
    };
  })();

  /* ------------------------------------------------------------------ *
   * Pipeline: lights up the "How it works" steps for real messages
   * ------------------------------------------------------------------ */
  const Pipeline = (() => {
    const flow = $('#flow');
    const steps = $$('.flow__step', flow);
    let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const light = (n) => steps.forEach((s, i) => s.classList.toggle('is-active', i < n && i === n - 1));
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    return {
      start() {
        clear();
        flow.classList.add('is-live');
        light(1); at(220, () => light(2)); at(520, () => light(3));
      },
      reply() { clear(); light(4); at(260, () => light(5)); at(1800, () => { light(0); flow.classList.remove('is-live'); }); },
      abort() { clear(); light(0); flow.classList.remove('is-live'); },
    };
  })();

  /* ------------------------------------------------------------------ *
   * Chat: rendering + send/receive
   * ------------------------------------------------------------------ */
  const Chat = (() => {
    const list = $('#chat-messages');
    const form = $('#chat-form');
    const input = $('#message-input');
    const sendBtn = $('#send-btn');
    const typing = $('#typing-indicator');
    const clearBtn = $('#clear-btn');
    const suggestions = $('#suggestions');

    const MIN_TYPING_MS = 550;   // keep the dots visible long enough to read as "typing"
    const REPLY_TIMEOUT_MS = 10000;
    const pending = [];          // FIFO of { sentAt, timeout } – replies come back in send order

    const GREETING = 'Hi, I’m DeepBot. Ask me anything. Try “hello”, “tell me a joke” or “who are you”.';

    const timeLabel = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const scrollDown = () => list.scrollTo({ top: list.scrollHeight, behavior: reducedMotion ? 'auto' : 'smooth' });
    const stickDown = () => { list.scrollTop = list.scrollHeight; };

    function addMessage(role, text, { animate = false, variant = '' } = {}) {
      const row = document.createElement('div');
      row.className = `msg msg--${role}${variant ? ` msg--${variant}` : ''}`;

      const mini = document.createElement('span');
      mini.className = 'msg__mini';
      mini.setAttribute('aria-hidden', 'true');
      mini.textContent = role === 'user' ? 'You' : '✦';
      if (role === 'user') mini.style.fontSize = '0.62rem';

      const body = document.createElement('div');
      const bubble = document.createElement('div');
      bubble.className = 'msg__bubble';
      const time = document.createElement('span');
      time.className = 'msg__time';
      time.textContent = timeLabel();
      body.append(bubble, time);
      row.append(mini, body);
      list.appendChild(row);

      if (animate && !reducedMotion && text.length > 0) typewrite(row, bubble, text);
      else bubble.textContent = text;
      scrollDown();
      return row;
    }

    // Types the reply out character by character (code-point safe for emoji), capped at ~1s.
    function typewrite(row, bubble, text) {
      const chars = Array.from(text);
      const step = clamp(1000 / chars.length, 8, 24);
      let i = 0;
      row.classList.add('is-typing');
      const tick = () => {
        i += 1;
        bubble.textContent = chars.slice(0, i).join('');
        stickDown();
        if (i < chars.length) setTimeout(tick, step);
        else row.classList.remove('is-typing');
      };
      tick();
    }

    function showTyping(on) {
      typing.hidden = !on;
      if (on) scrollDown();
    }

    function settle(settledFn) {
      const entry = pending.shift();
      if (entry) clearTimeout(entry.timeout);
      const wait = entry ? Math.max(0, MIN_TYPING_MS - (performance.now() - entry.sentAt)) : 0;
      setTimeout(() => {
        if (pending.length === 0) showTyping(false);
        settledFn(entry);
      }, wait);
    }

    function send(raw) {
      const text = String(raw || '').trim();
      if (!text) return false;

      if (!Socket.isOpen()) {
        addMessage('bot', 'Not connected to the server. Start it with “node server.js” – I’ll reconnect automatically.', { variant: 'error' });
        return false;
      }

      addMessage('user', text);
      Socket.send(text);
      input.value = '';

      sendBtn.classList.remove('is-sent');
      void sendBtn.offsetWidth; // restart the animation
      sendBtn.classList.add('is-sent');

      const entry = { sentAt: performance.now() };
      entry.timeout = setTimeout(() => {
        const i = pending.indexOf(entry);
        if (i === -1) return;
        pending.splice(i, 1);
        if (!pending.length) showTyping(false);
        Pipeline.abort();
        addMessage('bot', 'The server took too long to answer. Try again.', { variant: 'error' });
      }, REPLY_TIMEOUT_MS);
      pending.push(entry);

      showTyping(true);
      Pipeline.start();
      return true;
    }

    Socket.on('message', (data) => {
      if (data.type === 'response') {
        const receivedAt = performance.now(); // measure before the cosmetic typing delay
        settle((entry) => {
          if (entry) setLatency(Math.round(receivedAt - entry.sentAt));
          Pipeline.reply();
          addMessage('bot', data.message && data.message.length ? data.message : '…', { animate: true });
        });
      } else if (data.type === 'error') {
        settle(() => {
          Pipeline.abort();
          addMessage('bot', data.message || 'Something went wrong.', { variant: 'error' });
        });
      }
    });

    form.addEventListener('submit', (e) => { e.preventDefault(); send(input.value); input.focus(); });

    suggestions.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip-btn');
      if (!btn) return;
      if (!send(btn.textContent)) { input.value = btn.textContent; input.focus(); }
    });

    clearBtn.addEventListener('click', () => {
      list.innerHTML = '';
      addMessage('bot', GREETING);
      input.focus();
    });

    addMessage('bot', GREETING);
    return { send };
  })();

  /* ------------------------------------------------------------------ *
   * Connection status + latency read-outs
   * ------------------------------------------------------------------ */
  const STATE_LABEL = { online: 'Online', connecting: 'Connecting', offline: 'Offline – reconnecting' };
  function setLatency(ms) { $$('[data-latency]').forEach((el) => { el.textContent = ms; }); }

  Socket.on('state', (s) => {
    $$('[data-conn-label]').forEach((el) => { el.textContent = STATE_LABEL[s]; });
    $$('[data-conn-dot]').forEach((el) => { el.dataset.state = s; });
    $('#nav-status').dataset.state = s;
    $('#avatar-status').dataset.state = s;
    $('#chat-state').dataset.state = s;
  });
  $$('[data-ws-url]').forEach((el) => { el.textContent = Socket.url(); });

  /* ------------------------------------------------------------------ *
   * Scene: particles, parallax, cursor glow (one shared rAF loop)
   * ------------------------------------------------------------------ */
  const Scene = (() => {
    const canvas = $('#particles');
    const ctx = canvas.getContext('2d');
    const glow = $('#cursor-glow');
    const depthEls = $$('[data-depth]');
    const COLORS = ['139,92,246', '59,130,246', '34,211,238'];
    let w = 0, h = 0, dpr = 1, particles = [];
    let mx = 0, my = 0, tx = 0, ty = 0;       // parallax target / eased values (-0.5..0.5)
    let gx = innerWidth / 2, gy = innerHeight / 2, gtx = gx, gty = gy; // cursor glow
    let running = false;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = clamp(Math.round((w * h) / 22000), 28, 70);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.18, vy: -(Math.random() * 0.25 + 0.05),
        c: COLORS[(Math.random() * COLORS.length) | 0],
        a: Math.random() * 0.5 + 0.25, p: Math.random() * Math.PI * 2,
      }));
    }

    function drawParticles(t) {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx; p.y += p.vy;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        }
        const twinkle = 0.6 + 0.4 * Math.sin(t / 900 + p.p);
        const px = p.x + mx * 30 * p.r, py = p.y + my * 30 * p.r;
        const g = ctx.createRadialGradient(px, py, 0, px, py, p.r * 6);
        g.addColorStop(0, `rgba(${p.c},${p.a * twinkle})`);
        g.addColorStop(1, `rgba(${p.c},0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(px, py, p.r * 6, 0, 6.2832); ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${0.7 * twinkle})`;
        ctx.beginPath(); ctx.arc(px, py, p.r * 0.7, 0, 6.2832); ctx.fill();
      }
      // faint links between close particles
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < 11000) {
            ctx.strokeStyle = `rgba(${a.c},${(1 - d2 / 11000) * 0.16})`;
            ctx.beginPath(); ctx.moveTo(a.x + mx * 30 * a.r, a.y + my * 30 * a.r); ctx.lineTo(b.x + mx * 30 * b.r, b.y + my * 30 * b.r); ctx.stroke();
          }
        }
      }
    }

    function applyParallax() {
      const sy = Math.min(scrollY, 1400);
      for (const el of depthEls) {
        const d = parseFloat(el.dataset.depth) || 0;
        const x = mx * d * 46;
        const y = my * d * 46 - sy * d * 0.12;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
    }

    function frame(t) {
      if (!running) return;
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      gx += (gtx - gx) * 0.14; gy += (gty - gy) * 0.14;
      drawParticles(t);
      applyParallax();
      if (!coarsePointer) glow.style.transform = `translate3d(${gx.toFixed(0)}px, ${gy.toFixed(0)}px, 0)`;
      requestAnimationFrame(frame);
    }

    function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
    function stop() { running = false; }

    function init() {
      resize();
      let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
      document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
      if (!coarsePointer) {
        addEventListener('pointermove', (e) => {
          tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5;
          gtx = e.clientX; gty = e.clientY; glow.classList.add('is-on');
        }, { passive: true });
        document.addEventListener('pointerleave', () => glow.classList.remove('is-on'));
      }
      if (reducedMotion) { drawParticles(0); return; } // one static frame, no loop
      start();
    }
    return { init };
  })();

  /* ------------------------------------------------------------------ *
   * UI: scroll reveal, nav, progress bar, card spotlight
   * ------------------------------------------------------------------ */
  function initUI() {
    // Scroll reveal via IntersectionObserver
    const revealEls = $$('[data-reveal]');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-in'));
    }

    // Nav state + reading progress (passive, rAF-throttled)
    const nav = $('#nav');
    const bar = $('#progress');
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max, 0, 1) : 0})`;
        nav.classList.toggle('is-scrolled', scrollY > 24);
        ticking = false;
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Card spotlight follows the pointer
    $$('[data-spot]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    $('#year').textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------ */
  initUI();
  Scene.init();
  Socket.connect();
})();