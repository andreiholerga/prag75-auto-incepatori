/**
 * Prag75 — Fetcher de fotografii reale din Wikipedia & Wikimedia Commons API
 * Populează /home/antigravity/src/data/photoMap.json pentru toate modelele din catalog.
 * Rulează cu: node /home/antigravity/scripts/fetch-photos.js
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BRAND_MAP } from '../src/data/brands.js';
import { MODELS_PART_1 } from '../src/data/modelsPart1.js';
import { MODELS_PART_2 } from '../src/data/modelsPart2.js';
import { MODELS_PART_3 } from '../src/data/modelsPart3.js';
import { MODELS_PART_4 } from '../src/data/modelsPart4.js';
import { MODELS_PART_5 } from '../src/data/modelsPart5.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PHOTO_MAP_PATH = path.resolve(__dirname, '../src/data/photoMap.json');

const USER_AGENT = 'Prag75Bot/2.0 (https://github.com/andreiholerga/prag75-auto-incepatori)';
const BATCH_SIZE = 45;

const BAD_FILENAME_RE =
  /(\.svg|(^|[_/\s.-])(logo|emblem|badge|flag|map|diagram|sketch|interior|cockpit|dashboard|engine|motor|wheel|trunk|crash|ncap|blueprint|patent|drawing|chart|graph|silhouette|stamp|poster|flyer|brochure|chassis|cutaway)([_/\s.-]|$))/i;

function isValidCarPhotoUrl(url, width, height) {
  if (!url || typeof url !== 'string') return false;
  if (!url.startsWith('https://')) return false;
  if (!url.includes('wikimedia.org')) return false;
  if (BAD_FILENAME_RE.test(url)) return false;
  if (!/\.(jpe?g|png|webp)(\?|$)/i.test(url.split('/').pop() || '')) {
    // Allow thumb URLs like .../720px-Car.jpg or .../720px-Car.JPG
    if (!/\.(jpe?g|png|webp)/i.test(url)) return false;
  }
  if (width && height && width < height * 0.95) return false;
  return true;
}

async function fetchJson(url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/json'
        }
      });
      if (res.status === 429 || res.status >= 500) {
        const delay = 1000 * attempt;
        await new Promise((r) => setTimeout(r, delay));
        continue;
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${url.slice(0, 120)}`);
      }
      return await res.json();
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 700 * attempt));
    }
  }
  return null;
}

async function queryWikipediaPageImages(titles) {
  const uniqueTitles = Array.from(new Set(titles.filter(Boolean)));
  const results = new Map();

  for (let i = 0; i < uniqueTitles.length; i += BATCH_SIZE) {
    const batch = uniqueTitles.slice(i, i + BATCH_SIZE);
    const params = new URLSearchParams({
      action: 'query',
      titles: batch.join('|'),
      prop: 'pageimages',
      format: 'json',
      pithumbsize: '720',
      redirects: '1'
    });
    const url = `https://en.wikipedia.org/w/api.php?${params.toString()}`;
    const data = await fetchJson(url);
    if (!data?.query) continue;

    // Build normalization + redirect map so original title maps cleanly to final page title
    const normMap = new Map();
    for (const n of data.query.normalized || []) {
      normMap.set(n.from, n.to);
    }
    const redirMap = new Map();
    for (const r of data.query.redirects || []) {
      redirMap.set(r.from, r.to);
    }

    const pageByTitle = new Map();
    for (const page of Object.values(data.query.pages || {})) {
      if (page.missing !== undefined) continue;
      if (page.thumbnail?.source && isValidCarPhotoUrl(page.thumbnail.source, page.thumbnail.width, page.thumbnail.height)) {
        pageByTitle.set(page.title, {
          url: page.thumbnail.source,
          width: page.thumbnail.width || 720,
          height: page.thumbnail.height || 480,
          sourceTitle: page.title
        });
      }
    }

    for (const orig of batch) {
      let cur = normMap.get(orig) || orig;
      cur = redirMap.get(cur) || cur;
      const found = pageByTitle.get(cur);
      if (found) {
        results.set(orig, found);
      }
    }

    await new Promise((r) => setTimeout(r, 150));
  }

  return results;
}

async function searchCommonsPhoto(queryText) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrnamespace: '6',
    gsrsearch: `${queryText} filetype:bitmap`,
    gsrlimit: '8',
    prop: 'imageinfo',
    iiprop: 'url|size|mime',
    iiurlwidth: '720',
    format: 'json'
  });
  const url = `https://commons.wikimedia.org/w/api.php?${params.toString()}`;
  const data = await fetchJson(url);
  if (!data?.query?.pages) return null;

  const pages = Object.values(data.query.pages).sort((a, b) => (a.index || 99) - (b.index || 99));
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    const mime = info.mime || '';
    if (!/^image\/(jpeg|png|webp)$/i.test(mime)) continue;
    const thumbUrl = info.thumburl || info.url;
    const w = info.thumbwidth || info.width || 0;
    const h = info.thumbheight || info.height || 0;
    if (w < 400 || h < 200) continue;
    if (w < h * 1.1) continue; // prefer landscape exterior shots
    if (BAD_FILENAME_RE.test(page.title || '') || BAD_FILENAME_RE.test(thumbUrl)) continue;
    return {
      url: thumbUrl,
      width: w,
      height: h,
      sourceTitle: page.title
    };
  }
  return null;
}

function buildCommonsQuery(model) {
  const brand = BRAND_MAP[model.brandSlug]?.name || model.brandSlug;
  const cleanBrand = brand.replace(/\s*\(.*?\)/g, '').replace('Škoda', 'Skoda').replace('Citroën', 'Citroen');
  const cleanName = model.name
    .replace(/\(.*?\)/g, ' ')
    .replace(/\/.*/g, '')
    .replace(/Grandtour|Sports Tourer|Variant|SW|Sportback|Active Tourer|Coupé|Tourer|Electric|Hybrid\+/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  const midYear = Math.round((model.yearStart + model.yearEnd) / 2);
  return `${cleanBrand} ${cleanName} ${midYear}`;
}

