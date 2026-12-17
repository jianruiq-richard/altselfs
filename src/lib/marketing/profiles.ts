/** Reviewed editorial content. Availability and prices always come from the service catalog. */
export const reviewedAt = '2026-11-11';
export type Source = { title: string; url: string };
type AgentExample = {
  title: string;
  summary: string;
  verify: string;
  nextAgent: string;
  nextStep: string;
};
export type AgentProfile = {
  slug: string; id: string; name: string; vendor: string; description: string;
  lead: string; overview: string; workflow: string; boundary: string; prompt: string; source: Source;
  example?: AgentExample;
};
const agent = (slug: string, id: string, name: string, vendor: string, overview: string, workflow: string, boundary: string, prompt: string, url: string, example?: AgentExample): AgentProfile => ({
  slug, id, name, vendor, overview, workflow, boundary, prompt, example,
  description: example?.summary ?? `Learn what ${name} does, how to use it in Minaco, which funded models are currently available, and how to hand work to your next agent.`,
  lead: example?.summary ?? `${name} in your Minaco workspace. Keep the project and visible working context together as you switch agents.`,
  source: { title: `${name} documentation`, url },
});
export const agentProfiles: AgentProfile[] = [
  agent('claude-code', 'claude', 'Claude Code', 'Anthropic',
    'Claude Code is Anthropic’s agent for working in a codebase. It can inspect files, propose and make edits, run commands, and work with developer tools under its permission system.',
    'For an unfamiliar repository, start with a map of the relevant code and a small implementation plan. Review the proposed changes before running tests. When another perspective would help, hand the conversation and workspace to Codex or another prepared agent.',
    'Claude Code is the agent; Sonnet, Opus, Haiku and Fable are model choices. A model’s API capabilities do not guarantee that every Claude product feature is available through Minaco.',
    'Trace a failed profile save from the form to the API client. If the server returns 500, can I retry without losing my draft? Cite the files and functions involved, propose a regression test and wait for my approval before editing.',
    'https://code.claude.com/docs/en/overview', {
      title: 'Plan a fix for a failed save',
      summary: 'Set up Claude Code in Minaco, trace a failed form submission through your project and hand a testable fix to Codex in the same conversation.',
      verify: 'Check the cited error handler and the code that clears the form. The proposed test should simulate a failed save, check that the draft survives and retry successfully.',
      nextAgent: 'codex',
      nextStep: 'implement the approved change and run the regression test',
    }),
  agent('codex', 'codex', 'Codex', 'OpenAI',
    'Codex is OpenAI’s coding agent. Its local workflow can read a repository, edit files and run commands. Permissions and the working environment determine which actions it can take.',
    'Use a concrete acceptance condition: implement an approved change, explain the diff and report the checks. In Minaco, Codex can continue a brief started with another agent without opening a separate project conversation.',
    'Codex is separate from the GPT model selected for a turn. Minaco’s funded catalog, your plan and the installed runtime determine the available combination; a ChatGPT subscription is a separate account mode.',
    'In the profile editor, reproduce a lost draft after a failed save with a mocked 500 response. If the test fails, fix the error path. Verify that retry sends the original text once and that a successful save still works. Show the diff and test output.',
    'https://learn.chatgpt.com/docs/codex/cli', {
      title: 'Fix a bug with a regression test',
      summary: 'Use Codex in Minaco to reproduce a bug, make a focused change and run the project’s tests. Send the diff to Cursor for review in the same workspace.',
      verify: 'Check that the test failed for the expected reason before the edit. Run it again alongside the existing save tests and inspect the diff for unrelated changes.',
      nextAgent: 'cursor',
      nextStep: 'review the diff for duplicate submissions and missing test cases',
    }),
  agent('antigravity', 'antigravity', 'Google Antigravity', 'Google',
    'Google Antigravity is Google’s agent platform. Minaco integrates its official standalone CLI for working with local files, project context and command-line tools.',
    'Start with a focused project brief. Ask Antigravity to inspect the relevant files, plan the work and verify the result. Keep accepted decisions in the workspace when another agent will continue.',
    'Minaco uses the standalone Antigravity CLI rather than embedding Google’s desktop app. Choose a published Gemini, Claude or Orchestrator model with Minaco Credits, or connect a supported personal account with its own quotas and billing.',
    'Read the project documentation and identify its entry points, test commands and main dependencies. Write a short onboarding note without changing application code.',
    'https://antigravity.google/docs/install/?tab=cli'),
  agent('kimi-code', 'kimi', 'Kimi Code', 'Moonshot AI',
    'Kimi Code is Moonshot AI’s programming agent. The upstream product supports code reading, file editing and command execution across its CLI and other interfaces. Its current model family includes K3.1 Pro.',
    'For a change spread across several files, first ask Kimi to identify the dependencies and propose an order of work. Keep decisions in the shared project, then switch agents for implementation or review when useful.',
    'Minaco integrates the native coding runtime. Kimi membership tiers, high-speed variants and Kimi’s separate desktop app are different products; funded access is limited to the exact models listed below.',
    'Map the dependencies of this feature across the repository. Propose a staged refactor that preserves public interfaces and name a check for each stage.',
    'https://www.kimi.com/code/docs/en/'),
  agent('codebuddy', 'codebuddy', 'CodeBuddy Code', 'Tencent',
    'CodeBuddy Code is Tencent’s command-line coding agent. Its documented workflows include understanding code, implementing changes, debugging, testing and working with Git. It also supports tool integration through MCP.',
    'Start with a reproducible bug and ask the agent to inspect the relevant code and tests. Share the reproduction steps in the conversation so a later agent can review the same evidence.',
    'This page covers the CLI integration, not the full CodeBuddy IDE. No funded model is currently listed for CodeBuddy in Minaco; use only an account mode offered by the app.',
    'Investigate this failing test. Explain the root cause, propose a minimal fix and keep unrelated files unchanged.',
    'https://www.codebuddy.ai/docs/cli/overview'),
  agent('cursor', 'cursor', 'Cursor', 'Anysphere',
    'Cursor’s CLI brings its coding agent to terminal workflows. It can work with a repository, propose changes and run tools with the permissions available in that environment.',
    'Use the CLI agent for a bounded implementation or review in the project you already have open. Minaco keeps that work beside other native agents, with an explicit handoff when you switch.',
    'Minaco runs the Cursor CLI. The Cursor editor, account and subscription remain separate. Check Models and accounts below for the current funding options.',
    'Review the profile save diff without changing files. If I double-click Retry while a request is pending, can the form submit twice? Trace the click and submit handlers, cite file and line references and suggest a test for any uncovered case.',
    'https://cursor.com/docs/cli/overview', {
      title: 'Review a retry flow in the CLI',
      summary: 'Set up Cursor CLI in Minaco to review a local diff, trace duplicate requests and check missing test cases before handing feedback to Claude Code.',
      verify: 'Follow the cited handlers and compare them with the test suite. A useful review explains how to repeat the issue or points to the guard that prevents a second request.',
      nextAgent: 'claude-code',
      nextStep: 'plan a follow-up change for any confirmed issue',
    }),
  agent('hermes-agent', 'hermes', 'Hermes Agent', 'Nous Research',
    'Hermes Agent is a model-agnostic agent from Nous Research. Its upstream design includes tools, skills and persistent working memory. The agent runtime and the model it calls are separate choices.',
    'Give Hermes a repeatable task with a clear output format, such as turning project notes into an action list. Review the result and keep the accepted output in the workspace for the next agent.',
    'Hermes Agent is not the same thing as a Hermes-branded language model. Minaco currently publishes Qwen4-Max and Grok routes for it. Native memory, credentials and background processes are not transferred wholesale when you switch agents.',
    'Read these project notes and produce a prioritized action list. Link each action to its evidence and flag missing information without inventing it.',
    'https://hermes-agent.nousresearch.com/docs/'),
  agent('qwen-code', 'qwen', 'Qwen Code', 'Alibaba',
    'Qwen Code is Alibaba’s open-source coding agent for terminal workflows. It combines conversation with local repository work, file changes and tool use.',
    'Try a narrowly specified feature with examples of expected inputs and outputs. Ask for a plan, implementation and checks, then hand the result to another agent for an independent review.',
    'Qwen Code is the runtime; Qwen models are the inference layer. Only the exact funded model routes below are published in Minaco. Other Qwen API variants are not interchangeable aliases.',
    'Implement this parser change using the supplied input and output examples. Explain edge cases and verify the behavior before summarizing the diff.',
    'https://qwenlm.github.io/qwen-code-docs/en/users/overview/'),
  agent('deepseek-harness', 'deepseek', 'DeepSeek Harness', 'DeepSeek',
    'DeepSeek Harness is DeepSeek’s open-source agent framework, built around a plugin architecture. It provides a native environment for model-driven work with tools and project files.',
    'Start with a small repository task and explicit checks. A scoped change makes it easier to assess how the experimental integration handles tools and approvals before attempting a larger project.',
    'The upstream harness is a developer preview and interfaces can change. Minaco lists this integration as experimental. Flash and Pro use distinct pinned model routes rather than a generic DeepSeek alias.',
    'Inspect this small application, identify one reproducible defect and propose the smallest fix. Explain how to verify it before making changes.',
    'https://github.com/deepseek-ai/deepseek-harness'),
  agent('muse-code', 'muse', 'Muse Code', 'Meta',
    'Muse Code is Meta’s coding agent for terminal and automated development workflows. Its documented flow includes planning, file edits and commands with permission controls.',
    'For a multi-step change, ask for a plan with observable checkpoints. Use the chosen Muse model to perform a bounded stage, and keep accepted decisions available when another agent continues.',
    'Muse Code and the Muse model family are separate layers. Minaco exposes only the exact routes below, not every mode in Meta’s own products. The integration remains experimental.',
    'Plan and implement this feature in small stages. At each stage, explain the files changed and the checks that establish the intended behavior.',
    'https://dev.meta.ai/docs/muse-code'),
  agent('glm-zcode', 'glm', 'GLM / ZCode', 'Z.ai',
    'ZCode is Z.ai’s coding-agent environment. Its configuration connects a model to a local development workflow; the current documented GLM family includes GLM 5.3.',
    'Start from a specific maintenance task, such as adding validation to an existing function. Keep the requirements and accepted changes in the project so a different agent can review them later.',
    'Minaco’s current ZCode adapter uses one configured model profile. GLM model variants and Z.ai’s own coding-plan subscriptions are not automatically interchangeable with that profile.',
    'Add the specified validation to this function. Preserve the existing interface, explain invalid-input behavior and run the relevant checks.',
    'https://zcode.z.ai/en/docs/configuration'),
];

