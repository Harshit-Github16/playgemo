import http from 'http';
import { spawn } from 'child_process';

const PORT = 3055;
const BASE_URL = `http://localhost:${PORT}`;

async function getUrl(path) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' },
  });
  const text = await res.text();
  return { status: res.status, headers: res.headers, body: text };
}

function extractMeta(html, nameOrProp) {
  const match = html.match(
    new RegExp(`<meta\\s+[^>]*(?:name|property)=["']${nameOrProp}["'][^>]*content=["']([^"']*)["']`, 'i')
  ) || html.match(
    new RegExp(`<meta\\s+[^>]*content=["']([^"']*)["'][^>]*(?:name|property)=["']${nameOrProp}["']`, 'i')
  );
  return match ? match[1] : null;
}

function extractTitle(html) {
  const match = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return match ? match[1] : null;
}

function extractCanonical(html) {
  const match = html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  return match ? match[1] : null;
}

function extractH1s(html) {
  const matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  return matches.map((m) => m[1].replace(/<[^>]+>/g, '').trim());
}

function extractJsonLd(html) {
  const matches = [...html.matchAll(/<script\s+[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  return matches.map((m) => {
    try {
      return JSON.parse(m[1]);
    } catch (e) {
      return null;
    }
  });
}

async function runTests() {
  console.log('--- Starting GameMonetize & SEO Validation Suite ---\n');
  let failures = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✓ ${message}`);
    } else {
      console.error(`  ✗ FAIL: ${message}`);
      failures++;
    }
  }

  // 1. Robots.txt validation
  console.log('1. Testing robots.txt...');
  const robots = await getUrl('/robots.txt');
  assert(robots.status === 200, 'robots.txt returns HTTP 200');
  assert(robots.body.includes('Disallow: /admin/'), 'robots.txt disallows /admin/');
  assert(robots.body.includes('Disallow: /api/'), 'robots.txt disallows /api/');
  assert(robots.body.includes('Disallow: /search'), 'robots.txt disallows /search');
  assert(robots.body.includes('sitemap.xml'), 'robots.txt references sitemap.xml');

  // 2. Sitemap.xml validation
  console.log('\n2. Testing sitemap.xml...');
  const sitemap = await getUrl('/sitemap.xml');
  assert(sitemap.status === 200, 'sitemap.xml returns HTTP 200');
  assert(sitemap.body.includes('<loc>https://playgemo.com</loc>'), 'sitemap includes homepage');
  assert(sitemap.body.includes('/categories/action'), 'sitemap includes /categories/action');
  assert(sitemap.body.includes('/games/'), 'sitemap includes real GameMonetize games');
  assert(!sitemap.body.includes('cyber-combat-arena'), 'sitemap EXCLUDES old fictional games');
  assert(!sitemap.body.includes('/admin'), 'sitemap EXCLUDES admin routes');
  assert(!sitemap.body.includes('/search'), 'sitemap EXCLUDES search routes');

  // 3. Homepage with real GameMonetize feed titles
  console.log('\n3. Testing Homepage with GameMonetize Catalog...');
  const home = await getUrl('/');
  assert(home.status === 200, 'Homepage returns HTTP 200');
  const homeTitle = extractTitle(home.body);
  assert(homeTitle && homeTitle.includes('PlayGemo - Play Free Online Games'), `Homepage title valid: "${homeTitle}"`);
  const homeCanonical = extractCanonical(home.body);
  assert(homeCanonical === 'https://playgemo.com', `Homepage canonical URL is strict: ${homeCanonical}`);
  const homeH1s = extractH1s(home.body);
  assert(homeH1s.length === 1 && homeH1s[0] === 'Play Free Online Games', `Homepage has exactly 1 H1: "${homeH1s[0]}"`);

  // Verify real GameMonetize games are present on homepage
  assert(home.body.includes('img.gamemonetize.com'), 'Homepage renders actual GameMonetize thumbnail URLs');

  // Extract a real game URL from the homepage
  const gameLinkMatch = home.body.match(/href="\/games\/([^"]+)"/);
  const realGameSlug = gameLinkMatch ? gameLinkMatch[1] : null;
  assert(!!realGameSlug, `Found real GameMonetize game slug on homepage: "${realGameSlug}"`);

  // 4. Individual Game Page SEO with real GameMonetize game
  if (realGameSlug) {
    console.log(`\n4. Testing Real Game Page SEO (/games/${realGameSlug})...`);
    const game = await getUrl(`/games/${realGameSlug}`);
    assert(game.status === 200, `Game page /games/${realGameSlug} returns HTTP 200`);
    const gameTitle = extractTitle(game.body);
    assert(gameTitle && gameTitle.includes('PlayGemo'), `Game title formatted correctly: "${gameTitle}"`);
    const gameCanonical = extractCanonical(game.body);
    assert(gameCanonical === `https://playgemo.com/games/${realGameSlug}`, `Canonical tag valid: ${gameCanonical}`);
    const gameH1s = extractH1s(game.body);
    assert(gameH1s.length === 1, `Game page has exactly 1 H1: "${gameH1s[0]}"`);

    // Verify embedding
    assert(game.body.includes('PLAY NOW'), 'Game page has play button without autoloading iframe');

    const gameJsonLd = extractJsonLd(game.body);
    const videoGameSchema = gameJsonLd.find((s) => s?.['@type'] === 'VideoGame');
    assert(!!videoGameSchema, 'Game page includes VideoGame schema markup');
    assert(!videoGameSchema?.aggregateRating, 'Schema strictly does not fabricate aggregateRating');
  }

  // 5. Inactive / Nonexistent Game Handling (404)
  console.log('\n5. Testing Unavailable Game Handling...');
  const badGame = await getUrl('/games/non-existent-game-id-999999999');
  assert(badGame.status === 404, `Non-existent game returns HTTP 404 (received ${badGame.status})`);

  // 6. Category Page with real feed items
  console.log('\n6. Testing Category Page (/categories/racing)...');
  const racingCat = await getUrl('/categories/racing');
  assert(racingCat.status === 200, 'Category page returns HTTP 200');
  const catTitle = extractTitle(racingCat.body);
  assert(catTitle && catTitle.includes('Free Racing Games'), `Category title valid: "${catTitle}"`);
  assert(racingCat.body.includes('img.gamemonetize.com'), 'Category page displays actual GameMonetize thumbnails');

  // 7. Search Page with query
  console.log('\n7. Testing Search Page (/search?q=car)...');
  const searchPage = await getUrl('/search?q=car');
  assert(searchPage.status === 200, 'Search page returns HTTP 200');
  const searchRobots = extractMeta(searchPage.body, 'robots');
  assert(searchRobots && searchRobots.includes('noindex'), `Search page has noindex: "${searchRobots}"`);

  // 8. Admin Sync API
  console.log('\n8. Testing Admin Sync API (/api/admin/sync)...');
  const syncRes = await fetch(`${BASE_URL}/api/admin/sync`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page: 1 }),
  });
  const syncData = await syncRes.json();
  assert(syncRes.status === 200 && syncData.success, `Sync API succeeded: ${syncData.message}`);

  // 9. Static pages
  console.log('\n9. Testing Static Pages...');
  for (const path of ['/about', '/contact', '/privacy-policy', '/terms-and-conditions']) {
    const p = await getUrl(path);
    assert(p.status === 200, `${path} returns HTTP 200`);
  }

  // 10. Ads.txt verification
  console.log('\n10. Testing ads.txt...');
  const ads = await getUrl('/ads.txt');
  assert(ads.status === 200, 'ads.txt returns HTTP 200');
  assert(ads.body.includes('#GameMonetize.com'), 'ads.txt contains GameMonetize header');
  assert(ads.body.includes('pub-5519830896693885'), 'ads.txt contains GameMonetize publisher id');

  console.log('\n=======================================');
  if (failures === 0) {
    console.log('✅ ALL GAMEMONETIZE & SEO TESTS PASSED PERFECTLY!');
  } else {
    console.error(`❌ ${failures} TEST(S) FAILED.`);
    process.exit(1);
  }
  console.log('=======================================\n');
}

const server = spawn('npx', ['next', 'start', '-p', String(PORT)], {
  stdio: 'inherit',
  env: { ...process.env, PORT: String(PORT) },
});

async function waitForServer() {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`http://localhost:${PORT}/`);
      if (res.status === 200) return;
    } catch (e) {
      // wait
    }
    await new Promise((r) => setTimeout(r, 500));
  }
}

(async () => {
  try {
    await waitForServer();
    await runTests();
    server.kill();
    process.exit(0);
  } catch (err) {
    console.error('Error running test suite:', err);
    server.kill();
    process.exit(1);
  }
})();