async function main() {
  const allTuples = [
    ...MODELS_PART_1,
    ...MODELS_PART_2,
    ...MODELS_PART_3,
    ...MODELS_PART_4,
    ...MODELS_PART_5
  ];
  const models = allTuples.map((t) => ({
    slug: t[0],
    brandSlug: t[1],
    name: t[2],
    yearStart: t[4],
    yearEnd: t[5],
    wikiTitle: t[8],
    fallbackWikiTitle: t[9]
  }));

  // Preserve already-verified entries from existing photoMap.json
  const photoMap = {};
  const validSlugs = new Set(models.map((m) => m.slug));
  try {
    const existingRaw = await fs.readFile(PHOTO_MAP_PATH, 'utf8');
    const existing = JSON.parse(existingRaw);
    for (const [slug, entry] of Object.entries(existing)) {
      if (validSlugs.has(slug) && entry?.url && isValidCarPhotoUrl(entry.url, entry.width, entry.height)) {
        photoMap[slug] = entry;
      }
    }
  } catch {
    // No existing photoMap.json yet
  }

  const toFetch = models.filter((m) => !photoMap[m.slug]);
  console.log(
    `🔍 Total models: ${models.length} | Cached valid photos: ${Object.keys(photoMap).length} | Fetching: ${toFetch.length}`
  );

  // Step 1: Query exact wikiTitle in batches of 45 for missing models
  const primaryTitles = toFetch.map((m) => m.wikiTitle);
  const primaryMap = await queryWikipediaPageImages(primaryTitles);
  console.log(`   Step 1 (exact wikiTitle): ${primaryMap.size} unique titles matched`);

  const urlUsageCount = new Map();
  for (const v of Object.values(photoMap)) {
    urlUsageCount.set(v.url, (urlUsageCount.get(v.url) || 0) + 1);
  }

  for (const m of toFetch) {
    const hit = primaryMap.get(m.wikiTitle);
    if (hit) {
      photoMap[m.slug] = hit;
      urlUsageCount.set(hit.url, (urlUsageCount.get(hit.url) || 0) + 1);
    }
  }

  // Step 2: For newly added models missing a primary hit OR sharing a generic URL with another generation,
  // search Wikimedia Commons with generation-specific queries!
  const needCommons = toFetch.filter(
    (m) => !photoMap[m.slug] || (urlUsageCount.get(photoMap[m.slug].url) || 0) > 1
  );
  console.log(`   Step 2 (Commons generation-specific lookup for ${needCommons.length} models)...`);

  const usedUrls = new Set(
    Object.entries(photoMap)
      .filter(([, v]) => (urlUsageCount.get(v.url) || 0) === 1)
      .map(([, v]) => v.url)
  );

  // Run Commons searches with controlled concurrency (6 at a time)
  const CONCURRENCY = 6;
  let commonsFound = 0;
  for (let i = 0; i < needCommons.length; i += CONCURRENCY) {
    const slice = needCommons.slice(i, i + CONCURRENCY);
    await Promise.all(
      slice.map(async (m) => {
        const queries = [
          buildCommonsQuery(m),
          `${(BRAND_MAP[m.brandSlug]?.name || m.brandSlug).replace(/\s*\(.*?\)/g, '')} ${m.name.replace(/\(|\)/g, '')}`,
          m.wikiTitle
        ];
        for (const q of queries) {
          try {
            const hit = await searchCommonsPhoto(q);
            if (hit && !usedUrls.has(hit.url)) {
              photoMap[m.slug] = hit;
              usedUrls.add(hit.url);
              commonsFound += 1;
              return;
            }
          } catch {
            // continue to next query
          }
        }
      })
    );
    await new Promise((r) => setTimeout(r, 120));
  }
  console.log(`   Step 2 matched ${commonsFound} distinct generation photos from Commons`);

  // Step 3: For any still-missing models, query fallbackWikiTitle on Wikipedia
  const stillMissing = models.filter((m) => !photoMap[m.slug]);
  if (stillMissing.length > 0) {
    console.log(`   Step 3 (fallbackWikiTitle for ${stillMissing.length} models)...`);
    const fallbackMap = await queryWikipediaPageImages(stillMissing.map((m) => m.fallbackWikiTitle));
    for (const m of stillMissing) {
      const hit = fallbackMap.get(m.fallbackWikiTitle);
      if (hit) {
        photoMap[m.slug] = hit;
      }
    }
  }

  // Step 4: Last-resort broader Commons search for anything still missing
  const finalMissing = models.filter((m) => !photoMap[m.slug]);
  if (finalMissing.length > 0) {
    console.log(`   Step 4 (broad Commons search for ${finalMissing.length} models)...`);
    for (const m of finalMissing) {
      const hit = await searchCommonsPhoto(m.fallbackWikiTitle);
      if (hit) {
        photoMap[m.slug] = hit;
      }
    }
  }

  // Sort keys deterministically
  const sortedPhotoMap = Object.fromEntries(
    Object.keys(photoMap)
      .sort()
      .map((k) => [k, photoMap[k]])
  );

  await fs.writeFile(PHOTO_MAP_PATH, `${JSON.stringify(sortedPhotoMap, null, 2)}\n`, 'utf8');

  const covered = Object.keys(sortedPhotoMap).length;
  const uniquePhotos = new Set(Object.values(sortedPhotoMap).map((v) => v.url)).size;
  const missingList = models.filter((m) => !sortedPhotoMap[m.slug]).map((m) => m.slug);

  console.log('═══════════════════════════════════════════════════════════');
  console.log(`✅ Photo fetch complete: ${covered}/${models.length} models (${((covered / models.length) * 100).toFixed(1)}%)`);
  console.log(`🖼️  Unique photo URLs: ${uniquePhotos}`);
  if (missingList.length > 0) {
    console.log(`⚠️  Missing (${missingList.length}): ${missingList.join(', ')}`);
  }
  console.log(`💾 Saved to ${PHOTO_MAP_PATH}`);
  console.log('═══════════════════════════════════════════════════════════');
}

main().catch((err) => {
  console.error('❌ fetch-photos failed:', err);
  process.exit(1);
});
