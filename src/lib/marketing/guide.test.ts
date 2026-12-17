import assert from 'node:assert/strict';
import test from 'node:test';
import { GET } from '../../app/guides/[[...slug]]/route';
import { claudeCodexGuideSlug, marketingPaths } from './content';

function requestGuide(slug?: string[]) {
  const url = new URL(['/guides', ...(slug ?? [])].join('/'), 'https://minaco.ai');
  url.search = '?utm_source=referral&term=claude%20code';
  return GET(new Request(url), { params: Promise.resolve({ slug }) });
}

test('Claude Code and Codex guide has a standalone indexable response and a reproducible exercise', async (t) => {
  const previous = process.env.MINACO_WEBSITE_PREVIEW;
  process.env.MINACO_WEBSITE_PREVIEW = '1';
  t.after(() => {
    if (previous === undefined) delete process.env.MINACO_WEBSITE_PREVIEW;
    else process.env.MINACO_WEBSITE_PREVIEW = previous;
  });

  const response = await requestGuide([claudeCodexGuideSlug]);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /^text\/html/);
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
  assert.equal(response.headers.has('x-robots-tag'), false);
  const html = await response.text();
  const path = '/guides/claude-code-and-codex';
  assert.deepEqual(marketingPaths.filter(url => url.startsWith('/guides/')), [path]);
  assert.match(html, /<link rel="canonical" href="https:\/\/minaco.ai\/guides\/claude-code-and-codex">/);
  assert.doesNotMatch(html, /noindex|href="\/guides(?:\/|")/);
  assert.equal(html.match(/<h1>/g)?.length, 1);
  assert.match(html, /<h1>.*Claude Code and Codex.*<\/h1>/);
  assert.equal(html.match(/<blockquote>/g)?.length, 3);
  assert.match(html, /\$162 per year/);
  for (const href of ['/agents/claude-code', '/agents/codex', '/guidance', '/pricing', '/download']) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  const structured = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
  assert.ok(structured);
  const [breadcrumbs, article] = JSON.parse(structured[1]);
  assert.equal(breadcrumbs.itemListElement[1].item, 'https://minaco.ai/guidance');
  assert.equal(article.mainEntityOfPage, 'https://minaco.ai' + path);
});

test('retired guide URLs preserve campaign parameters before the destination fragment', async () => {
  for (const [slug, fragment] of [
    [undefined, ''],
    [['agent-context-handoff'], '#switch-agents'],
    [['one-subscription-multiple-agents'], '#usage'],
  ] as const) {
    const response = await requestGuide(slug && [...slug]);
    assert.equal(response.status, 308);
    assert.equal(response.headers.get('location'), '/guidance?utm_source=referral&term=claude%20code' + fragment);
  }
});

test('unknown and nested guide URLs return a non-indexable 404', async () => {
  for (const slug of [['does-not-exist'], ['toString'], [claudeCodexGuideSlug, 'extra'], ['agent-context-handoff', 'extra']]) {
    const response = await requestGuide(slug);
    assert.equal(response.status, 404);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex');
    assert.equal(response.headers.has('location'), false);
  }
});
