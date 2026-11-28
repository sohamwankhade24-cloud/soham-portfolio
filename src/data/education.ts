export interface TimelineEntry {
  id: string;
  kind: 'Education' | 'Achievement';
  title: string;
  organization: string;
  period: string;
  details: string[];
  note?: string;
  certificateImage?: string;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'edu-nst',
    kind: 'Education',
    title: 'Bachelor of Technology (B.Tech) — Computer Science and Engineering',
    organization: 'NST',
    period: 'First Year • Expected Graduation: 2030',
    details: [
      'Branch: Computer Science and Engineering',
      'Specialization: Artificial Intelligence and Machine Learning',
      'Core focus: Python programming, software engineering fundamentals, problem-solving, and AI/ML foundations.',
    ],
  },
  {
    id: 'ach-worldquant',
    kind: 'Achievement',
    title: 'WorldQuant BRAIN Gold Certificate',
    organization: 'WorldQuant BRAIN',
    period: 'Issue date not attached in submission',
    details: [
      'Earned the WorldQuant BRAIN Gold Certificate.',
    ],
    note: 'External verification URL and issue date are omitted until directly provided.',
    certificateImage: './certificates/worldquant-brain-gold.jpg',
  },
  {
    id: 'ach-sai-oss',
    kind: 'Achievement',
    title: 'S&AI Open-Source Contributor — MCP for Beginners',
    organization: 'S-AI-Projects / mcp-for-beginners',
    period: 'Nov 17 – Nov 22, 2026 (Verified on GitHub)',
    details: [
      'Submitted 11 pull requests (#61 and #72–#81) covering client-consent gates, typed tool dispatch, launch configuration validation, and capability negotiation.',
      'Authored standalone Python 3 standard-library labs, unittest suites, and lesson README documentation.',
    ],
  },
  {
    id: 'ach-competitions',
    kind: 'Achievement',
    title: 'Technical Competition Participation',
    organization: 'Academic & Technical Events',
    period: 'First Year',
    details: [
      'Participated in relevant technical competitions to strengthen algorithmic thinking, rapid prototyping, and collaborative problem-solving.',
    ],
    note: 'Specific competition names, rankings, and dates are not invented beyond verified participation.',
  },
];
