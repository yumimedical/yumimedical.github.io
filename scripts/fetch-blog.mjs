// ブログのRSS/Atomフィードを読み込み、data/blog.json に最新記事を書き出すスクリプト。
// GitHub Actions（.github/workflows/update-blog.yml）から定期実行されます。
// 手元で試す場合： BLOG_FEED_URL="https://example.com/feed" node scripts/fetch-blog.mjs
import { writeFile, mkdir, readFile } from 'node:fs/promises';

const FEED_URL = process.env.BLOG_FEED_URL || '';
const LIMIT = Number(process.env.BLOG_LIMIT || 5);
const OUT = new URL('../data/blog.json', import.meta.url);

if (!FEED_URL) {
  console.log('BLOG_FEED_URL が未設定のため、何もしません。');
  process.exit(0);
}

const res = await fetch(FEED_URL, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; site-feed-reader)' } });
if (!res.ok) throw new Error(`フィードを取得できませんでした: ${res.status} ${FEED_URL}`);
const xml = await res.text();

const decode = (s = '') => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&amp;/g, '&')
  .trim();

const tag = (block, name) => {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? decode(m[1]) : '';
};
const attr = (block, name, a) => {
  const m = block.match(new RegExp(`<${name}\\s[^>]*${a}=["']([^"']+)["'][^>]*>`, 'i'));
  return m ? decode(m[1]) : '';
};

const isAtom = /<feed[\s>]/i.test(xml) && !/<rss[\s>]/i.test(xml);
const blocks = xml.match(isAtom ? /<entry[\s>][\s\S]*?<\/entry>/gi : /<item[\s>][\s\S]*?<\/item>/gi) || [];

const all = blocks.map((b) => {
  const title = tag(b, 'title').replace(/<[^>]+>/g, '');
  let link = isAtom
    ? (b.match(/<link\s[^>]*rel=["']alternate["'][^>]*href=["']([^"']+)["']/i)?.[1]
       || b.match(/<link\s[^>]*href=["']([^"']+)["']/i)?.[1] || '')
    : tag(b, 'link');
  link = decode(link);
  const rawDate = tag(b, 'pubDate') || tag(b, 'published') || tag(b, 'updated') || tag(b, 'dc:date');
  const d = new Date(rawDate);
  const date = isNaN(d) ? '' : d.toISOString();

  // サムネイル：media:thumbnail → media:content → enclosure(画像) → 本文の最初の<img>
  let image = attr(b, 'media:thumbnail', 'url') || attr(b, 'media:content', 'url');
  if (!image) {
    const enc = b.match(/<enclosure\s[^>]*>/i)?.[0] || '';
    if (/type=["']image\//i.test(enc)) image = attr(enc, 'enclosure', 'url');
  }
  if (!image) {
    const body = tag(b, 'content:encoded') || tag(b, 'content') || tag(b, 'description') || tag(b, 'summary');
    image = body.match(/<img\s[^>]*src=["']([^"']+)["']/i)?.[1] || '';
  }
  if (!/^https:\/\//.test(image)) image = '';
  if (!/^https?:\/\//.test(link)) link = '';

  return { title, link, date, image };
})
  .filter((i) => i.title && i.link)
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

// 最新 LIMIT 件 ＋「診療カレンダー」の記事（新しい順に2件まで。件数からあふれても残す）
const calendars = all.filter((i) => /診療.*カレンダー/.test(i.title)).slice(0, 2);
const items = all.filter((i, n) => n < LIMIT || calendars.includes(i));

if (!items.length) throw new Error('記事を1件も読み取れませんでした。フィードのURLを確認してください。');

const json = JSON.stringify({ items }, null, 2) + '\n';
const prev = await readFile(OUT, 'utf8').catch(() => '');
if (prev === json) {
  console.log('変更なし');
} else {
  await mkdir(new URL('../data/', import.meta.url), { recursive: true });
  await writeFile(OUT, json);
  console.log(`${items.length} 件を書き出しました`);
}
