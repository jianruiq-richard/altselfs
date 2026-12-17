import { websiteIconLinks } from '../brand-icons';
import type { MinacoProductCatalog } from '../minaco-product-catalog';
import { landingTemplate } from '../landing/template';
import { renderLandingAccount, type LandingAccount } from '../landing/account';
import { landingGoogleTag } from '../analytics/google-tag';
import { clarityScriptTag } from '../analytics/clarity';
import { claudeCodexGuideSlug, guides, featuredAgents, type Guide } from './content';
import { modelProfiles, reviewedAt } from './profiles';
import { canonicalOrigin, escapeHtml as e, jsonLd, pageMetadata } from './seo';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
const iconSymbols = landingTemplate.match(/<svg aria-hidden="true"[\s\S]*?<\/svg>/)![0];
const baseHeader = landingTemplate.match(/<header class="sitehead">[\s\S]*?<\/header>/)![0];
const footer = landingTemplate.match(/<footer class="footer">[\s\S]*?<\/footer>/)![0]
  .replaceAll('href="#home"', 'href="/"')
  .replaceAll('<a href="/guides">Guides</a>', '<a href="/guidance">Guidance</a>');

export function shell(path: string, title: string, description: string, content: string, account: LandingAccount | null, schema?: unknown) {
  const header = baseHeader.replaceAll('href="#home"', 'href="/"').replace('<a href="#demo">Workflows</a>', '').replaceAll('<a href="/guides">Guides</a>', '<a href="/guidance">Guidance</a>').replaceAll('href="#pricing"', 'href="/pricing"').replace('<a class="btn primary" href="/api/download">Get Minaco', '<a class="btn primary" href="/download">Get Minaco')
    .replace('__SERVER_ACCOUNT_ACTION__', () => renderLandingAccount(account))
    .replace('__SERVER_MOBILE_ACCOUNT__', account ? '<a class="mobilelogin" href="/account">My account</a>' : '<a class="mobilelogin" href="/sign-in?redirect_url=/account">Log in</a>');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark">${pageMetadata(path, title, description)}${websiteIconLinks}<link rel="stylesheet" href="/landing/marketing.css"><link rel="stylesheet" href="/landing/resources.css">${schema ? jsonLd(schema) : ''}${clarityScriptTag(process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID)}${landingGoogleTag()}</head><body class="resource-page">${iconSymbols}<a class="skip" href="#main">Skip to content</a>${header}<main id="main" class="resource-main">${content}</main>${footer}<script src="/landing/resources.js" defer></script></body></html>`
    .replaceAll('href="/guides/agent-context-handoff"', 'href="/guidance#switch-agents"')
    .replaceAll('href="/guides/one-subscription-multiple-agents"', 'href="/guidance#usage"');
}

