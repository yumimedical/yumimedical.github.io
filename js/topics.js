/* =========================================================
   Topics（お知らせ）：ブログ最新記事 + X の最新投稿
   - ブログ：GitHub Actions が作る data/blog.json を読み込んで表示
   - X：公式の埋め込みタイムライン。表示できない時はボタンだけを表示
   設定は index.html の <section id="topics"> の data-blog-url / data-x-user
   ========================================================= */
(() => {
  const root = document.getElementById('topics');
  if (!root) return;

  const blogUrl = (root.dataset.blogUrl || '').trim();
  const xUser = (root.dataset.xUser || '').trim().replace(/^@/, '');
  const blogBox = root.querySelector('.topics-blog');
  const xBox = root.querySelector('.topics-x');
  const footerLink = document.querySelector('.footer-nav a[href="#topics"]');

  const el = (name, cls, text) => {
    const e = document.createElement(name);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const show = () => { root.hidden = false; };

  /* ---------- お知らせバー（ヘッダー最上部・文字だけ） ---------- */
  // 最新3件を5秒ごとに切り替え。動きを減らす設定の端末では最新1件のみ。
  const renderTopbar = (items, fmt) => {
    const bar = document.querySelector('.topbar');
    const news = bar && bar.querySelector('.topbar-news');
    if (!news) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const links = items.slice(0, reduce ? 1 : 3).map((it, i) => {
      const a = el('a');
      a.href = it.link;
      a.target = '_blank';
      a.rel = 'noopener';
      if (i === 0) a.classList.add('is-active');
      else a.tabIndex = -1;
      if (it.date) a.append(el('time', 'topbar-date', fmt(it.date)));
      a.append(el('span', 'topbar-title', it.title));
      return a;
    });
    news.replaceChildren(...links);
    bar.hidden = false;
    document.documentElement.classList.add('has-topbar');
    if (links.length < 2) return;
    let cur = 0;
    let paused = false;
    news.addEventListener('mouseenter', () => { paused = true; });
    news.addEventListener('mouseleave', () => { paused = false; });
    news.addEventListener('focusin', () => { paused = true; });
    news.addEventListener('focusout', () => { paused = false; });
    setInterval(() => {
      if (paused || document.hidden) return;
      links[cur].classList.remove('is-active');
      links[cur].tabIndex = -1;
      cur = (cur + 1) % links.length;
      links[cur].classList.add('is-active');
      links[cur].removeAttribute('tabindex');
    }, 5000);
  };

  // 何も設定されていなければ、セクションもフッターのリンクも出さない
  if (!blogUrl && !xUser) {
    if (footerLink) footerLink.parentElement.remove();
    return;
  }

  /* ---------- ブログ ---------- */
  if (blogUrl) {
    root.querySelector('[data-role="blog-link"]').href = blogUrl;
    show();
    const list = root.querySelector('.topics-list');
    const fmt = (iso) => {
      const d = new Date(iso);
      if (isNaN(d)) return '';
      return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
    };
    fetch('data/blog.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(({ items: all = [] }) => {
        if (!all.length) throw new Error('empty');
        // 今月（日本時間）に投稿された記事だけを表示する
        const ym = (d) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit' }).format(d);
        const thisMonth = ym(new Date());
        // 例外：「診療カレンダー」の記事は先頭に出し、題名の月（例「1月の診療カレンダー」）の月末まで表示する。
        // 題名に月がなければ、投稿の翌月末まで表示する
        const isCalendar = (it) => /診療.*カレンダー/.test(it.title);
        const lastMonth = (it) => {
          const posted = ym(new Date(it.date));
          if (!isCalendar(it)) return posted;
          const [y, m] = posted.split('-').map(Number);
          const hit = it.title.normalize('NFKC').match(/(1[0-2]|[1-9])月/);
          let ahead = hit ? (Number(hit[1]) - m + 12) % 12 : 1;
          if (ahead > 6) ahead = 0; // 過ぎた月のカレンダー
          const n = y * 12 + (m - 1) + ahead;
          return `${Math.floor(n / 12)}-${String((n % 12) + 1).padStart(2, '0')}`;
        };
        const items = all
          .filter((it) => it.date && ym(new Date(it.date)) <= thisMonth && thisMonth <= lastMonth(it))
          .sort((a, b) => isCalendar(b) - isCalendar(a));
        if (!items.length) {
          list.replaceChildren(el('li', 'topics-none', '今月の投稿はまだありません。過去の記事はブログでご覧いただけます。'));
          return;
        }
        renderTopbar(items, fmt);
        list.replaceChildren(...items.slice(0, Number(list.dataset.limit || 5)).map((it) => {
          const li = el('li', 'topics-item');
          const a = el('a', 'topics-link');
          a.href = it.link;
          a.target = '_blank';
          a.rel = 'noopener';
          const thumb = el('span', 'topics-thumb');
          if (it.image) {
            const img = el('img');
            img.src = it.image;
            img.alt = '';
            img.loading = 'lazy';
            img.decoding = 'async';
            img.width = 160;
            img.height = 120;
            img.referrerPolicy = 'no-referrer'; // 画像の直リンク制限があるブログ対策
            img.addEventListener('error', () => img.remove());
            thumb.append(img);
          }
          const body = el('span', 'topics-body');
          if (it.date) {
            const t = el('time', 'topics-date', fmt(it.date));
            t.dateTime = it.date;
            body.append(t);
          }
          body.append(el('span', 'topics-title', it.title));
          a.append(thumb, body);
          li.append(a);
          return li;
        }));
      })
      .catch(() => blogBox.classList.add('is-empty'));
  } else {
    blogBox.remove();
  }

  /* ---------- X 埋め込みタイムライン ---------- */
  if (!xUser || !xBox) { if (xBox) xBox.remove(); return; }
  show();
  const profile = `https://x.com/${encodeURIComponent(xUser)}`;
  root.querySelector('[data-role="x-link"]').href = profile;
  root.querySelector('[data-role="x-label"]').textContent = `@${xUser} をXで見る`;
  const xFeed = root.querySelector('#x-timeline');

  const load = () => {
    const a = el('a', 'twitter-timeline', `@${xUser} のポスト`);
    a.href = `https://twitter.com/${encodeURIComponent(xUser)}?ref_src=twsrc%5Etfw`;
    a.dataset.height = xFeed.dataset.height || '560';
    a.dataset.chrome = 'noheader nofooter transparent';
    a.dataset.lang = 'ja';
    a.dataset.dnt = 'true';
    xFeed.append(a);
    const s = el('script');
    s.src = 'https://platform.twitter.com/widgets.js';
    s.async = true;
    s.charset = 'utf-8';
    document.body.append(s);
    // 一定時間内に表示されなければ（X側の仕様変更・ログイン要求など）、ボタンだけの表示に切り替え
    setTimeout(() => {
      const f = xFeed.querySelector('iframe');
      if (!f || f.offsetHeight < 100) xBox.classList.add('is-empty');
    }, 8000);
  };

  // スクロールで近づいたら読み込む（ページ表示を遅くしないため）
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); load(); }
    }, { rootMargin: '400px 0px' });
    io.observe(xBox);
  } else {
    load();
  }
})();
