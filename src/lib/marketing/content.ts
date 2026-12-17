import { agentProfiles, modelProfiles } from './profiles';
import { costGuides } from './cost-guides';
export type GuideSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  steps?: { title: string; body: string; prompt?: string }[];
  bullets?: string[];
  links?: { label: string; href: string }[];
  table?: { caption: string; headers: string[]; rows: string[][] };
};
export type Guide = { slug: string; title: string; seoTitle: string; description: string; intro: string; sections: GuideSection[]; related: string[]; publishedAt?: string; updatedAt?: string };

export const claudeCodexGuideSlug = 'claude-code-and-codex';

export const guides: Guide[] = [
  {
    slug: 'agent-context-handoff', title: 'Switch agents. Keep context.',
    seoTitle: 'AI agent context handoff in Minaco',
    description: 'Learn how Minaco gathers visible conversation context and hands it to another native AI agent in the same workspace, with clear transfer boundaries.',
    intro: 'A different agent can take the next step without asking you to rebuild the whole brief. Minaco keeps the conversation together and passes relevant working context into the next native session.',
    sections: [
      { id: 'what-moves', title: 'What moves with you', paragraphs: ['Minaco gathers visible messages and tool activity from the conversation and prepares context for the next agent. The same workspace keeps project files available, while the conversation remains in one place.', 'The model-facing context has a size limit and favors recent work when a conversation is long. The visible conversation history and the context delivered to a model are not identical. Keep important decisions in a project file when you need a durable reference.'] },
      { id: 'handoff', title: 'Make the handoff', steps: [
        { title: 'Finish the current turn', body: 'Wait for the agent to finish and resolve any pending approval. A running tool or unanswered approval needs attention before you switch.' },
        { title: 'Choose the next agent', body: 'Use the Agent selector in the existing conversation. Choose an installed, ready agent and a model that is available for its account mode.' },
        { title: 'Give it the next step', body: 'Send a clear instruction, such as “Use the agreed plan to implement the first screen.” Minaco attaches the prepared context to the new agent’s first turn.' },
        { title: 'Review what it understood', body: 'For a complex task, ask the new agent to state the goal, important constraints and next action before it changes files.' },
      ] },
      { id: 'boundaries', title: 'What stays with the agent', bullets: ['Provider sign-ins, credentials and account permissions.', 'Private model reasoning and internal runtime state.', 'Running processes, pending approvals and native plugin internals.', 'Files outside the shared workspace and information that was never part of the visible conversation.'], paragraphs: ['The next agent uses its own tools, settings and approval policy. Switching does not convert one vendor’s native session into another vendor’s session.'] },
      { id: 'working-brief', title: 'Leave a useful working brief', paragraphs: ['Before a substantial handoff, ask the current agent to record the objective, decisions, constraints, files changed and remaining work. A short brief gives both you and the next agent an explicit checkpoint.', 'You might ask: “Save the decisions and next steps in the project notes, including anything still uncertain. The next agent will continue the implementation.”'] },
      { id: 'troubleshooting', title: 'If a switch is unavailable', paragraphs: ['Check for a running turn or pending approval first. Then confirm that the target agent is installed, ready and has an available model or connected account.', 'If preparing the target session fails, Minaco keeps the source agent active. Resolve the target setup before trying again. A failed start should not require you to erase the conversation.'] },
    ], related: ['claude-code-and-codex', 'one-subscription-multiple-agents'],
  },
  {
    slug: claudeCodexGuideSlug,
    title: 'How to use Claude Code and Codex together',
    seoTitle: 'How to Use Claude Code and Codex Together',
    description: 'Plan a pricing toggle in Claude Code, build it with Codex and review it in Minaco. Try the prompts, check the numbers and see what carries over when you switch.',
    intro: 'Start a conversation with Claude Code, then choose Codex in the same conversation to put the plan into practice. Try it with a single HTML file and two prices you can check by hand.',
    sections: [
      {
        id: 'setup', title: 'Get both agents ready',
        paragraphs: [
          'Install Minaco Desktop on Windows x64 or Mac and connect your Minaco account. Open Agent settings to install Claude Code and Codex. Choose an available model for each agent and complete any sign-in it requests.',
          'Open an empty folder as your workspace and start a conversation with Claude Code. Keep this folder and conversation open for the whole exercise.',
        ],
        links: [
          { label: 'Claude Code setup', href: '/agents/claude-code' },
          { label: 'Codex setup', href: '/agents/codex' },
        ],
      },
      {
        id: 'workflow', title: 'Build a pricing toggle',
        paragraphs: ['For this example, a fictional plan costs $15 a month with a 10% discount for annual billing. The goal is to switch between the monthly price and the full annual charge.'],
        steps: [
          {
            title: 'Ask Claude Code for a plan',
            body: 'Send this prompt. Check that the plan includes both billing periods and the discount calculation.',
            prompt: 'Plan a standalone pricing page in index.html with Monthly and Annual buttons. Start at $15 per month. Annual billing saves 10% over twelve months. Show the total due and its billing period. Give me a plan and three checks. Leave files untouched.',
          },
          {
            title: 'Switch to Codex',
            body: 'Wait for the turn to finish and resolve any pending approvals. Open the Agent selector in this conversation, choose Codex and select an available model. The prompt below relies on the plan Claude Code just wrote.',
            prompt: 'Restate the agreed prices and billing periods, then implement the plan in index.html. Use plain HTML, CSS and JavaScript with no external dependencies. Report what you checked and anything I need to verify in a browser.',
          },
          {
            title: 'Ask Claude Code to review the file',
            body: 'Once Codex finishes, select Claude Code again. Ask it to check the saved file against the original plan.',
            prompt: 'Read index.html and review the monthly and annual calculations against our plan. Check what happens after switching twice. Report any mismatch and leave the file unchanged.',
          },
        ],
      },
      {
        id: 'checks', title: 'Check the result',
        paragraphs: ['Open index.html in a browser. You can verify the result without a local server.'],
        bullets: [
          'On first load, the page shows $15 per month.',
          'Select Annual. Twelve months cost $180 before the discount. Subtract $18 and the page should show $162 per year.',
          'Return to Monthly, then choose Annual again. You should see $15 per month and then $162 per year. A lower annual total means the page may be applying the discount twice.',
        ],
      },
      {
        id: 'context', title: 'What carries over?',
        paragraphs: [
          'Both agents can work with the files in your chosen folder. Minaco prepares relevant visible messages and tool activity for the next agent. Long conversations can be shortened, so save important decisions in a project file and name it in the next prompt.',
          'Each agent keeps its own credentials, permissions and private reasoning. Running processes and pending approvals stay with the original session. If you cannot switch, finish the current turn, resolve approvals and check that the other agent has a working account and model.',
        ],
        links: [{ label: 'How to switch agents in Minaco', href: '/guidance#switch-agents' }],
      },
      {
        id: 'billing', title: 'Which account pays?',
        paragraphs: [
          'Check the account mode each time you switch. Supported Minaco-funded turns draw from your shared Credit balance. Personal-account turns follow that provider’s subscription, quotas and billing. Connecting one provider does not sign you in to the other.',
          'The context sent to the next agent can add input tokens. Compare the selected models’ rates and check your usage after the exercise to see what it cost.',
        ],
        links: [{ label: 'Compare model rates', href: '/pricing#model-rates' }],
      },
    ], related: ['agent-context-handoff', 'one-subscription-multiple-agents'],
  },
  {
    slug: 'one-subscription-multiple-agents', title: 'One subscription. Clear costs.',
    seoTitle: 'One subscription for multiple AI agents: Minaco Credits explained',
    description: 'Understand Minaco-funded agent usage, shared Credits, model rates and personal provider accounts before choosing a Minaco subscription.',
    intro: 'A Minaco plan gives you one shared Credit balance for supported funded usage across agents. Here is how that differs from connecting subscriptions you already have.',
    sections: [
      { id: 'included', title: 'What your plan covers', paragraphs: ['Your plan sets the included Credit allowance, supported model tiers and task limits. Eligible Minaco-funded turns use that shared balance rather than requiring a separate Minaco plan for each agent.', 'The agent directory and pricing page show the published catalog. An agent appearing in the directory does not mean every model or every native subscription feature is included.'] },
      { id: 'modes', title: 'Choose how a turn is funded', steps: [
        { title: 'Minaco-credit mode', body: 'Choose a funded model available to your plan and agent. Minaco records the usage and deducts Credits according to the applicable rate.' },
        { title: 'Personal-account mode', body: 'Connect an account supported by that agent. The provider’s separate subscription, quotas and billing apply. This does not turn that subscription into a shared entitlement for every agent.' },
      ], paragraphs: ['Connecting an external app can involve a separate service subscription or usage charge. Review the app and provider terms for any service you choose to connect.'] },
      { id: 'rates', title: 'Read a model rate', paragraphs: ['Rates are shown in Minaco Credits per one million tokens. Input is new text and context sent to a model. Cached input is reused context charged at the published cached rate. Output includes generated tokens and any reasoning tokens billed by the route.', 'A longer conversation or a larger context handoff can increase the next turn’s input. The same prompt can therefore cost different amounts with different models and amounts of context.', 'The published conversion is 1,000 Credits per US dollar. Your actual usage follows the model rate and the tokens billed, not a fixed price per message.'] },
      { id: 'plans', title: 'Select a plan for your workload', paragraphs: ['Compare the current monthly or annual price, included Credits, model tiers and task limits on the pricing page. Annual billing shows the annual charge and allowance; check those totals before paying.', 'Do not treat the number of concurrent or scheduled tasks as an unlimited usage allowance. Completed funded work still consumes Credits.'] },
      { id: 'balance', title: 'When the balance runs low', paragraphs: ['Review recent usage in My account. You can choose an available Credit pack or a different plan when you need more funded usage.', 'Purchased Credit packs remain on your account when you change plans. Personal provider accounts continue to follow their own limits. Check the checkout terms for the exact purchase you are making.'] },
      { id: 'before-starting', title: 'Before starting a large task', bullets: ['Check the agent, selected model and funding mode.', 'Look at the input, cached-input and output rates.', 'Keep the working context relevant to the task.', 'Review usage after a small representative task before scaling up.'] },
    ], related: ['agent-context-handoff', 'claude-code-and-codex'],
  },
  ...costGuides,
];

export const featuredAgents = agentProfiles;
export const publishedGuideSlugs = [claudeCodexGuideSlug, ...costGuides.map(guide => guide.slug)];

export const marketingPaths = ['/qwen4-max', '/models', ...modelProfiles.filter(m => m.id !== 'qwen/qwen4-max').map(m => `/models/${m.slug}`), '/agents', ...featuredAgents.map(a => `/agents/${a.slug}`), ...publishedGuideSlugs.map(slug => `/guides/${slug}`)];
