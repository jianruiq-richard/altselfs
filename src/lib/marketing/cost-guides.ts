import type { Guide } from './content';

const publishedAt = '2026-12-17';
const pricingSource = { label: 'Anthropic pricing, checked December 17, 2026', href: 'https://www.anthropic.com/pricing' };
const usageSource = { label: 'Claude Code cost and usage documentation', href: 'https://code.claude.com/docs/en/costs' };
const codexSource = { label: 'OpenAI Codex plans, usage and API billing', href: 'https://developers.openai.com/codex/pricing/' };
const qwenSource = { label: 'Qwen Code documentation', href: 'https://qwenlm.github.io/qwen-code-docs/' };
const deepseekSource = { label: 'DeepSeek Harness source and documentation', href: 'https://github.com/deepseek-ai/deepseek-harness' };
const antigravitySource = { label: 'Google Antigravity documentation', href: 'https://antigravity.google/docs/' };

export const costGuides: Guide[] = [
  {
    slug: 'claude-code-pricing',
    title: 'Claude Code pricing and the cost of a finished task',
    seoTitle: 'Claude Code Pricing and Costs Explained',
    description: 'Understand Claude subscriptions, API billing and Minaco Credits. Work through a token budget and compare planning with Claude and execution with Qwen or DeepSeek.',
    intro: 'Claude Code can be funded through different accounts. Start by identifying which account pays, then measure the cost of completing and checking a task. This guide explains the choices and gives you a budget you can calculate yourself.',
    publishedAt, updatedAt: publishedAt,
    sections: [
      {
        id: 'quick-answer', title: 'How much does Claude Code cost?',
        paragraphs: [
          'Anthropic’s pricing page lists Claude Code in Pro, Max and Ultra. On December 17, 2026, Pro costs $20 per month with monthly billing, or $200 paid up front for a year. Max is $100 per month and Ultra is $200 per month. Prices exclude applicable tax and features can vary by plan and region.',
          'These are Anthropic subscription prices. API usage and usage funded by Minaco follow their own billing rules. A dollar figure shown as an estimated API cost in Claude Code can differ from the amount charged to a subscription account.',
        ],
        table: { caption: 'Anthropic individual plans checked December 17, 2026. Follow the source for current allowances and terms.', headers: ['Plan', 'Displayed price', 'Check before choosing'], rows: [
          ['Pro', '$20/month or $200/year paid up front', 'Model access, usage allowances and extra usage settings'],
          ['Max', '$100/month', 'Included usage, eligible features and usage credit terms'],
          ['Ultra', '$200/month', 'Account eligibility, usage policies and included features'],
        ] },
        links: [pricingSource, usageSource],
      },
      {
        id: 'billing', title: 'Identify the account paying for your work',
        paragraphs: [
          'With an eligible personal Claude account, work follows that provider’s subscription and quotas. API credentials use the API billing attached to those credentials. Review the account selected by the runtime, especially after changing credentials or enabling extra usage.',
          'In Minaco, a supported Minaco-funded model deducts Credits from your shared balance. An eligible personal-account turn follows the connected provider’s billing. Buying a Minaco plan does not purchase every provider’s original subscription or every feature of its standalone app.',
          'Choose a budget for the account mode you actually use. A monthly subscription, a token-rate estimate and a balance of Minaco Credits describe different parts of the bill.',
        ],
        links: [{ label: 'Minaco plans and model rates', href: '/pricing' }, { label: 'Claude Code setup in Minaco', href: '/agents/claude-code' }],
      },
      {
        id: 'cost-drivers', title: 'What increases the cost of a coding task?',
        paragraphs: [
          'The model receives more than your latest sentence. Project instructions, conversation history, files, search results and tool output can contribute input tokens. Generated code, explanations and billable reasoning can contribute output tokens. Cached input, cache writes and long-context tiers may have separate rates.',
          'A retry adds another attempt. Asking several agents to review the same work can add useful checks and additional inference. A context handoff can also increase the next agent’s input. Record the whole task through acceptance so you can see what each stage contributed.',
          'For a standard token estimate, multiply each billed token category by its rate per million and divide by one million, then add the categories. Include provider-specific charges when applicable. The usage record is the reference for the actual billed work.',
        ],
        links: [usageSource, { label: 'Compare current Minaco rates', href: '/pricing#model-rates' }],
      },
      {
        id: 'worked-budget', title: 'A worked budget for planning and execution',
        paragraphs: [
          'Consider an illustrative budget with 20,000 new input tokens and 2,000 output tokens for planning, followed by 80,000 input tokens and 8,000 output tokens for execution. The table uses published Minaco standard-context rates checked on December 17, 2026.',
          'Claude Sonnet 5.5 is 3,800 input and 19,000 output Credits per million tokens. The planning budget therefore uses 114 Credits. Qwen3.8 Flash is 300 input and 940 output Credits per million, so the execution budget uses 31.52 Credits. DeepSeek V4.1 Flash (1017) is 600 input and 2,400 output Credits per million, giving an execution budget of 67.20 Credits.',
        ],
        table: { caption: 'Illustrative token-rate calculation in Minaco Credits. This is a budget estimate, not a measured task result.', headers: ['Plan and execution models', 'Planning', 'Execution', 'Total Credits'], rows: [
          ['Sonnet 5.5 throughout', '114', '456', '570'],
          ['Sonnet 5.5, then Qwen3.8 Flash', '114', '31.52', '145.52'],
          ['Sonnet 5.5, then DeepSeek V4.1 Flash (1017)', '114', '67.20', '181.20'],
        ] },
        links: [{ label: 'Published Minaco model rates', href: '/pricing#model-rates' }, { label: 'Qwen Code', href: '/agents/qwen-code' }, { label: 'DeepSeek Harness', href: '/agents/deepseek-harness' }],
      },
      {
        id: 'measure-results', title: 'Compare completed work before choosing a cheaper model',
        paragraphs: [
          'The budget holds token counts constant across models. Real runs can differ in context length, output, caching, tool use and retries. The table excludes plan charges, cache charges, long-context surcharges, extra review and other service costs. It does not establish equal quality or a saving you will receive.',
          'A lower-priced model can need more attempts. A premium model can finish sooner. Even Codex offers several price levels, so compare the selected model and account mode instead of assigning one price to an entire agent.',
        ],
        steps: [
          { title: 'Choose one task and acceptance test', body: 'Use a bounded feature or bug fix in a clean copy of your project. Save the original state and the exact checks the result must pass.' },
          { title: 'Record an all-in baseline', body: 'Run the task with one available model. Record model, account mode, total usage, elapsed time, retries and whether the same checks pass.' },
          { title: 'Try a staged workflow', body: 'Ask Claude Code to prepare the plan and acceptance criteria. After the turn finishes, select a ready Qwen Code or DeepSeek Harness session in the same conversation and continue the scoped implementation.' },
          { title: 'Include verification in the total', body: 'Inspect the diff and run the acceptance tests. Include review, fixes and handoff context in the second workflow’s cost. Keep the result that meets your quality and budget requirements.' },
        ],
        links: [{ label: 'Claude Code alternatives for different workloads', href: '/guides/claude-code-alternatives' }, { label: 'How context moves between agents', href: '/guidance#switch-agents' }],
      },
      {
        id: 'common-questions', title: 'Common questions about Claude Code costs',
        steps: [
          { title: 'Does one subscription mean unlimited use?', body: 'Minaco plans have included Credits, model access and task limits. Supported funded work deducts from that balance. Review the plan and any additional purchases before starting a large task.' },
          { title: 'Does an unused Claude allowance transfer into Minaco Credits?', body: 'Personal provider allowances and Minaco Credits are separate. Personal-account turns follow the provider’s terms. Check both account modes when you compare a fixed subscription with funded usage.' },
          { title: 'Can I avoid paying for unnecessary context?', body: 'Keep a concise task brief, reference only relevant files and save key decisions in the project. Inspect usage before and after a larger handoff. Follow the runtime’s guidance on caching and compaction.' },
        ],
        links: [usageSource, { label: 'Choose a Minaco plan', href: '/pricing' }],
      },
    ],
    related: ['claude-code-alternatives', 'codex-alternatives', 'claude-code-and-codex'],
  },
  {
    slug: 'claude-code-alternatives',
    title: 'Claude Code alternatives for your next coding task',
    seoTitle: 'Claude Code Alternatives for Cost, Coding and Agent Workflows',
    description: 'Compare Codex, Qwen Code, DeepSeek Harness and Antigravity as Claude Code alternatives. Choose by task, model price, account mode and verification needs.',
    intro: 'You may want a different model price, another approach to implementation or a way to continue after reaching a usage allowance. Start with the task you need to finish. The right alternative depends on the runtime, model, account and quality checks you choose.',
    publishedAt, updatedAt: publishedAt,
    sections: [
      {
        id: 'quick-comparison', title: 'Which alternative fits your reason for switching?',
        paragraphs: [
          'A coding agent is the software that reads files, calls tools and manages the work. The model supplies inference, while the account determines available models, billing and quotas. Comparing agent names alone hides those differences.',
          'The options below describe useful evaluation tasks. They are editorial suggestions based on the products’ documented workflows. We have not ranked these tools with a common benchmark or verified equal quality at a lower cost.',
        ],
        table: { caption: 'A shortlist by task. Verify model access and current terms in the chosen client.', headers: ['Option', 'A useful task to evaluate', 'What to check'], rows: [
          ['Codex', 'Implement an approved plan and run the existing tests', 'Selected GPT model, permissions and ChatGPT or API account mode'],
          ['Qwen Code', 'Make a scoped change with explicit input and output examples', 'Model route, API or account setup, retry rate and diff quality'],
          ['DeepSeek Harness', 'Investigate and fix a reproducible defect', 'Preview status, available tools and the exact DeepSeek model'],
          ['Google Antigravity', 'Run a project workflow with its documented agent tools', 'CLI versus other clients, chosen model and provider quotas'],
          ['Minaco', 'Keep several native agents around one project and conversation', 'Supported integrations, funding mode and handoff boundaries'],
        ] },
        links: [{ label: 'All Minaco agent guides', href: '/agents' }, { label: 'Understand Claude Code costs first', href: '/guides/claude-code-pricing' }],
      },
      {
        id: 'codex', title: 'Codex for implementing and checking a plan',
        paragraphs: [
          'OpenAI’s Codex CLI works with a local codebase. It can inspect files, make edits and run commands under its permission settings. Choose a small change, ask it to identify the project’s checks and review the resulting diff.',
          'Use an available ChatGPT account or API setup according to the client’s supported modes. Included plan usage and API-key charges have separate rules. Minaco-funded Codex turns use a model available to your Minaco plan.',
          'If Claude Code already produced a good plan, save the constraints and acceptance tests before the handoff. Ask Codex to restate them before implementation. This preserves an opportunity to catch a misunderstanding early.',
        ],
        links: [{ label: 'OpenAI Codex CLI documentation', href: 'https://developers.openai.com/codex/cli/' }, codexSource, { label: 'Set up Codex in Minaco', href: '/agents/codex' }],
      },
      {
        id: 'qwen', title: 'Qwen Code for a clearly specified implementation',
        paragraphs: [
          'Qwen Code is an open-source harness for repository work in a terminal. Its documentation describes model selection, tools and an execution environment. A practical first comparison is a parser change, a small UI interaction or a test with concrete expected results.',
          'Check the exact model, including input and output rates. Qwen Code is not one fixed-price model. In Minaco, published Qwen routes can have very different prices. Ask for the smallest relevant diff, then run the same checks you used for the Claude baseline.',
        ],
        links: [qwenSource, { label: 'Qwen Code setup and published models', href: '/agents/qwen-code' }, { label: 'Worked Credits budget', href: '/guides/claude-code-pricing#worked-budget' }],
      },
      {
        id: 'deepseek', title: 'DeepSeek Harness for a separate execution stage',
        paragraphs: [
          'DeepSeek publishes a native harness with tools and project access. Its upstream project is a developer preview. In Minaco, inspect the integration status and start with a small task whose result is easy to check.',
          'Using DeepSeek inside Claude Code through a compatible API configuration is another documented approach. That changes the model backend of the same client. Switching from Claude Code to DeepSeek Harness in Minaco starts another native session with prepared visible context. Check which approach you intend to use.',
          'Use an explicit brief with files, constraints, expected behavior and a test command. Keep review and any failed attempts in your cost comparison.',
        ],
        links: [deepseekSource, { label: 'DeepSeek’s Claude Code integration instructions', href: 'https://api-docs.deepseek.com/quick_start/agent_integrations/claude_code/' }, { label: 'DeepSeek Harness in Minaco', href: '/agents/deepseek-harness' }],
      },
      {
        id: 'antigravity', title: 'Antigravity when its agent workflow suits the project',
        paragraphs: [
          'Google documents Antigravity clients, model choices and CLI tools. Minaco’s integration uses the standalone CLI. The installed client, selected model and account all affect the experience.',
          'Antigravity can expose different model choices. Its name alone does not tell you whether a turn is inexpensive. Compare an available model on your actual workflow, including tool results, permissions and the final checks.',
        ],
        links: [antigravitySource, { label: 'Antigravity in Minaco', href: '/agents/antigravity' }, { label: 'Compare model rates', href: '/pricing#model-rates' }],
      },
      {
        id: 'workspace', title: 'Keep the agents that already work for you',
        paragraphs: [
          'Minaco is a desktop workspace for Windows and macOS. It runs supported native agents and lets you choose an available model and funding mode. Supported Minaco-funded turns share a Credit balance, while eligible personal accounts retain their provider’s own billing.',
          'You can keep Claude Code for planning, choose another agent for a well-specified implementation and return for a review. Minaco prepares relevant visible context for the next session. Credentials, private reasoning, pending approvals and live processes stay with their original session.',
          'Some users will prefer one client and one model for the whole task. Evaluate the staged workflow only when its completed result, cost and overhead make sense for your project. The lowest token rate does not establish the lowest cost per accepted change.',
        ],
        links: [{ label: 'Try Minaco on your computer', href: '/download' }, { label: 'Model rates and plans', href: '/pricing' }, { label: 'Context handoff explained', href: '/guidance#switch-agents' }],
      },
      {
        id: 'selection', title: 'Make the comparison with your own acceptance test',
        steps: [
          { title: 'Define success before running either agent', body: 'Choose a representative task and record the expected behavior. Include a negative case so a test can prove it detects an error.' },
          { title: 'Start from the same project state', body: 'Use separate clean copies or branches. Give each agent the same instructions, relevant context and permissions.' },
          { title: 'Record the whole result', body: 'Capture model, account, elapsed time, billed usage, retries and review effort. Run the project checks and inspect unexpected file changes.' },
          { title: 'Choose a task boundary', body: 'If another model handles the bounded implementation well, keep it for that stage. Escalate ambiguous decisions or a repeated failure with a concise record of what happened.' },
        ],
        links: [{ label: 'Cost calculation and measurement checklist', href: '/guides/claude-code-pricing' }],
      },
    ],
    related: ['claude-code-pricing', 'codex-alternatives', 'claude-code-and-codex'],
  },
  {
    slug: 'codex-alternatives',
    title: 'Codex alternatives for planning, execution and review',
    seoTitle: 'Codex Alternatives for Coding, Cost and Shared Workspaces',
    description: 'Compare Claude Code, Qwen Code, DeepSeek Harness and Antigravity as Codex alternatives. Evaluate costs, account limits and a staged workflow in Minaco.',
    intro: 'A different coding agent can be useful when you need another model, a different account allowance or an independent review. Before replacing Codex, check its model and account settings and choose a task that will reveal whether the alternative helps.',
    publishedAt, updatedAt: publishedAt,
    sections: [
      {
        id: 'start', title: 'What are you trying to improve?',
        paragraphs: [
          'Write down whether the problem is a usage allowance, task quality, price, tool support or the effort of moving between projects. Each reason leads to a different comparison. Another agent can have its own setup, permissions and quota.',
          'OpenAI distinguishes included plan usage, additional credits and API-key billing. Its documentation also says usage depends on model, context, task complexity and tools. Check your usage dashboard and selected account before attributing a bill or limit to Codex as a whole.',
        ],
        links: [codexSource, { label: 'Codex account modes in Minaco', href: '/agents/codex' }],
      },
      {
        id: 'shortlist', title: 'A shortlist by the work you want to hand over',
        table: { caption: 'Suggested evaluation tasks. This guide offers a selection method, without benchmark rankings.', headers: ['Option', 'Try it for', 'Review before adopting'], rows: [
          ['Claude Code', 'Trace an ambiguous bug or review a proposed architecture', 'Claude plan or model billing, permissions and independent tests'],
          ['Qwen Code', 'Implement a bounded feature from a written brief', 'Selected Qwen model, repeated attempts and handling of edge cases'],
          ['DeepSeek Harness', 'Explore a small repository and fix a reproducible defect', 'Preview limitations, tool results and full billed usage'],
          ['Google Antigravity', 'A project workflow that benefits from its agent tools', 'The actual CLI, model, account and supported operations'],
          ['Minaco', 'Keep Codex and other native agents in one conversation', 'Available integrations, visible context transfer and plan limits'],
        ] },
        links: [{ label: 'Compare Minaco agents', href: '/agents' }],
      },
      {
        id: 'claude', title: 'Claude Code for a second view of the problem',
        paragraphs: [
          'Ask Claude Code to trace the failing behavior, identify the assumptions in a plan or review a diff with file references. Choose an account mode and model you can use, and decide whether the task should stay read-only during the investigation.',
          'A focused review prompt is easier to verify than a request to improve everything. For example, ask whether retrying a failed save can send duplicate requests, and require the answer to cite the handlers and relevant test cases.',
          'Check findings against the source and reproduce them before making a change. Another model’s agreement is useful evidence to investigate, while a passing acceptance test and a reviewed diff establish the result for your project.',
        ],
        links: [{ label: 'Claude Code documentation', href: 'https://code.claude.com/docs/en/overview' }, { label: 'Claude Code pricing and cost calculation', href: '/guides/claude-code-pricing' }, { label: 'Claude Code in Minaco', href: '/agents/claude-code' }],
      },
      {
        id: 'execution', title: 'Qwen Code and DeepSeek Harness for scoped execution',
        paragraphs: [
          'A separate execution stage is worth trying when the plan is stable and the expected result is specific. Qwen Code and DeepSeek Harness provide native agent workflows. Start with the documented setup and a small project change before assigning a long task.',
          'For example, have Codex define how a settings form should preserve a draft after a failed save. Record the expected error state, retry behavior and tests. Give the next agent that brief and ask it to implement only the accepted change.',
          'Use the exact model’s published rate in a cost comparison. DeepSeek and Qwen each have multiple versions and prices. Include the planning turn, transferred context, failed attempts and review before deciding that the staged workflow is cheaper.',
        ],
        links: [qwenSource, deepseekSource, { label: 'Qwen Code in Minaco', href: '/agents/qwen-code' }, { label: 'DeepSeek Harness in Minaco', href: '/agents/deepseek-harness' }],
      },
      {
        id: 'google', title: 'Antigravity for a different native agent workflow',
        paragraphs: [
          'Google’s Antigravity documentation covers its clients, CLI, models and available operations. Minaco integrates the standalone CLI. Test the operations you actually need and inspect their results in the workspace.',
          'Check model rates and the account’s limits before comparing costs. An Antigravity session using a premium model can have a different budget from one using a lower-priced Gemini route. The same principle applies to Codex’s own model selection.',
        ],
        links: [antigravitySource, { label: 'Antigravity integration and models', href: '/agents/antigravity' }],
      },
      {
        id: 'cost-check', title: 'Try another Codex model before adding a new agent',
        paragraphs: [
          'The Minaco rate snapshot checked on December 17, 2026 lists GPT-6.1 Sol through Codex at 125 input and 625 output Credits per million tokens. Qwen3.8 Flash is 300 input and 940 output Credits per million. In this particular comparison, switching to Qwen does not reduce the token rate.',
          'That example is a reason to inspect the available model and task together. A lower token rate, a fixed subscription allowance and a faster successful result can each change the economics. Your plan’s model access and the current catalog determine which choices are available.',
          'Pick the simplest setup that passes your acceptance criteria within budget. If you benefit from different agents at different stages, keeping the handoff explicit helps you track why you switched and what the next agent needs to do.',
        ],
        links: [{ label: 'Check current model rates', href: '/pricing#model-rates' }, { label: 'Worked token budget and measurement method', href: '/guides/claude-code-pricing#worked-budget' }],
      },
      {
        id: 'handoff', title: 'Continue the same project in Minaco',
        steps: [
          { title: 'Save the decisions', body: 'Ask Codex to record the goal, constraints, files touched, checks and remaining questions in a project file. Keep important decisions available even if a long conversation is shortened.' },
          { title: 'Finish the current turn', body: 'Resolve pending approvals and confirm the target agent is installed and ready with a model and account mode.' },
          { title: 'Select the next agent', body: 'Use the Agent selector in the current conversation. Minaco prepares relevant visible working context, and the same project files remain available.' },
          { title: 'Confirm the next action', body: 'Ask the new agent to restate the next change and its acceptance criteria. Review any new permission requests before it acts, then verify the final diff and tests.' },
        ],
        paragraphs: ['Minaco is an independent desktop workspace. A shared Credit balance covers supported Minaco-funded turns. Provider credentials, private reasoning and live processes stay with their original session, and personal provider accounts retain their own billing.'],
        links: [{ label: 'Download Minaco for Windows or Mac', href: '/download' }, { label: 'Plans and shared Credits', href: '/pricing' }, { label: 'Follow the Claude Code and Codex exercise', href: '/guides/claude-code-and-codex' }],
      },
    ],
    related: ['claude-code-pricing', 'claude-code-alternatives', 'claude-code-and-codex'],
  },
];
