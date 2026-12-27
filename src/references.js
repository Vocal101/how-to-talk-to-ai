// Each entry is a reading note, credited in the detail view and guide.
const references = {
  openai: ["OpenAI", "Codex Prompting Guide", "https://developers.openai.com/cookbook/examples/codex/codex_prompting_guide", "Describe an observable outcome, protect unrelated work and define how the agent can check its changes."],
  practices: ["Anthropic", "Best practices for Claude Code", "https://code.claude.com/docs/en/best-practices", "Give the agent a way to verify its answer and separate exploration from implementation when the task is uncertain."],
  permissions: ["OpenAI", "Agent approvals and security", "https://developers.openai.com/codex/agent-approvals-security/", "The sandbox limits what tools can reach. Approval settings govern when a person or reviewer gets involved."],
  rules: ["Anthropic", "Configure permissions", "https://code.claude.com/docs/en/permissions", "Claude Code uses permission modes and tool rules to decide which actions can run. Check the active settings before relying on them."],
  skills: ["OpenAI", "Build skills", "https://developers.openai.com/codex/skills/", "Skills package a repeatable process with instructions and optional resources or scripts."],
  extend: ["Anthropic", "Extend Claude with skills", "https://code.claude.com/docs/en/skills", "Choose a relevant skill by name when its workflow matters to the task. Check the instructions it will apply."],
  agents: ["OpenAI", "Subagents", "https://developers.openai.com/codex/subagents/", "Ask for delegation explicitly, divide the work and specify when to wait and what each agent should return."],
  sub: ["Anthropic", "Create custom subagents", "https://code.claude.com/docs/en/sub-agents", "A separate context and a limited tool set let a reviewer focus on evidence without changing the work."],
  loops: ["Anthropic", "Building effective agents", "https://www.anthropic.com/research/building-effective-agents", "Use a separate evaluator when you can describe success clearly and the result benefits from revision."],
  harness: ["Anthropic", "Harness design for long-running apps", "https://www.anthropic.com/research/harness-design-long-running-apps", "Separate creation from evaluation. Give a design reviewer specific criteria for originality, coherence and usability."],
  long: ["Anthropic", "Effective harnesses for long-running agents", "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents", "Work in small, verifiable steps and leave enough evidence to resume in a fresh session."],
  multi: ["Anthropic", "How we built our multi-agent research system", "https://www.anthropic.com/engineering/multi-agent-research-system", "Give researchers distinct questions and a shared reporting format, then check citations against the finished answer."],
  context: ["Anthropic", "Effective context engineering for AI agents", "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents", "Keep the relevant constraints and evidence close to the task. Summarize long histories and load details on demand."],
  patterns: ["Anthropic", "Prompting best practices", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", "Use clear instructions and a few relevant examples to establish the voice, format and boundaries of a response."],
  manual: ["Simon Willison", "Agentic manual testing", "https://simonwillison.net/guides/agentic-engineering-patterns/agentic-manual-testing/", "Have the agent actually use the result and show evidence of the path it took. Turn discovered bugs into regression tests."],
  baseline: ["Simon Willison", "First run the tests", "https://simonwillison.net/guides/agentic-engineering-patterns/first-run-the-tests/", "Establish which checks already fail before making a change so you can identify regressions."],
  tdd: ["Simon Willison", "Red/green TDD", "https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/", "See the test fail for the expected reason before writing the fix. Run it again afterward."],
  review: ["Addy Osmani", "Agentic Code Review", "https://addyo.substack.com/p/agentic-code-review", "Focus limited review time on consequential errors. Ask for concrete locations, expected behavior and supporting evidence."],
  frontend: ["OpenAI", "Designing delightful frontends with GPT-5.4", "https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4", "Describe a specific visual direction, layout and type hierarchy. Judge the result against the actual purpose of the page."],
  heuristics: ["Jakob Nielsen · Nielsen Norman Group", "10 Usability Heuristics for User Interface Design", "https://www.nngroup.com/articles/ten-usability-heuristics/", "Keep system status visible, prevent errors and give people a clear way to undo or recover."],
  web: ["Playwright", "Best practices", "https://playwright.dev/docs/best-practices", "Test the behavior a user can observe. Use stable controls and isolated test data."],
  responsive: ["Google · web.dev", "Responsive web design basics", "https://web.dev/articles/responsive-web-design-basics", "Let content determine where the layout changes, then check widths between standard device sizes."],
  access: ["W3C Web Accessibility Initiative", "Easy Checks", "https://www.w3.org/WAI/test-evaluate/easy-checks/", "Start with headings, text alternatives, labels, contrast and visible keyboard focus. A quick pass cannot certify accessibility."],
  tone: ["Google", "Voice and tone", "https://developers.google.com/style/tone", "Make the reader’s task easy to follow with conversational language and direct, useful instructions."]
}
const categories = {
 general: ["General purpose","sun","brown"],
 permission: ["Permissions","shield-check","green"],
 agents: ["Agents & skills","bot","indigo"],
 review: ["Review & QA","circle-check-big","purple"],
 design: ["Design","pen-tool","pink"],
 website: ["Websites","panels-top-left","blue"],
 coding: ["Coding","square-terminal","teal"],
 research: ["Research","telescope","orange"],
 writing: ["Writing","feather","red"]
}
