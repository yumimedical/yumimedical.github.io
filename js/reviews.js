/* ゆみメディカル鍼灸サロン — reviews.js
   Googleの口コミ（評価・レビュー）を表示します。

   ■ 使い方
   1. Google Cloud で「Maps JavaScript API」と「Places API (New)」を有効にし、APIキーを作成
      （キーの制限で「HTTPリファラー」にサイトのドメインを指定してください）
   2. 当院の Place ID を調べる
      https://developers.google.com/maps/documentation/places/web-service/place-id
   3. 下の apiKey と placeId に貼り付ける

   どちらかが空のとき、または読み込みに失敗したときは、
   「Googleで口コミを見る」ボタンだけが表示されます。
*/
(() => {
  'use strict';

  const GOOGLE_PLACES = {
    apiKey: '',   // 例: 'AIza...'
    placeId: '',  // 例: 'ChIJ...'
    maxReviews: 5 // Google が返すのは最大5件
  };

  const root = document.getElementById('google-reviews');
  if (!root || !GOOGLE_PLACES.apiKey || !GOOGLE_PLACES.placeId) return;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const stars = (rating) => {
    const wrap = el('span', 'stars');
    wrap.setAttribute('aria-label', `5点中${rating}点`);
    const fill = el('span', 'stars-fill');
    fill.style.width = `${Math.max(0, Math.min(5, rating)) / 5 * 100}%`;
    wrap.append(fill);
    return wrap;
  };

  const render = (place) => {
    const box = root.querySelector('.reviews-live');
    box.replaceChildren();

    if (typeof place.rating === 'number') {
      const summary = el('div', 'reviews-summary');
      summary.append(
        el('span', 'reviews-score', place.rating.toFixed(1)),
        stars(place.rating),
        el('span', 'reviews-count', `Googleの口コミ ${place.userRatingCount ?? 0}件`)
      );
      box.append(summary);
    }

    const list = el('ul', 'review-list');
    (place.reviews || []).slice(0, GOOGLE_PLACES.maxReviews).forEach((r) => {
      const li = el('li', 'review-card');
      const head = el('div', 'review-head');
      const author = r.authorAttribution || {};
      const name = author.uri ? el('a', 'review-author', author.displayName || 'Googleユーザー') : el('span', 'review-author', author.displayName || 'Googleユーザー');
      if (author.uri) { name.href = author.uri; name.target = '_blank'; name.rel = 'noopener'; }
      head.append(name, el('span', 'review-date', r.relativePublishTimeDescription || ''));
      li.append(head);
      if (typeof r.rating === 'number') li.append(stars(r.rating));
      if (r.text) li.append(el('p', 'review-text', r.text));
      list.append(li);
    });
    if (list.children.length) box.append(list);

    box.append(el('p', 'reviews-attribution', '口コミは Google マップに投稿されたものを表示しています（powered by Google）'));
    if (place.googleMapsURI) root.querySelector('.reviews-link').href = place.googleMapsURI;
    box.hidden = false;
  };

  window.__initGoogleReviews = async () => {
    try {
      const { Place } = await google.maps.importLibrary('places');
      const place = new Place({ id: GOOGLE_PLACES.placeId, requestedLanguage: 'ja' });
      await place.fetchFields({ fields: ['rating', 'userRatingCount', 'reviews', 'googleMapsURI'] });
      render(place);
    } catch (e) {
      console.warn('Googleの口コミを読み込めませんでした', e);
    }
  };

  /* 口コミ欄が画面に近づいてから読み込む（表示速度のため） */
  const load = () => {
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_PLACES.apiKey)}&loading=async&language=ja&region=JP&callback=__initGoogleReviews`;
    s.async = true;
    document.head.append(s);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); load(); }
    }, { rootMargin: '400px 0px' });
    io.observe(root);
  } else {
    load();
  }
})();
