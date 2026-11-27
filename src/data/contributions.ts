export type ContributionCategory = 'all' | 'consent-capabilities' | 'typed-dispatch' | 'config-validation';

export interface ContributionEntry {
  id: string;
  taskId: string;
  title: string;
  prNumber: number;
  url: string;
  status: 'Open';
  createdAt: string;
  category: Exclude<ContributionCategory, 'all'>;
  labPath: string;
  description: string;
  rationale: string;
  verification: string;
  highlights: string[];
}

export const SAI_REPO_URL = 'https://github.com/S-AI-Projects/mcp-for-beginners';
export const GITHUB_PROFILE_URL = 'https://github.com/sohamwankhade24-cloud';

export const CONTRIBUTIONS: ContributionEntry[] = [
  {
    id: 'pr-61',
    taskId: 'R49-T001',
    title: 'Client-Consent Gate Example',
    prNumber: 61,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/61',
    status: 'Open',
    createdAt: '2026-11-17',
    category: 'consent-capabilities',
    labPath: '03-GettingStarted/14-sampling/applied-labs/r49-t001/',
    description:
      'Implemented a local Python ConsentGate state machine (pending, approved, denied) with a mock model function, six automated unit tests covering valid, duplicate, and invalid decisions, lesson README integration, and test evidence.',
    rationale:
      'Model sampling requests in MCP must require explicit client authorization before invoking a model. Enforcing single-use terminal transitions prevents denied or completed requests from triggering unintended model calls.',
    verification: '6 automated unittest cases passed (mock model)',
    highlights: ['ConsentGate state machine', 'Single-use transition guard', '6 unit tests'],
  },
  {
    id: 'pr-72',
    taskId: 'R49-T002',
    title: 'Typed Tool Dispatch Boundary Lesson',
    prNumber: 72,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/72',
    status: 'Open',
    createdAt: '2026-11-18',
    category: 'typed-dispatch',
    labPath: '03-GettingStarted/10-advanced/applied-labs/r49-t002/',
    description:
      'Added a typed tool-dispatch fixture to the Advanced Server Usage lesson with an explicit TOOLS allowlist (add, multiply), strict numeric validation rejecting booleans and non-finite numbers, structured error payloads, and 9 boundary tests.',
    rationale:
      'In Python, bool is a subclass of int, so standard isinstance(x, (int, float)) checks would silently accept True/False. Explicit bool rejection, finiteness checks, and allowlist routing enforce strict boundary safety before execution.',
    verification: '9 unit tests passed via unittest',
    highlights: ['Explicit TOOLS allowlist', 'Rejects Python bool & NaN/Inf', 'Structured error codes'],
  },
  {
    id: 'pr-73',
    taskId: 'R49-T003',
    title: 'Typed Tool Dispatch Example',
    prNumber: 73,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/73',
    status: 'Open',
    createdAt: '2026-11-19',
    category: 'typed-dispatch',
    labPath: '03-GettingStarted/01-first-server/applied-labs/r49-t003/',
    description:
      'Implemented raw JSON string parsing (json.loads) and TOOL_ALLOWLIST dispatch for add and multiply in the First Server lesson, returning structured errors (invalid_json, invalid_request, unknown_tool, invalid_arguments) alongside 9 unit tests and expected-result comparison tables.',
    rationale:
      'Separating JSON parsing errors from schema and allowlist validation lets beginners inspect exactly where malformed client payloads fail without risking arbitrary function execution.',
    verification: '9 unit tests passed with input/output matrix',
    highlights: ['JSON string payload parsing', 'Expected-result comparison suite', 'Lesson README integration'],
  },
  {
    id: 'pr-74',
    taskId: 'R49-T004',
    title: 'Typed Tool Dispatch — Invariant and State Trace',
    prNumber: 74,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/74',
    status: 'Open',
    createdAt: '2026-11-20',
    category: 'typed-dispatch',
    labPath: '11-MCPServerHandsOnLabs/applied-labs/r49-t004/',
    description:
      'Created a ToolDispatcher class in Hands-On Labs that records a per-request execution trace (request_received, request_parsed, tool_rejected/request_rejected) and an execution_log, paired with unit tests verifying rejected calls never execute handlers (branch also carries R49-T001 files).',
    rationale:
      'Attaching a deterministic state trace makes dispatch invariants observable and testable—proving that invalid JSON, unknown tools, or bad arguments terminate cleanly before tool execution.',
    verification: 'Unit tests verifying trace & empty execution_log on failure',
    highlights: ['ToolDispatcher class', 'Per-call state trace', 'Invariant assertions'],
  },
  {
    id: 'pr-75',
    taskId: 'R49-T004',
    title: 'Typed Tool Dispatch — Invariant and State Trace',
    prNumber: 75,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/75',
    status: 'Open',
    createdAt: '2026-11-20',
    category: 'typed-dispatch',
    labPath: '11-MCPServerHandsOnLabs/applied-labs/r49-t004/',
    description:
      'Submitted an isolated 2-file PR containing only 11-MCPServerHandsOnLabs/applied-labs/r49-t004/example.py and test_example.py (213 additions), delivering the clean ToolDispatcher invariant and state-trace implementation without extra branch commits.',
    rationale:
      'Isolating the R49-T004 diff into a focused two-file pull request keeps the review surface clean and ensures maintainers can evaluate the invariant and trace implementation independently.',
    verification: 'Clean 2-file diff (example.py + test_example.py)',
    highlights: ['Clean isolated 2-file PR', 'Execution trace invariants', 'Focused diff hygiene'],
  },
  {
    id: 'pr-76',
    taskId: 'R49-T005',
    title: 'Offline Typed Tool Dispatch',
    prNumber: 76,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/76',
    status: 'Open',
    createdAt: '2026-11-20',
    category: 'typed-dispatch',
    labPath: '11-MCPServerHandsOnLabs/05-MCP-Server/applied-labs/r49-t005/',
    description:
      'Introduced a LocalServiceAdapter callable dependency paired with ToolDispatcher (ALLOWED_TOOLS = {"add", "multiply"}) to validate JSON requests offline, return structured errors (UNKNOWN_TOOL, INVALID_ARGUMENT_TYPE), and log invocations across 9 unit tests.',
    rationale:
      'Injecting a deterministic local service adapter decouples dispatch validation from external infrastructure, allowing reproducible offline testing of request validation and failed-call isolation.',
    verification: '9 unit tests passed with evidence artifacts',
    highlights: ['LocalServiceAdapter injection', 'Deterministic offline testing', 'Failed-call isolation'],
  },
  {
    id: 'pr-77',
    taskId: 'R49-T006',
    title: 'Typed Tool Dispatch Example and Tests',
    prNumber: 77,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/77',
    status: 'Open',
    createdAt: '2026-11-21',
    category: 'typed-dispatch',
    labPath: '11-MCPServerHandsOnLabs/05-MCP-Server/applied-labs/r49-t006/',
    description:
      'Refactored inline validation into an extracted validate_arguments() helper in example.py and added 10 unit tests including test_before_after_equivalence against a baseline_dispatch reference, fixture records, and lesson README links.',
    rationale:
      'Extracting validation into a pure function improves modularity and readability, while before/after equivalence tests prove the refactor preserves exact behavior across normal, boundary, and error inputs.',
    verification: '10 unit tests passed including equivalence check',
    highlights: ['Extracted validate_arguments()', 'Before/after equivalence test', '10 unit tests'],
  },
  {
    id: 'pr-78',
    taskId: 'R49-T007',
    title: 'Client Configuration Validation',
    prNumber: 78,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/78',
    status: 'Open',
    createdAt: '2026-11-21',
    category: 'config-validation',
    labPath: '03-GettingStarted/04-vscode/applied-labs/r49-t007/',
    description:
      'Added validate_config(config) for local MCP server launch configs in the VS Code chapter, verifying non-empty command, string-list args (rejecting single-string args), and dict env keys while redacting all env values to [REDACTED] without launching a process.',
    rationale:
      'Validating stdio server configurations prior to spawning child processes prevents malformed argument splits and ensures sensitive API keys in environment maps are never echoed in logs.',
    verification: '8 automated tests passed; process_launched: False',
    highlights: ['Launch config validation', 'Automatic env secret redaction', 'Zero process execution'],
  },
  {
    id: 'pr-79',
    taskId: 'R49-T008',
    title: 'Typed Tool Dispatch Failure Recovery Example',
    prNumber: 79,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/79',
    status: 'Open',
    createdAt: '2026-11-21',
    category: 'typed-dispatch',
    labPath: '11-MCPServerHandsOnLabs/03-Setup/applied-labs/r49-t008/',
    description:
      'Implemented allowlisted tool dispatch with structured error(code, message) helpers, finite-number validation excluding bool, unittest.mock.patch spy tests confirming failed calls never invoke any handler, and Environment Setup README documentation.',
    rationale:
      'Using mock spies to assert zero handler invocations on invalid inputs guarantees that error recovery fails closed and never falls back to executing an unintended tool.',
    verification: '9 unit tests passed with Mock spy assertions',
    highlights: ['Fail-closed error helper', 'unittest.mock.patch spies', 'Setup README integration'],
  },
  {
    id: 'pr-80',
    taskId: 'R49-T009',
    title: 'Client Configuration Validation Experiment',
    prNumber: 80,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/80',
    status: 'Open',
    createdAt: '2026-11-22',
    category: 'config-validation',
    labPath: '03-GettingStarted/12-mcp-hosts/applied-labs/r49-t009/',
    description:
      'Extended launch configuration validation for MCP Hosts with strict string checks on env keys/values, redacted environment_keys reporting, Small/Medium/Large configuration fixture experiments, automated tests, and documented experiment results.',
    rationale:
      'Testing validation logic across progressively larger mock configurations verifies consistent key reporting and value redaction across varied host payloads without spawning real server processes.',
    verification: 'Small/Medium/Large fixtures & unit tests passed',
    highlights: ['Small/Medium/Large fixtures', 'Redacted key reporting', 'Experiment evidence log'],
  },
  {
    id: 'pr-81',
    taskId: 'R49-T010',
    title: 'Capability Negotiation Scenario Assessment',
    prNumber: 81,
    url: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/81',
    status: 'Open',
    createdAt: '2026-11-22',
    category: 'consent-capabilities',
    labPath: '01-CoreConcepts/applied-labs/r49-t010/',
    description:
      'Built CapabilityServer in Core Concepts demonstrating set-intersection capability negotiation ({"tools", "resources"} & {"tools", "prompts"} -> {"tools"}), raising CapabilityNotNegotiatedError before _dispatch(), plus 6 unit tests and scenario-based applied questions.',
    rationale:
      'In MCP, a feature is usable only when advertised by both client and server. Computing set intersection up front and gating invocation before dispatch prevents unnegotiated capability calls from reaching server handlers.',
    verification: '6 automated tests & scenario assessment checks passed',
    highlights: ['Set-intersection negotiation', 'Pre-dispatch feature gating', 'Scenario Q&A assessment'],
  },
];
