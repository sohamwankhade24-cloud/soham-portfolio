export interface SkillEvidenceLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface SkillItem {
  name: string;
  summary: string;
  evidence: SkillEvidenceLink[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages applied across coursework, web interfaces, and open-source labs.',
    skills: [
      {
        name: 'Python',
        summary: 'Standard-library tooling, validation fixtures, unit testing with unittest, and structured CLI/JSON logic.',
        evidence: [
          {
            label: 'S&AI PR #61 (ConsentGate)',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/61',
            external: true,
          },
          {
            label: 'S&AI PR #75 (ToolDispatcher)',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/75',
            external: true,
          },
          {
            label: 'Loganalysis Repo',
            href: 'https://github.com/sohamwankhade24-cloud/Loganalysis',
            external: true,
          },
        ],
      },
      {
        name: 'HTML',
        summary: 'Semantic document structure, accessible landmarks, and responsive web markup.',
        evidence: [
          {
            label: 'my-profile Repo',
            href: 'https://github.com/sohamwankhade24-cloud/my-profile',
            external: true,
          },
          {
            label: 'myportfolio Repo',
            href: 'https://github.com/sohamwankhade24-cloud/myportfolio',
            external: true,
          },
          {
            label: 'This Portfolio Project',
            href: '#projects',
            external: false,
          },
        ],
      },
      {
        name: 'CSS',
        summary: 'Responsive layouts, dark glassmorphism styling, typography hierarchy, and accessible motion.',
        evidence: [
          {
            label: 'myportfolio Repo',
            href: 'https://github.com/sohamwankhade24-cloud/myportfolio',
            external: true,
          },
          {
            label: 'perplexity-explorer Repo',
            href: 'https://github.com/sohamwankhade24-cloud/perplexity-explorer',
            external: true,
          },
          {
            label: 'This Portfolio UI',
            href: '#projects',
            external: false,
          },
        ],
      },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Version control and collaborative engineering workflows.',
    skills: [
      {
        name: 'Git',
        summary: 'Branch isolation, clean commit histories, diff verification, and pull-request workflows.',
        evidence: [
          {
            label: 'S&AI PR #75 (Clean 2-File Diff)',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/75',
            external: true,
          },
          {
            label: 'practice-GitHub Repo',
            href: 'https://github.com/sohamwankhade24-cloud/practice-GitHub',
            external: true,
          },
        ],
      },
      {
        name: 'GitHub',
        summary: 'Fork management, pull request documentation, test evidence tracking, and issue linking.',
        evidence: [
          {
            label: 'GitHub Profile',
            href: 'https://github.com/sohamwankhade24-cloud',
            external: true,
          },
          {
            label: 'S&AI PRs (#61, #72–#81)',
            href: '#contributions',
            external: false,
          },
        ],
      },
    ],
  },
  {
    id: 'areas',
    title: 'Technical Areas',
    subtitle: 'Foundational engineering practices explored through academic and open-source work.',
    skills: [
      {
        name: 'Software Development',
        summary: 'Input validation, allowlisted dispatch, fail-closed error handling, refactoring, and automated unit tests.',
        evidence: [
          {
            label: 'S&AI PR #72 (Boundary Lesson)',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/72',
            external: true,
          },
          {
            label: 'S&AI PR #77 (Equivalence Tests)',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/77',
            external: true,
          },
          {
            label: 'S&AI PR #78 (Config Validation)',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/78',
            external: true,
          },
        ],
      },
      {
        name: 'AI and Machine Learning Fundamentals',
        summary: 'Exploring Model Context Protocol (MCP) sampling gates, capability negotiation, and LLM workflow concepts.',
        evidence: [
          {
            label: 'S&AI PR #61 (Sampling Consent Gate)',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/61',
            external: true,
          },
          {
            label: 'S&AI PR #81 (Capability Negotiation)',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners/pull/81',
            external: true,
          },
          {
            label: 'nexus-ai-llm-pipeline Repo',
            href: 'https://github.com/sohamwankhade24-cloud/nexus-ai-llm-pipeline',
            external: true,
          },
        ],
      },
      {
        name: 'Open-Source Development',
        summary: 'Contributing applied labs, documentation updates, and verifiable test suites to S&AI Projects.',
        evidence: [
          {
            label: 'S&AI Contributions Dashboard (11 PRs)',
            href: '#contributions',
            external: false,
          },
          {
            label: 'S&AI mcp-for-beginners Repo',
            href: 'https://github.com/S-AI-Projects/mcp-for-beginners',
            external: true,
          },
        ],
      },
    ],
  },
];