export function renderGuidancePage(account: LandingAccount | null = null) {
  const path = '/guidance';
  const content = `
    <section class="resource-hero guidance-hero wrap">${crumbs([{ name: 'Guidance' }])}<h1>How to use Minaco.</h1><p>Use Minaco like the agent clients you already know: open a project, describe the task and review the result. The main difference is that you choose an agent first, then choose a model available to that agent.</p><div class="actions"><a class="btn primary" href="/download">Download Minaco Desktop ${arrow}</a><a class="text-link" href="#how-it-works">See the workflow ${arrow}</a></div></section>
    <section class="guidance-demo wrap" id="how-it-works" aria-labelledby="guidance-demo-title"><div class="guidance-demo-heading"><h2 id="guidance-demo-title">Different agents.<br>One continuous workflow.</h2><p>Watch one project move from research to a decision, a working prototype and a launch plan.</p></div><div class="guidance-demo-window"><div class="guidance-demo-status"><span id="guidance-demo-status">Codex · Find the facts</span><button id="guidance-demo-toggle" type="button" aria-pressed="false">Pause demo</button></div><iframe id="guidance-demo-frame" title="Animated example of a Minaco multi-agent workflow" sandbox="allow-scripts allow-same-origin allow-popups" src="/landing/workflow-demo.html" loading="eager"></iframe></div></section>
    <section class="guidance-path wrap" aria-label="How to use Minaco"><div class="guidance-path-heading"><h2>Agent first. Model second.</h2><p>The familiar chat-and-project workflow stays the same. Minaco adds a choice above the model: which native agent should do this part of the work?</p></div><div class="guidance-path-list"><article><h3>Open a project and choose an agent.</h3><p>Open your project folder. <span class="resource-note">Try <a href="/agents/claude-code">Claude Code</a> to plan a fix, <a href="/agents/codex">Codex</a> to implement it or <a href="/agents/cursor">Cursor CLI</a> to review the changes.</span> Choose an available model and review permission requests before the agent acts.</p><a class="text-link" href="/agents">Explore supported agents ${arrow}</a></article><article id="usage"><h3>Choose how usage is billed.</h3><p>Use models funded by your Minaco plan and eligible turns deduct from your Minaco Credits. Where supported, you can instead connect an eligible personal provider account; that provider’s subscription, quotas and billing apply, and those turns do not use Minaco Credits.</p><a class="text-link" href="/pricing">Compare plans and credits ${arrow}</a></article><article id="connectors"><h3>Connect the apps your agent needs.</h3><p>Minaco includes the supported connectors available across its agent ecosystems. Composio hosts connector authorization and credentials, while your agents use only the account access you approve. You can review and disconnect that access from your Minaco account.</p><a class="text-link" href="https://composio.dev/" target="_blank" rel="noopener noreferrer">How Composio protects connections ${arrow}</a></article><article id="switch-agents"><h3>Switch agents without starting over.</h3><p>Choose the next agent and one of its available models in the existing conversation. Minaco prepares the relevant visible conversation and working context for the new native session, while the same project files remain available.</p><a class="text-link" href="/guides/${claudeCodexGuideSlug}">Use Claude Code with Codex ${arrow}</a></article><article id="reference-conversation"><h3>Reference another conversation.</h3><p>Use “Reference conversation” when a new task needs context from work you completed elsewhere. Select one or more conversations and add them to the composer; Minaco brings their relevant visible context into the current conversation for the selected agent.</p><span class="guidance-boundary">Credentials, private reasoning, running processes and unresolved approvals are never attached as conversation context.</span></article></div></section>
    ${readingLinks(['claude-code-pricing', 'claude-code-alternatives', 'codex-alternatives'])}<section class="guidance-download wrap"><div><h2>Try Minaco on your computer.</h2><p>Bring one small project and see how it feels to keep your agents and work together.</p></div><div><a class="btn primary" href="/download">Download Minaco Desktop ${arrow}</a><small><strong>Try for free.</strong> Windows x64 · macOS 13 or later (Apple silicon or Intel).</small></div></section>
    <script src="/landing/guidance.js" defer></script>`;
  return shell(path, 'How to Use Minaco | Agents, Models, Connectors & Credits', 'Use Minaco like a familiar agent client: choose an agent and model, connect approved apps, switch agents, and reference context from another conversation.', content, account, [breadcrumbs([{ name: 'Guidance', path }]), { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to use Minaco', description: 'Start a Minaco project, choose an agent and model, connect approved apps, switch agents, and reference another conversation.', step: [{ '@type': 'HowToStep', name: 'Choose an agent and model' }, { '@type': 'HowToStep', name: 'Choose an account mode' }, { '@type': 'HowToStep', name: 'Connect approved apps' }, { '@type': 'HowToStep', name: 'Switch agents' }, { '@type': 'HowToStep', name: 'Reference another conversation' }] }]);
}

export function crumbs(items: { name: string; path?: string }[]) {
  return `<nav class="resource-crumbs" aria-label="Breadcrumb"><a href="/">Minaco</a>${items.map(item => `<span aria-hidden="true">/</span>${item.path ? `<a href="${item.path}">${e(item.name)}</a>` : `<span aria-current="page">${e(item.name)}</span>`}`).join('')}</nav>`;
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ name: 'Minaco', path: '/' }, ...items].map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: canonicalOrigin + item.path })) };
}

