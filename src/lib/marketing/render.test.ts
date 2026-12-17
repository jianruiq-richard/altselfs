import assert from 'node:assert/strict';
import test from 'node:test';
import type { MinacoProductCatalog } from '../minaco-product-catalog';
import { featuredAgents } from './content';
import { renderAgentDirectory, renderAgentPage, renderGuidancePage } from './render';

const catalog: MinacoProductCatalog = {
  generatedAt: '2026-11-14T00:00:00.000Z',
  plans: [],
  agents: [
    { id: 'codex', name: 'Codex', vendor: 'OpenAI', description: 'Code and complex tasks', status: 'experimental' },
    { id: 'gemini', name: 'Gemini CLI', vendor: 'Google', description: 'Work with Gemini locally', status: 'experimental' },
  ],
  models: [
    { provider: 'minaco-codex', model: 'gpt-test', label: 'GPT Test', engines: ['codex'], version: 'test', input: 1, cachedInput: 1, output: 1, unit: 'credits' },
  ],
  release: null,
  sources: { plans: 'minaco-billing', agentsAndModels: 'minaco-desktop-api', release: 'unavailable' },
};

test('agent directory presents a curated product choice instead of the internal engine catalog', () => {
  const html = renderAgentDirectory(catalog);

  assert.match(html, /Choose the right agent/);
  assert.match(html, /More agents in Minaco/);
  assert.match(html, /Minaco Credits available/);
  assert.match(html, /Use a supported provider account/);
  assert.match(html, /Early access/);
  assert.doesNotMatch(html, /Explore the catalog/);
  assert.doesNotMatch(html, /Experimental integration/);
  assert.doesNotMatch(html, /Published 2026-11-14/);
  assert.match(html, /href="\/guides\/claude-code-and-codex"/);
  assert.match(html, /href="\/agents\/cursor"/);
});

test('a catalog outage keeps all agent guides reachable without implying live availability', () => {
  const html = renderAgentDirectory({
    ...catalog,
    agents: [],
    models: [],
    sources: { ...catalog.sources, agentsAndModels: 'unavailable' },
  });
  assert.match(html, /live agent catalog is unavailable/);
  assert.doesNotMatch(html, /Minaco Credits available|Use a supported provider account|Early access|ItemList/);
  for (const agent of featuredAgents) {
    assert.ok(html.includes(`href="/agents/${agent.slug}"`), agent.slug);
  }
});

test('core agent pages explain how to verify their task and continue with another agent', () => {
  for (const [slug, task, next] of [
    ['claude-code', 'Plan a fix for a failed save', 'codex'],
    ['codex', 'Fix a bug with a regression test', 'cursor'],
    ['cursor', 'Review a retry flow in the CLI', 'claude-code'],
  ]) {
    const html = renderAgentPage(slug, catalog);
    assert.ok(html);
    assert.ok(html.includes(`<link rel="canonical" href="https://minaco.ai/agents/${slug}">`));
    assert.ok(html.includes(`<section id="first-task"><h2>${task}.`));
    assert.match(html, /How to verify the result/);
    assert.ok(html.includes(`href="/agents/${next}"`));
    assert.match(html, /href="\/guides\/claude-code-and-codex"/);
    assert.match(html, /href="\/guidance#usage"/);
  }
});

test('guidance explains the product without exposing account implementation details', () => {
  const html = renderGuidancePage();

  assert.match(html, /How to Use Minaco/);
  assert.match(html, /How to use Minaco\./);
  assert.match(html, /choose an agent first, then choose a model/);
  assert.match(html, /\/landing\/workflow-demo\.html/);
  assert.match(html, /Minaco Credits/);
  assert.match(html, /personal provider account/);
  assert.match(html, /those turns do not use Minaco Credits/);
  assert.match(html, /supported connectors available across its agent ecosystems/);
  assert.match(html, /Composio hosts connector authorization and credentials/);
  assert.match(html, /relevant visible conversation and working context/);
  assert.match(html, /Reference another conversation/);
  assert.match(html, /Select one or more conversations and add them to the composer/);
  assert.match(html, /Try for free/);
  assert.doesNotMatch(html, /Illustrative project content|availability depends/i);
  for (const slug of ['claude-code', 'codex', 'cursor']) {
    assert.ok(html.includes(`href="/agents/${slug}"`));
  }
  assert.match(html, /href="\/guides\/claude-code-and-codex"/);
  assert.doesNotMatch(html, /href="\/guides\/(agent-context-handoff|one-subscription-multiple-agents)"/);
  assert.doesNotMatch(html, /shared account|shared provider account|credential routing/i);
});

test('Antigravity has its own agent page with the funded models from the live catalog', () => {
  const html = renderAgentPage('antigravity', {
    ...catalog,
    agents: [{ id: 'antigravity', name: 'Google Antigravity', vendor: 'Google', description: 'Native standalone CLI', status: 'available' }],
    models: [{ provider: 'minaco-subscription-antigravity', model: 'gemini-4-neon', label: 'Gemini 4 Neon', engines: ['antigravity'], version: 'current', input: 820, cachedInput: 41, output: 4100, unit: 'credits' }],
  });
  assert.ok(html);
  assert.match(html, /Google Antigravity/);
  assert.match(html, /official standalone CLI/);
  assert.match(html, /Currently published funded models: Gemini 4 Neon/);
  assert.doesNotMatch(html, /No funded models|Gemini CLI|geminicli\.com/);
});
