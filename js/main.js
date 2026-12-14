/* ゆみメディカル鍼灸サロン — main.js（依存ライブラリなし） */
(() => {
  'use strict';

  /* ---- トップ：背景写真が読み込めたら演出を開始（最大2.5秒待つ） ---- */
  const hero = document.querySelector('.hero');
  if (hero) {
    const start = () => hero.classList.add('is-ready');
    const img = new Image();
    img.onload = img.onerror = start;
    img.src = 'images/hero.jpg';
    if (img.complete) start();
    setTimeout(start, 2500);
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