function readingLinks(slugs: string[]) {
  return `<section class="resource-related wrap"><h2>Keep going.</h2><div>${slugs.map(slug => {
    const guide = guides.find(g => g.slug === slug)!;
    const href = `/guides/${guide.slug}`;
    return `<a href="${href}"><span><strong>${e(guide.title)}</strong><small>${e(guide.description)}</small></span>${arrow}</a>`;
  }).join('')}</div></section>`;
}

export function closing(title = 'Bring your next project.') {
  return `<section class="resource-closing wrap"><div><h2>${title}</h2><p>Your agents. Your workspace. One place to continue.</p></div><a class="btn primary" href="/download">Download Minaco Desktop ${arrow}</a></section>`;
}

export function renderAgentDirectory(catalog: MinacoProductCatalog, account: LandingAccount | null = null) {
  const path = '/agents';
  const renderAgent = (agent: MinacoProductCatalog['agents'][number], featured = false) => {
    const feature = featuredAgents.find(a => a.id === agent.id);
    const funded = catalog.models.filter(m => m.engines.includes(agent.id));
    const description = feature?.overview || agent.description;
    const availability = funded.length ? 'Minaco Credits available'
      : catalog.models.length ? 'Use a supported provider account' : 'Check account options in Minaco';
    const status = agent.status === 'experimental' ? '<span class="agent-status">Early access</span>' : '';
    const href = feature ? `/agents/${feature.slug}` : '/download';
    const cta = feature ? `See how ${e(agent.name)} works` : 'Set up in Minaco';
    return `<article class="${featured ? 'agent-spotlight' : 'agent-choice'}"><div class="agent-choice-heading"><div><span>${e(agent.vendor)}</span><h3><a href="${href}">${e(agent.name)}</a></h3></div>${status}</div><p>${e(description)}</p><div class="agent-choice-footer"><span>${availability}</span><a class="text-link" href="${href}">${cta} ${arrow}</a></div></article>`;
  };
  // Editorial guides remain useful when the live catalog is partial or unavailable.
  const unlisted = featuredAgents.filter(profile => !catalog.agents.some(agent => agent.id === profile.id));
  const guideLinks = unlisted.map(profile => `<a href="/agents/${profile.slug}">${e(profile.name)}</a>`).join(' · ');
  const primaryIds = new Set(['codex', 'claude']);
  const primaryAgents = catalog.agents.filter(agent => primaryIds.has(agent.id));
  const additionalAgents = catalog.agents.filter(agent => !primaryIds.has(agent.id));
  const primary = primaryAgents.map(agent => renderAgent(agent, true)).join('');
  const additional = additionalAgents.map(agent => renderAgent(agent)).join('');
  return shell(path, 'Native AI Agents | Minaco', 'Explore the native AI agents published for Minaco. See funded model availability, learn how to get started, and continue your work between agents.', `
    <section class="resource-hero wrap">${crumbs([{ name: 'Agents' }])}<h1>Your agents.<br>One workspace.</h1><p>Choose the agent for the work in front of you. Keep your project and conversation together when it is time to switch.</p><div class="actions"><a class="btn primary" href="/download">Download Minaco Desktop ${arrow}</a><a class="text-link" href="/guides/agent-context-handoff">How context handoff works ${arrow}</a></div></section>
    <section class="resource-feature wrap"><div><h2>Native agents.<br>Shared momentum.</h2><p>Each agent keeps its own execution loop, tools and account boundaries. Minaco brings the workspace and visible working context together.</p><a class="text-link" href="/guides/${claudeCodexGuideSlug}">Try Claude Code with Codex ${arrow}</a></div><figure><img src="/landing/workflow-preview.webp" alt="Minaco conversation interface with a project workflow and agent selection" width="1200" height="760"><figcaption>An illustrative workflow in the Minaco interface.</figcaption></figure></section>
    <section class="resource-agent-directory wrap" aria-labelledby="agents-heading"><div class="resource-section-head"><div><h2 id="agents-heading">Choose the right agent<br>for the job.</h2><p>Start with Codex or Claude Code, then bring in another agent when the work calls for a different approach. Your project and working context stay together in Minaco.</p></div></div>${primary ? `<div class="agent-spotlights">${primary}</div>` : ''}${additional ? `<div class="agent-more"><div class="agent-more-heading"><h2>More agents in Minaco.</h2><p>Explore additional native agents and choose the account mode that fits your workflow.</p></div><div class="agent-choice-list">${additional}</div></div>` : ''}
      ${!catalog.agents.length ? '<p class="agent-directory-empty">The live agent catalog is unavailable. Check your account in Minaco for current options.</p>' : ''}
      ${guideLinks ? `<div class="agent-more"><h2>Agent guides.</h2><p class="resource-note">Read about these workflows and check availability in the app.</p><p class="resource-note">${guideLinks}</p></div>` : ''}
      <p class="resource-note">Agent, model, and account availability can vary by plan. Early-access integrations may have capability limitations. <a href="/guides/one-subscription-multiple-agents">See how accounts and Minaco Credits work.</a></p></section>
    ${readingLinks(['agent-context-handoff', 'one-subscription-multiple-agents'])}${closing()}`, account,
    [breadcrumbs([{ name: 'Agents', path }]), ...(catalog.agents.length ? [{
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'Minaco native agent catalog',
      itemListElement: catalog.agents.map((agent, i) => ({ '@type': 'ListItem', position: i + 1, name: agent.name })),
    }] : [])]);
}

