import assert from 'node:assert/strict';
import test from 'node:test';
const base = process.env.SITE_URL || 'https://qeloratrading.com';
test('company information is public and old contact data is absent', async () => {
  const response = await fetch(`${base}/about`);
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const value of ['QELORA TRADING LLC', '60 E S TEMPLE ST STE 400', '84111', 'September 10, 2026', 'support@qeloratrading.com']) assert.ok(html.includes(value), value);
  assert.ok(!html.includes('555-0193'));
});
test('catalog and product HTML expose the approved inventory to crawlers', async () => {
  const response = await fetch(`${base}/api/products`);
  const { products } = await response.json();
  assert.equal(products.length, 111);
  assert.ok(products.every(p => p.variants.every(v => v.available)));
  const page = await fetch(`${base}/product/${products[0].id}`);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.ok(html.includes('<h1'));
  assert.ok(html.includes('application/ld+json'));
  assert.ok(html.includes(products[0].title));
});
test('fake account creation and login cannot succeed', async () => {
  for (const route of ['register', 'login']) {
    const response = await fetch(`${base}/api/auth/${route}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'qa@example.com', password: 'not-a-real-password' }) });
    assert.equal(response.status, 503);
    const body = await response.json();
    assert.ok(!body.token);
  }
});
test('robots and sitemap allow public discovery', async () => {
  const robots = await (await fetch(`${base}/robots.txt`)).text();
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('https://qeloratrading.com/sitemap.xml'));
  const xml = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.equal((xml.match(/<loc>https:\/\/qeloratrading.com\/product\//g) || []).length, 111);
});