export type ModelProfile = {
  slug: string; id: string; name: string; family: string; engine: string; provider: string;
  summary: string; useCase: string; consideration: string; prompt: string; source: Source;
  reviewedAt?: string;
};
const model = (id: string, name: string, family: string, engine: string, summary: string, useCase: string, consideration: string, prompt: string, url: string): ModelProfile => ({
  slug: id.split('/').at(-1)!.replaceAll('.', '-'), id, name, family, engine,
  provider: engine === 'codex' ? 'minaco-codex' : engine === 'claude' ? 'apiyi-claude' : `openrouter-${engine}`,
  summary, useCase, consideration, prompt, source: { title: `${family} model documentation`, url },
});
const openai = 'https://developers.openai.com/api/docs/models';
const claude = 'https://platform.claude.com/docs/en/about-claude/models/overview';
const muse = 'https://dev.meta.ai/docs/models';
export const modelProfiles: ModelProfile[] = [
  {
    ...model('gpt-6.3-astra', 'GPT-6.3 Astra', 'OpenAI', 'codex',
      'GPT-6.3 Astra is OpenAI’s flagship reasoning model for complex coding, visual design and research. Use it with the native Codex agent in Minaco.',
      'Try a project that spans several files or sources: investigate the constraints, make a concrete change and ask Codex to check the result against explicit acceptance criteria.',
      'Minaco’s published input, cached-input and output rates match GPT-6.2 Astra. Compare the cost of a complete task with Sol, including repeated calls and billable reasoning tokens. Available tools and speed controls depend on the installed Codex component; upstream API features do not automatically become Minaco features.',
      'Investigate this project, implement the agreed change and verify each acceptance condition. If a check fails, explain what you observed and try a focused correction.',
      'https://developers.openai.com/api/docs/models/gpt-6.3-astra'),
    reviewedAt: '2026-12-14',
  },
  model('gpt-6.1-sol', 'GPT-6.1 Sol', 'OpenAI', 'codex', 'GPT-6.1 Sol is positioned for complex work with a lower cost than the most demanding reasoning tier.', 'Try it on an implementation with several connected requirements: understand the project, make the change and verify the result.', 'Compare the complete task cost with Astra rather than assuming a lower token rate always means a cheaper successful result.', 'Implement the approved feature and explain how each acceptance condition was checked.', openai),
  model('gpt-6-astra', 'GPT-6 Astra', 'OpenAI', 'codex', 'GPT-6 Astra is an earlier Astra model retained alongside GPT-6.3 Astra for demanding reasoning and coding.', 'Consider it when a difficult design decision or failure spans multiple components and requires careful analysis.', 'It has a higher Minaco rate than Sol and Terra. Begin with a representative task and review usage before delegating a large workload.', 'Investigate this cross-service failure. Separate observations from hypotheses and propose the smallest verifiable fix.', openai),
  model('gpt-6.1-terra', 'GPT-6.1 Terra', 'OpenAI', 'codex', 'GPT-6.1 Terra emphasizes visual reasoning, computer use and writing alongside general task work.', 'Try a task that connects interface requirements with implementation, providing actual screenshots or design files when supported by the agent.', 'Model capabilities do not grant screen access. The agent still needs the relevant tools, files and approvals.', 'Compare the supplied design with the implementation and list the highest-impact differences with concrete fixes.', openai),
  model('gpt-6-sol', 'GPT-6 Sol', 'OpenAI', 'codex', 'GPT-6 Sol is the earlier Sol option retained in Minaco alongside GPT-6.1 Sol.', 'Keep it available for an existing workflow while evaluating the newer Sol version on the same acceptance criteria.', 'Version continuity can be useful, but it is not a promise of identical outputs. Compare results on your own project.', 'Review this change against the original requirements and identify any missing behavior.', openai),
  model('gpt-6-luna', 'GPT-6 Luna', 'OpenAI', 'codex', 'GPT-6 Luna is designed for focused tasks at high volume.', 'Try bounded work such as extracting a checklist from a specification or applying a well-defined transformation.', 'For ambiguous tasks that need substantial planning, compare it with Sol. Keep validation explicit when processing many items.', 'Extract the required actions from this specification into a checklist. Preserve all conditions and flag ambiguity.', openai),
  model('gpt-5.6-sol', 'GPT-5.6 Sol', 'OpenAI', 'codex', 'GPT-5.6 Sol is an earlier model retained as a legacy option in the Minaco catalog.', 'Use this page to identify an older workflow’s model and compare its present rate with the newer GPT options.', 'Legacy availability is not a recommendation to start every new task with it. Check the current catalog and evaluate a newer model before committing a large workload.', 'Summarize this existing implementation and its acceptance criteria for a migration review.', 'https://developers.openai.com/api/docs/models/gpt-5.6-sol'),
  model('claude-sonnet-5-5', 'Claude Sonnet 5.5', 'Claude', 'claude', 'Sonnet 5.5 is the balanced option in the current Claude family.', 'Try it as a starting point for day-to-day repository work that combines planning, implementation and checks.', 'Compare Opus or Fable on unusually difficult tasks, and Haiku on narrowly structured work. The best choice depends on your own acceptance tests.', 'Implement this small feature and verify its edge cases while preserving the existing conventions.', claude),
  model('claude-opus-5-5', 'Claude Opus 5.5', 'Claude', 'claude', 'Opus 5.5 is positioned for agentic coding and knowledge work.', 'Consider it for changes with several interacting requirements, where understanding the surrounding code matters as much as writing the new code.', 'Its Minaco token rates are higher than Sonnet’s. Use a bounded trial to compare the quality and total cost of the completed task.', 'Review this architecture change for hidden dependencies and propose a staged implementation with checks.', claude),
  model('claude-haiku-5-5', 'Claude Haiku 5.5', 'Claude', 'claude', 'Haiku 5.5 targets low-latency tasks such as classification, extraction and routing.', 'Try clearly specified transformations or sorting work with a stable output format and examples.', 'A smaller task scope makes quality easier to assess. Escalate ambiguous decisions to a more capable model when your checks expose gaps.', 'Classify these issues using the provided labels. Include the evidence for each label and mark uncertain cases.', claude),
  model('claude-fable-5-2', 'Claude Fable 5.2', 'Claude', 'claude', 'Fable 5.2 is the newer Fable model, announced on November 9, 2026, for demanding reasoning and long-horizon work.', 'Consider it for a difficult investigation with a clear deliverable, such as a reasoned migration plan supported by repository evidence.', 'It remains an expensive route compared with Sonnet and Opus. Save the hard decision for this model and assess the resulting usage.', 'Develop a migration plan from the supplied constraints. Identify failure modes, rollback conditions and evidence needed before each stage.', 'https://platform.claude.com/docs/en/release-notes/overview'),
  model('claude-fable-5-1', 'Claude Fable 5.1', 'Claude', 'claude', 'Fable 5.1 is the previous Fable model, retained alongside Fable 5.2 in Minaco.', 'Use it for continuity when an existing process was evaluated on this exact version, and compare newer Fable output on the same task.', 'The newer version has a lower published Minaco token rate. Keeping 5.1 available does not imply it is the best default for new work.', 'Evaluate this proposal against the documented constraints and explain the remaining uncertainties.', 'https://platform.claude.com/docs/en/models/fable-5-1/overview'),
  model('deepseek/deepseek-v4.1-flash-1017', 'DeepSeek V4.1 Flash (1017)', 'DeepSeek', 'deepseek', 'This is the October 17 update of DeepSeek V4.1 Flash. DeepSeek’s release describes improvements in project creation, including interactive and visual applications.', 'Try a small application with explicit behavior and a working preview. Evaluate the generated result yourself rather than relying on a benchmark claim.', 'The 1017 suffix identifies the selected route. Minaco uses it through the experimental DeepSeek Harness integration.', 'Build a small interactive visualization for this dataset and verify the controls against the supplied examples.', 'https://api-docs.deepseek.com/news/news261017/'),
  model('deepseek/deepseek-v4-pro-0813', 'DeepSeek V4 Pro (0813)', 'DeepSeek', 'deepseek', 'This is the pinned August 13 release of DeepSeek V4 Pro, offered separately from Flash.', 'Compare Pro and Flash on the same repository task when deciding whether the additional output cost improves the result.', 'Do not infer that the Pro name guarantees a better answer for every task. Keep the same inputs and acceptance criteria when comparing.', 'Analyze this difficult defect, identify a reproducible cause and propose a fix with a verification plan.', 'https://api-docs.deepseek.com/zh-cn/news/news260813/'),
  model('meta/muse-wonder', 'Muse Wonder', 'Muse', 'muse', 'Muse Wonder is Meta’s model for complex software work and long-horizon agent tasks. The upstream documentation identifies it as a preview.', 'Try a staged implementation that needs planning across several files and observable checkpoints.', 'Wonder Full is a distinct offering in Meta’s own product. This route is Muse Wonder, and Minaco’s native integration remains experimental.', 'Plan this multi-file change, implement a bounded first stage and report the checks before continuing.', muse),
  model('meta/muse-spark-1.3', 'Muse Spark 1.3', 'Muse', 'muse', 'Muse Spark 1.3 is Meta’s current Spark version for agentic coding and long-context work.', 'Use it for an implementation that needs both repository understanding and practical tool execution.', 'Spark 1.3 and Spark Open are different releases. This page describes the exact 1.3 route shown in the Minaco catalog.', 'Read the relevant modules and implement this change while preserving their public interfaces.', muse),
  model('meta/muse-ember', 'Muse Ember', 'Muse', 'muse', 'Muse Ember is Meta’s efficient execution model for repeated work such as tool calls, routing, extraction and coding subtasks.', 'Try a well-specified stage of a larger project: extract information, apply a mechanical change or process a small batch with checks.', 'The lower token rate is useful only if the task succeeds. Use a larger model for planning when needed, then hand a clear brief to Ember.', 'Apply this documented transformation to the selected files and report any cases that do not match the rule.', 'https://dev.meta.ai/models/muse-ember'),
  model('moonshotai/kimi-k3.1-pro', 'Kimi K3.1 Pro', 'Kimi', 'kimi', 'Kimi K3.1 Pro is the newer Kimi flagship, following K3. Moonshot’s current Kimi Code documentation highlights coding and long-horizon agent work.', 'Try a cross-module change that benefits from understanding a large body of project context, with a staged plan and verifiable outputs.', 'Minaco publishes this exact model identity. Kimi’s membership-specific high-speed variants are separate; do not assume they are included.', 'Map this feature’s dependencies and propose a refactor that preserves behavior. Verify each stage before moving on.', 'https://www.kimi.com/code/docs/en/'),
  model('moonshotai/kimi-k3', 'Kimi K3', 'Kimi', 'kimi', 'Kimi K3 remains available alongside K3.1 Pro. Kimi’s documentation describes it for codebase analysis, multi-file refactoring and long-document work.', 'Keep K3 for a known workflow while comparing K3.1 Pro on the same representative task.', 'The two models have different input and output rates. A newer model is not necessarily more expensive in every part of a task.', 'Read these modules and explain the dependencies that a safe refactor must preserve.', 'https://www.kimi.com/code/docs/en/'),
  model('qwen/qwen4-max', 'Qwen4-Max', 'Qwen', 'qwen', 'Qwen4-Max is Alibaba’s flagship Qwen4 model for long-context reasoning, coding, professional work and tool-using agent tasks.', 'Try a long-running repository or professional workflow that benefits from a large context window and explicit tool use.', 'Published benchmark results are from the Qwen Team, not independent Minaco tests. Minaco publishes Qwen4-Max for Qwen Code and Hermes Agent.', 'Review this multi-stage project, preserve the accepted constraints and complete the next verifiable step.', 'https://qwen.ai/blog?id=qwen4-max'),
  model('x-ai/grok-4.7', 'Grok 4.7', 'Grok', 'hermes', 'Grok 4.7 is a model for coding, agentic tasks and knowledge work. In Minaco it is currently routed through Hermes Agent.', 'Try a research or repository task with explicit source requirements and a clearly defined output.', 'Hermes is the agent, Grok is the model. The published Minaco fixed rate covers the configured pricing tier; it is not a live quote for every upstream provider.', 'Compare these implementation options using the supplied evidence. State assumptions and recommend the next verifiable step.', 'https://docs.x.ai/docs/models/grok-4.7'),
  model('z-ai/glm-5.3', 'GLM 5.3', 'GLM', 'glm', 'GLM 5.3 is the current GLM model documented for ZCode configuration.', 'Try a focused code-maintenance task with clear inputs, expected behavior and a testable result.', 'Minaco uses the exact GLM 5.3 route in one native profile. Prime and specialized legal variants are different models and are not substitutes for this entry.', 'Improve this function’s input validation and verify the accepted and rejected cases.', 'https://zcode.z.ai/en/docs/configuration'),
  model('qwen/qwen3.8-max-0902', 'Qwen3.8 Max (0902)', 'Qwen', 'qwen', 'Qwen3.8 Max (0902) is the pinned Max version of the Qwen3.8 family published in Minaco.', 'Try it on repository work where multiple constraints must be considered together. Compare the result with Flash using a shared acceptance checklist.', 'The dated Max route is distinct from Prime and other Qwen variants. Model names should match the catalog exactly.', 'Implement this change across the relevant modules and check all supplied acceptance examples.', 'https://qwen.ai/blog?id=qwen3.8'),
  model('qwen/qwen3.8-flash', 'Qwen3.8 Flash', 'Qwen', 'qwen', 'Qwen3.8 Flash is the faster, lower-cost member of the Qwen3.8 family.', 'Try bounded implementation work, extraction or repeated transformations before moving to larger, ambiguous tasks.', 'Compare completed-task quality with Max. Flash’s lower output rate does not remove the need to inspect edits and verify behavior.', 'Apply this small transformation, explain the changed behavior and check the provided examples.', 'https://www.alibabacloud.com/help/en/model-studio/qwen3-8-flash'),
];