export function renderAgentPage(slug: string, catalog: MinacoProductCatalog, account: LandingAccount | null = null) {
  const agent = featuredAgents.find(a => a.slug === slug);
  if (!agent) return null;
  const path = `/agents/${agent.slug}`;
  const example = agent.example;
  const next = example && featuredAgents.find(a => a.slug === example.nextAgent);
  const title = `${agent.name} in Minaco | ${example?.title ?? 'Native AI Agent Workspace'}`;
  const published = catalog.agents.find(a => a.id === agent.id);
  const fundedModels = catalog.models.filter(m => m.engines.includes(agent.id));
  return shell(path, title, agent.description, `
    <section class="resource-hero wrap">${crumbs([{ name: 'Agents', path: '/agents' }, { name: agent.name }])}<h1>${e(agent.name)}.<br>Same workspace.</h1><p>${e(agent.lead)}</p><div class="actions"><a class="btn primary" href="/download">Get Minaco Desktop ${arrow}</a><a class="text-link" href="#models">Models and accounts ${arrow}</a></div></section>
    <section class="resource-feature wrap"><div><h2>Keep the agent.<br>Continue the work.</h2><p>Minaco runs the native agent and keeps the project around it. When another agent takes over, relevant visible context travels with the conversation.</p><p>The next agent uses its own permissions and settings. Your provider credentials and private model state stay separate.</p></div><figure><img src="/landing/workflow-preview.webp" alt="Example of the shared conversation and project workspace in Minaco" width="1200" height="760"><figcaption>The shared Minaco workspace; example content shown.</figcaption></figure></section>
    <div class="resource-article wrap"><aside><nav aria-label="On this page"><a href="#overview">About the agent</a><a href="#setup">Get started</a><a href="#first-task">First task</a><a href="#models">Models and accounts</a><a href="#handoff">Switch agents</a></nav></aside><article>
      <section id="overview"><h2>What is ${e(agent.name)}?</h2><p>${e(agent.overview)}</p><h3>A workflow to try</h3><p>${e(agent.workflow)}</p><h3>Know the boundary</h3><p>${e(agent.boundary)}</p></section>
      <section id="setup"><h2>Get started.</h2><ol class="resource-steps"><li><h3>Install Minaco</h3><p>Run the Windows x64 installer or install the Mac app, then connect your Minaco account.</p></li><li><h3>Prepare ${e(agent.name)}</h3><p>Open the Agent settings, install ${e(agent.name)} if needed, and complete the setup shown in the app. ${published ? `The current catalog lists this integration as ${e(published.status)}.` : 'Confirm availability in the app before proceeding.'}</p></li><li><h3>Choose an account mode</h3><p>Select a Minaco-credit model available to your plan, or connect a supported personal account. The available choices are specific to ${e(agent.name)}.</p></li><li><h3>Open your workspace</h3><p>Choose the project folder, create a conversation and send a focused task. Review any approval requests before the agent acts.</p></li></ol></section>
      <section id="first-task"><h2>${e(example?.title ?? 'Start with a clear brief')}.</h2>
        <p>${example ? 'Try this prompt in a project with a profile editor, or adapt it to a form in your codebase.' : 'Give the agent a concrete goal and ask it to check the workspace before changing it.'}</p>
        <blockquote>${e(agent.prompt)}</blockquote>
        ${example ? `<h3>How to verify the result</h3><p>${e(example.verify)}</p>` : '<p>Review the plan and result against your own acceptance criteria. The agent’s available tools and connected services determine what it can do.</p>'}
      </section>
      <section id="models"><h2>Models and accounts.</h2><p>${fundedModels.length ? `Currently published funded models: ${fundedModels.map(m => { if (m.model === 'qwen/qwen4-max') return `<a href="/qwen4-max">${e(m.label)}</a>`; const profile = modelProfiles.find(p => p.id === m.model && p.provider === m.provider); return profile ? `<a href="/models/${profile.slug}">${e(m.label)}</a>` : e(m.label); }).join(', ')}.` : 'Check the available models and account modes inside Minaco.'}</p><p>Model access depends on your plan and current availability. Minaco-credit turns use your shared balance. Personal-account turns follow the provider’s own subscription, quotas and billing.</p><a class="text-link" href="/pricing#model-rates">See current model rates ${arrow}</a></section>
      <section id="handoff"><h2>Pass the work forward.</h2>
        ${next && example ? `<p>Ask <a href="/agents/${next.slug}">${e(next.name)}</a> to ${e(example.nextStep)}.</p>` : ''}
        <p>Finish the current turn, resolve pending approvals and choose a ready agent in the conversation’s Agent selector. Minaco prepares the visible working context for its next turn.</p><p>A long history can be shortened in the context sent to the model. Save important decisions in a project file and ask the next agent to confirm its understanding.</p><a class="text-link" href="/guides/agent-context-handoff">Read the handoff guide ${arrow}</a></section>
      <section id="sources"><h2>Read the source.</h2><p><a href="${e(agent.source.url)}" rel="external">${e(agent.source.title)}</a> — editorial facts checked ${reviewedAt}. The workflow examples on this page are Minaco suggestions, not vendor benchmarks.</p></section><p class="resource-note">${e(agent.name)} is developed by ${e(agent.vendor)}. Minaco is an independent workspace, not the vendor’s official desktop application. ${published ? `Catalog checked ${e(catalog.generatedAt.slice(0, 10))}.` : ''}</p>
    </article></div>${readingLinks([...(slug === 'claude-code' ? ['claude-code-pricing', 'claude-code-alternatives'] : slug === 'codex' ? ['codex-alternatives', 'claude-code-pricing'] : []), claudeCodexGuideSlug, 'one-subscription-multiple-agents'])}${closing()}`, account, breadcrumbs([{ name: 'Agents', path: '/agents' }, { name: agent.name, path }]));
}

