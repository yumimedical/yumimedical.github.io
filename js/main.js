/* ゆみメディカル鍼灸サロン — main.js（依存ライブラリなし） */
(() => {
  'use strict';

  /* ---- トップ：背景写真が読み込めたら演出を開始（最大2.5秒待つ） ---- */
  const hero = document.querySelector('.hero');
  if (hero) {
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      hero.classList.add('is-ready');
      setTimeout(() => typeLead(hero), 2500);
    };
    const img = new Image();
    img.onload = img.onerror = start;
    img.src = 'images/hero.jpg';
    if (img.complete) start();
    setTimeout(start, 2500);
  }

  /* ---- トップ見出し1行目：日本語入力の演出 ----
     ローマ字を打つ → かなになる（下線） → スペースで変換（ハイライト） → Enterで確定、を繰り返す */
  function typeLead(hero) {
    const done = () => hero.classList.add('is-typed');
    const wrap = hero.querySelector('.hero-type-wrap');
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    setTimeout(done, 15000); // 万一の保険

    const KANA = {
      a:'あ', i:'い', u:'う', e:'え', o:'お', ka:'か', ki:'き', ku:'く', ke:'け', ko:'こ',
      sa:'さ', si:'し', shi:'し', su:'す', se:'せ', so:'そ', za:'ざ', zi:'じ', zu:'ず', ze:'ぜ', zo:'ぞ',
      ta:'た', ti:'ち', tu:'つ', te:'て', to:'と', da:'だ', de:'で', do:'ど',
      na:'な', ni:'に', nu:'ぬ', ne:'ね', no:'の', ha:'は', hi:'ひ', hu:'ふ', he:'へ', ho:'ほ',
      ma:'ま', mi:'み', mu:'む', me:'め', mo:'も', ya:'や', yu:'ゆ', yo:'よ',
      ra:'ら', ri:'り', ru:'る', re:'れ', ro:'ろ', wa:'わ', wo:'を', '[':'「', ']':'」', '.':'。', '/':'・'
    };
    const toKana = (romaji) => {
      let out = '', buf = '';
      for (const ch of romaji) {
        buf += ch;
        for (;;) {
          if (KANA[buf]) { out += KANA[buf]; buf = ''; break; }
          if (buf.length >= 2 && buf[0] === buf[1] && buf[0] !== 'n') { out += 'っ'; buf = buf.slice(1); continue; }
          if (buf[0] === 'n' && buf.length >= 2 && !'aiueoy'.includes(buf[1])) { out += 'ん'; buf = buf.slice(buf[1] === 'n' ? 2 : 1); continue; }
          break;
        }
      }
      return out + buf;
    };
    const PHRASES = [
      { keys: '[dokohe', conv: '「どこへ' },
      { keys: 'ittemo', conv: '行っても' },
      { keys: 'kaizensinakatta', conv: '改善しなかった' },
      // 余韻：「・・・。」は1文字ずつ間を空けて打ち、変換せずにそのまま確定
      { keys: '///.]', conv: '・・・。」', gaps: [700, 750, 800, 950, 500], plain: true }
    ];

    const ime = document.createElement('span');
    ime.className = 'hero-ime';
    ime.setAttribute('aria-hidden', 'true');
    ime.innerHTML = '<span class="ime-done"></span><span class="ime-comp"></span><span class="ime-caret is-typing"><span class="ime-key">Enter ⏎</span></span>';
    wrap.appendChild(ime);
    const doneEl = ime.querySelector('.ime-done');
    const comp = ime.querySelector('.ime-comp');
    const caret = ime.querySelector('.ime-caret');
    const key = ime.querySelector('.ime-key');

    const steps = [];
    const at = (ms, fn) => steps.push([ms, fn]);
    let t = 0;
    PHRASES.forEach(({ keys, conv, gaps, plain }) => {
      for (let i = 1; i <= keys.length; i++) {
        if (gaps) t += gaps[i - 1];                                                // ゆっくり打つ
        const shown = toKana(keys.slice(0, i));
        at(t, () => { comp.className = 'ime-comp'; comp.textContent = shown; });
        if (!gaps) t += 55 + (i % 3) * 12;
      }
      if (plain) {
        t += 600;                                                                  // 変換せず、間をおいて確定
      } else {
        t += 120;
        at(t, () => { comp.className = 'ime-conv'; comp.textContent = conv; });   // スペースで変換
        t += 240;
      }
      at(t, () => { key.classList.add('is-on'); });                                // Enter を押す
      t += 110;
      at(t, () => { doneEl.textContent += conv; comp.textContent = ''; });        // 確定
      t += 150;
      at(t, () => { key.classList.remove('is-on'); });
      t += 30;
    });
    at(t, () => caret.classList.remove('is-typing'));
    t += 1500;                                                                     // 確定後、カーソルの点滅で余韻を残す
    at(t, () => { done(); ime.remove(); });
    steps.forEach(([ms, fn]) => setTimeout(fn, ms));
  }

  /* ---- ヘッダー：スクロール時の影 ---- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- モバイルメニュー ---- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('global-nav');
  const label = toggle.querySelector('.visually-hidden');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    label.textContent = open ? 'メニューを閉じる' : 'メニューを開く';
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 960px)').addEventListener('change', (mq) => { if (mq.matches) setMenu(false); });

  /* ---- 対応症状タブ（矢印キー対応） ---- */
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
  });

  /* ---- 保険負担割合の切り替え ---- */
  const ratioButtons = document.querySelectorAll('[data-ratio]');
  const prices = document.querySelectorAll('.js-price');
  ratioButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = btn.dataset.ratio;
      ratioButtons.forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
      prices.forEach((el) => { el.textContent = Number(el.dataset['p' + r]).toLocaleString('ja-JP'); });
    });
  });

  /* ---- スクロールで表示 ---- */
  const targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---- Instagram 最新投稿（Behold のフィードIDが設定されている場合のみ） ---- */
  const ig = document.getElementById('instagram-feed');
  if (ig && ig.dataset.feedId) {
    const w = document.createElement('behold-widget');
    w.setAttribute('feed-id', ig.dataset.feedId);
    ig.append(w);
    const s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://w.behold.so/widget.js';
    document.head.append(s);
  }

  /* ---- 著作権表記の年 ---- */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
