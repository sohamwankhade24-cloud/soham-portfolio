export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectItem {
  number: string;
  id: string;
  title: string;
  tagline?: string;
  status: string;
  statusTone: 'amber' | 'cyan' | 'violet';
  description: string;
  statusNote: string;
  individualContribution?: string;
  techStack?: string[];
  links?: ProjectLink[];
  visualTheme: 'ev' | 'agri' | 'portfolio' | 'robotics';
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    id: 'depotpulse',
    title: 'DepotPulse — Smart EV Charging Management',
    tagline: 'Smarter Charging. More Vehicles Ready on Time.',
    status: 'Concept & Prototype',
    statusTone: 'amber',
    description:
      'DepotPulse is a smart EV charging management solution designed to optimize charging schedules for electric vehicle fleets. It aims to prioritize vehicles based on urgency, manage limited charging resources, reduce electricity costs, and help delivery depots keep their vehicles ready on time.',
    statusNote:
      'Presented accurately at concept/prototype stage. Live telemetry, automated charger hardware control, and production backend scheduling are planned goals rather than deployed live features.',
    visualTheme: 'ev',
  },
  {
    number: '02',
    id: 'kisanbridge',
    title: 'KisanBridge — From Farm to the Best Buyer',
    status: 'Concept Stage',
    statusTone: 'amber',
    description:
      'KisanBridge is a farmer-focused marketplace concept designed to help farmers compare market prices, connect with verified buyers, and explore opportunities for better market access. The platform aims to bridge the gap between farmers and buyers through technology.',
    statusNote:
      'Currently in concept definition and workflow design; no public production deployment or live buyer-verification backend is claimed.',
    visualTheme: 'agri',
  },
  {
    number: '03',
    id: 'personal-portfolio',
    title: 'Personal Developer Portfolio',
    status: 'Implemented & Active',
    statusTone: 'cyan',
    description:
      'A personal web development project designed to showcase my technical skills, academic journey, projects, and open-source contributions through a responsive professional website.',
    statusNote:
      'Actively implemented and responsive across desktop and mobile viewports, featuring verified S&AI PR documentation, interactive Canvas visuals, and accessible navigation.',
    individualContribution:
      'Designed and built the responsive architecture, interactive background/3D sphere visuals, verified S&AI PR dashboard, and semantic section structure.',
    techStack: ['HTML5', 'CSS3', 'TypeScript', 'React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    links: [
      { label: 'GitHub Profile', href: 'https://github.com/sohamwankhade24-cloud', external: true },
      { label: 'View S&AI PRs Section', href: '#contributions', external: false },
    ],
    visualTheme: 'portfolio',
  },
  {
    number: '04',
    id: 'le-robot-s101',
    title: 'LE Robot S101 — Robotic Arm',
    status: 'Hardware Learning & Exploration',
    statusTone: 'violet',
    description:
      'A robotics learning and engineering project involving the LE Robot S101 robotic arm, focused on hands-on exposure to robotics, hardware systems, mechanical actuation, and practical engineering fundamentals.',
    statusNote:
      'Documented as hands-on robotics and hardware-systems exploration; no unverified autonomous ML policy benchmarks or external code repositories are claimed.',
    visualTheme: 'robotics',
  },
];