export function renderGuideIndex(account: LandingAccount | null = null) {
  return shell('/guides', 'Guides to AI Agent Workflows & Credits | Minaco', 'Practical Minaco guides for agent context handoff, using Claude Code with Codex, and understanding one subscription across multiple AI agents.', `
    <section class="resource-hero wrap">${crumbs([{ name: 'Guides' }])}<h1>A better way<br>to keep going.</h1><p>Practical guides for your first project, your next agent and the work in between.</p></section>
    <section class="guide-index wrap" aria-label="Minaco guides">${guides.map((guide, i) => `<a class="guide-index-row" href="/guides/${guide.slug}"><div><span class="guide-category">${['Working context', 'Agent workflows', 'Subscriptions & usage'][i]}</span><h2>${e(guide.title)}</h2></div><p>${e(guide.description)}</p><span class="guide-open">Read guide ${arrow}</span></a>`).join('')}</section>
    <section class="resource-start wrap"><h2>New to Minaco?</h2><p>Start with the app, choose an agent and bring a small project. You can add more agents as your work grows.</p><div class="actions"><a class="btn primary" href="/download">Download Minaco Desktop ${arrow}</a><a class="text-link" href="/agents">Explore the agents ${arrow}</a></div></section>${closing()}`, account, breadcrumbs([{ name: 'Guides', path: '/guides' }]));
}

export function renderGuide(slug: string, account: LandingAccount | null = null) {
  const guide: Guide | undefined = guides.find(g => g.slug === slug);
  if (!guide) return null;
  const path = `/guides/${guide.slug}`;
  const sections = guide.sections.map(section => `
    <section id="${e(section.id)}">
      <h2>${e(section.title)}</h2>
      ${section.paragraphs?.map(p => `<p>${e(p)}</p>`).join('') ?? ''}
      ${section.steps ? `<ol class="resource-steps">${section.steps.map(step => `
        <li>
          <h3>${e(step.title)}</h3>
          <p>${e(step.body)}</p>
          ${step.prompt ? `<blockquote>${e(step.prompt)}</blockquote>` : ''}
        </li>`).join('')}</ol>` : ''}
      ${section.bullets ? `<ul>${section.bullets.map(b => `<li>${e(b)}</li>`).join('')}</ul>` : ''}
      ${section.table ? `<div class="guide-table" role="region" aria-label="${e(section.table.caption)}" tabindex="0"><table><caption>${e(section.table.caption)}</caption><thead><tr>${section.table.headers.map(header => `<th scope="col">${e(header)}</th>`).join('')}</tr></thead><tbody>${section.table.rows.map(row => `<tr>${row.map((cell, i) => i === 0 ? `<th scope="row">${e(cell)}</th>` : `<td>${e(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      ${section.links ? `<div class="actions">${section.links.map(link => `<a class="text-link" href="${e(link.href)}">${e(link.label)} ${arrow}</a>`).join('')}</div>` : ''}
    </section>`).join('');
  return shell(path, `${guide.seoTitle} | Minaco`, guide.description, `
    <section class="resource-hero resource-guide-hero wrap">${crumbs([{ name: 'Guidance', path: '/guidance' }, { name: guide.title }])}<h1>${e(guide.title)}</h1><p>${e(guide.intro)}</p><div class="resource-byline">By the Minaco team <span>Product guide</span>${guide.updatedAt ? `<time datetime="${e(guide.updatedAt)}">Updated ${e(guide.updatedAt)}</time>` : ''}</div></section>
    <div class="resource-article wrap"><aside><nav aria-label="On this page">${guide.sections.map(section => `<a href="#${e(section.id)}">${e(section.title)}</a>`).join('')}</nav><a class="text-link" href="/download">Get Minaco ${arrow}</a></aside><article>${sections}
    <div class="resource-reading-end"><p>Ready to use this in your own project?</p><a class="btn primary" href="/download">Download Minaco Desktop ${arrow}</a><a class="text-link" href="/pricing">Plans and current rates ${arrow}</a></div></article></div>${readingLinks(guide.related)}`, account, [breadcrumbs([{ name: 'Guidance', path: '/guidance' }, { name: guide.title, path }]), { '@context': 'https://schema.org', '@type': 'Article', headline: guide.title, description: guide.description, mainEntityOfPage: canonicalOrigin + path, author: { '@type': 'Organization', name: 'Minaco', url: canonicalOrigin }, publisher: { '@type': 'Organization', name: 'Minaco', url: canonicalOrigin }, inLanguage: 'en', ...(guide.publishedAt ? { datePublished: guide.publishedAt } : {}), ...(guide.updatedAt ? { dateModified: guide.updatedAt } : {}) }]);
}
