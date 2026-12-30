/**
 * Single source of truth for every piece of portfolio content.
 * Sections read from here, so nothing is hardcoded in JSX.
 */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-07' or '2026-07-24' to 'Jul 2026', and '2024' to '2024'. Not
    toLocaleDateString: Node and browsers can disagree on month names, which
    would break hydration. */
export function formatDate(iso) {
  const [year, month] = iso.split('-');
  return month ? `${MONTHS[month - 1]} ${year}` : year;
}

const thisMonth = new Date().toISOString().slice(0, 7);

export const driver = {
  name: 'Arpan Mukherjee',
  number: '71',
  photo: 'profile.webp',
  now: [
    ['Based in', 'Bengaluru, Karnataka'],
    ['Studying', 'MCA at CHRIST University, graduating May 2027'],
    ['Focus', 'LLM assistants, backend and cloud'],
    ['Learning', 'RAG, LangChain, LangGraph and MCP'],
  ],
};

/** How I work, shown next to the photo. */
export const engineerNotes = [
  {
    title: 'Data first',
    text: 'I start with schemas, indexes and access patterns, because every performance problem I have chased eventually led back to a model that was wrong on day one.',
  },
  {
    title: 'Containers by default',
    text: 'If it does not run the same on my machine and in CI, it is not finished. Docker, a pipeline and a health check are part of the feature, not a follow-up ticket.',
  },
  {
    title: 'Security in the pipeline',
    text: 'It is a lap-time cost I am willing to pay. OWASP checks, dependency and image scanning, and static analysis run on every build rather than in a review meeting.',
  },
  {
    title: 'AI where it earns its place',
    text: 'My LLM assistants call real tools and answer only from known facts. They sit behind a real interface with real fallbacks, not a chatbot bolted onto a homepage.',
  },
];

/**
 * Career stints, oldest first. The page shows them newest first.
 * Dates are 'YYYY-MM', or 'YYYY' when only the year is known.
 */
export const calendar = [
  {
    city: 'Raipur',
    venue: 'Amity University',
    role: 'Bachelor of Computer Applications',
    from: '2022-07',
    to: '2025-06',
    result: 'CGPA 8.56',
    notes: [
      'Won the internal round of the Smart India Hackathon in 2024 with Mining Chatbot 2.0, an NLP assistant for mining law',
      'Studied data structures, algorithms, networks and databases',
      'Built my first shipped projects across Android, P2P systems and the web',
    ],
  },
  {
    city: 'Bilaspur',
    venue: 'South Eastern Coalfields Ltd. (SECL)',
    role: 'Industrial Intern',
    from: '2024',
    to: '2024',
    notes: [
      'Supported more than 1,000 employees on live enterprise workflow systems at SECL headquarters',
      'Handled day-to-day operations and maintenance tasks',
    ],
  },
  {
    city: 'Bengaluru',
    venue: 'CHRIST University',
    role: 'Master of Computer Applications',
    from: '2025-06',
    to: '2027-05',
    notes: [
      'Coursework in advanced software engineering and distributed systems',
      'Published an AI research paper in the IJCRT journal in 2025',
      'Took the Procto proctoring platform from a course project to its third version',
    ],
  },
  {
    city: 'Remote, London',
    venue: 'The Flying Panda, Schengen visa and European travel platform',
    role: 'Business Systems Analyst Intern',
    from: '2026-04',
    to: '2026-11',
    notes: [
      'Fixed a booking-availability defect in production, caused by a stale cache and a race condition, with SELECT FOR UPDATE locking and event-driven cache invalidation',
      'Delivered a five-entity MongoDB schema agreed with engineering and business stakeholders',
      'Ran design discussions, wrote requirements as INVEST user stories and tracked sprints in ClickUp for a distributed team',
    ],
  },
].map((stop) => ({
  ...stop,
  period:
    stop.from === stop.to
      ? formatDate(stop.from)
      : `${formatDate(stop.from)} to ${formatDate(stop.to)}`,
  current: stop.to >= thisMonth,
}));

/** Strongest first. The order is the ranking, there are no scores. */
export const standings = [
  { area: 'Backend', tech: ['Node.js', 'Express', 'Django', 'Go', 'PostgreSQL'] },
  { area: 'Cloud and DevOps', tech: ['Google Cloud', 'AWS', 'Docker', 'Kubernetes', 'Terraform'] },
  { area: 'AI and NLP', tech: ['LLM tool use', 'Prompt design', 'NLP', 'scikit-learn', 'XGBoost'] },
  { area: 'Security', tech: ['OWASP', 'Trivy', 'SonarCloud', 'DevSecOps'] },
  { area: 'Frontend', tech: ['React', 'Next.js', 'TypeScript', 'Socket.io'] },
];

/** Tyre compounds say how each group of tools is used right now. */
export const compounds = {
  soft: { name: 'Soft', meaning: 'using now' },
  medium: { name: 'Medium', meaning: 'proficient' },
  hard: { name: 'Hard', meaning: 'fundamentals' },
};

export const techInventory = [
  {
    bay: 'Languages',
    compound: 'soft',
    items: ['JavaScript', 'TypeScript', 'Python', 'Go', 'Java', 'C++', 'Kotlin', 'SQL'],
  },
  {
    bay: 'Backend and APIs',
    compound: 'soft',
    items: ['Node.js', 'Express', 'Django', 'Prisma', 'REST', 'Socket.io', 'JWT', 'Passport.js'],
  },
  {
    bay: 'Cloud and infrastructure',
    compound: 'soft',
    items: ['Google Cloud', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Vercel'],
  },
  {
    bay: 'AI and NLP',
    compound: 'soft',
    items: [
      'LLM tool use',
      'Prompt design',
      'NLP',
      'scikit-learn',
      'XGBoost',
      'RAG (basic)',
      'LangChain (basic)',
      'LangGraph (basic)',
      'MCP (basic)',
    ],
  },
  {
    bay: 'Data and storage',
    compound: 'medium',
    items: ['PostgreSQL', 'MongoDB', 'Supabase', 'SQL and NoSQL data modelling', 'Pandas', 'NumPy'],
  },
  {
    bay: 'Security',
    compound: 'medium',
    items: ['OWASP Top 10', 'Trivy', 'SonarCloud', 'CI/CD pipelines', 'Dependency scanning'],
  },
  {
    bay: 'Frontend',
    compound: 'medium',
    items: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    bay: 'Ways of working',
    compound: 'hard',
    items: ['Agile and Scrum', 'ClickUp', 'INVEST user stories', 'MoSCoW', 'Git', 'Defect diagnosis', 'Documentation'],
  },
];

/**
 * The projects shown first, with room for a screenshot.
 * `updated` is the last push to the repository.
 *
 * TODO(arpan): add a Procto screenshot. Save it as public/projects/procto.webp
 * (1280 x 800) and give Procto an `image` like the two above it.
 */
export const featured = [
  {
    name: 'Site-visit assistant',
    updated: '2026-11-04',
    subtitle: 'Lead response and booking for a property developer',
    blurb:
      'An LLM assistant with tool use. It answers property enquiries in English, Hindi and Gujarati only from a fact sheet, and books site visits into free slots. A row lock and a partial unique index prevent double booking, tested with a 20-way concurrent race. Built for a hiring brief, with fictional demo data.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Gemini API'],
    github: 'https://github.com/Arpan7125/site-visit-assistant',
    live: 'https://site-visit-assistant.vercel.app',
    image: {
      src: 'projects/site-visit-assistant.webp',
      alt: 'Site-visit assistant home page with a chat button and two demo housing projects',
    },
  },
  {
    name: 'CyberSentinel',
    updated: '2026-09-03',
    subtitle: 'AI phishing and scam detection',
    blurb:
      'Scans suspicious links, files, emails, messages and screenshots. In a three-person MCA team I owned the backend, database and API integration: the PostgreSQL data layer and the Django APIs that connect the React frontend to the ML detection.',
    stack: ['React', 'Django', 'PostgreSQL', 'scikit-learn', 'XGBoost'],
    github: 'https://github.com/Arpan7125/CyberSentinel',
    live: 'https://cybersentinel-beige.vercel.app',
    image: {
      src: 'projects/cybersentinel.webp',
      alt: 'CyberSentinel sample URL scan flagging a phishing link with a risk score of 92',
    },
  },
  {
    name: 'Procto 3.0',
    updated: '2026-03-04',
    subtitle: 'AI exam proctoring',
    blurb:
      'Lets faculty build exams, watch them live and flag events such as tab switching or a missing face. I built the REST APIs for sessions and users, modelled the data in Prisma, secured the endpoints with JWT and Passport.js, and automated deployment with Docker and shell scripts.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker', 'JWT'],
    github: 'https://github.com/Arpan7125/procto-3.0',
  },
];

/**
 * Everything else, as a compact list. Projects without a public repository
 * leave out `github`.
 */
export const projects = [
  {
    name: 'Mining Chatbot 2.0',
    subtitle: 'Legal-compliance assistant',
    blurb:
      'A Python chatbot that answers questions about mining law by searching the legislation. It won the internal round of the Smart India Hackathon in 2024.',
    stack: ['Python', 'NLP'],
  },
  {
    name: 'CloudSentinel-Z3',
    updated: '2026-06-15',
    subtitle: 'Cloud security dashboard prototype',
    blurb:
      'A Flask prototype with views for cloud assets, threats, compliance and reports across AWS, Azure and GCP, running on sample data.',
    stack: ['Python', 'Flask', 'SQLAlchemy', 'Prometheus', 'Vercel'],
    github: 'https://github.com/Arpan7125/CloudSentinel-Z3',
    live: 'https://cloud-sentinel-z3.vercel.app',
  },
  {
    name: 'Rayeva AI',
    updated: '2026-02-27',
    subtitle: 'AI modules for sustainable commerce',
    blurb:
      'Tags products and drafts B2B proposals with an LLM, then checks every answer against business rules such as budget limits before it is stored.',
    stack: ['Node.js', 'Express', 'Prisma', 'Claude API'],
    github: 'https://github.com/Arpan7125/Rayeva-AI',
  },
  {
    name: 'Mission Crisis',
    updated: '2026-08-13',
    subtitle: 'Disaster message triage',
    blurb:
      'An ensemble model that sorts real disaster messages into critical, high and low priority so responders see the most urgent first. Part of my machine learning coursework.',
    stack: ['Python', 'Jupyter', 'Ensemble ML', 'SHAP'],
    github: 'https://github.com/Arpan7125/AIML',
  },
  {
    name: 'DevOps pipeline',
    updated: '2026-06-08',
    subtitle: 'CI/CD starter',
    blurb:
      'A React, Express and PostgreSQL app behind Nginx. GitHub Actions builds and checks it, publishes the images and can deploy them to a Linux VM.',
    stack: ['Docker', 'Nginx', 'GitHub Actions', 'PostgreSQL'],
    github: 'https://github.com/Arpan7125/devops',
  },
  {
    name: 'VCSource.ai',
    updated: '2026-02-21',
    subtitle: 'Startup sourcing for venture analysts',
    blurb:
      'Finds startups from plain-language searches, enriches company profiles by reading their websites with Gemini, and saves deals to lists. Uses a sample set of ten startups.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API'],
    github: 'https://github.com/Arpan7125/vc-sourcing-app',
    live: 'https://vc-sourcing-app.vercel.app',
  },
  {
    name: 'Car App',
    updated: '2026-02-27',
    subtitle: 'Native Android car browser',
    blurb:
      'Loads car details and images from a remote API, with loading, error and retry states and an MVVM structure.',
    stack: ['Kotlin', 'Jetpack Compose', 'Coroutines', 'Retrofit'],
    github: 'https://github.com/Arpan7125/Car-App',
  },
  {
    name: 'UberClone',
    subtitle: 'Realtime ride hailing',
    blurb:
      'Live driver tracking over WebSockets, GPS-based matching and a trip state shared in real time between rider and driver.',
    stack: ['Node.js', 'React', 'Socket.io', 'GPS'],
  },
  {
    name: 'P2P Academic Library',
    updated: '2026-03-27',
    subtitle: 'Peer-to-peer resource sharing',
    blurb:
      'A learning project in Go, layered into handlers, services and storage interfaces behind REST endpoints for uploads, search and ratings, with a Next.js frontend.',
    stack: ['Go', 'Next.js', 'P2P'],
    github: 'https://github.com/Arpan7125/Pear-to-pear-academic',
    live: 'https://frontend-one-lake-66.vercel.app',
  },
  {
    name: 'Vehicle Management System',
    subtitle: 'Fleet management platform',
    blurb:
      'Vehicle tracking, maintenance scheduling and role-based access control, with REST APIs on Node.js, Express and MongoDB.',
    stack: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    name: 'Upside Down Communicator',
    updated: '2026-02-07',
    subtitle: 'Stranger Things cipher machine',
    blurb:
      'Encodes messages in six ways, including Morse, Christmas lights, a binary grid and an audio waveform, on a military-style display.',
    stack: ['JavaScript', 'Web Audio API', 'CSS3'],
    github: 'https://github.com/Arpan7125/-UPSIDE-DOWN-COMMUNICATOR-',
  },
  {
    name: 'Revelation',
    updated: '2026-02-06',
    subtitle: 'Native Android app',
    blurb: 'Built in Android Studio with a structured app architecture and modern UI patterns.',
    stack: ['Kotlin', 'Android'],
    github: 'https://github.com/Arpan7125/Revelation-android-studio',
  },
  {
    name: 'Midas',
    updated: '2026-01-30',
    subtitle: 'JPMorgan Chase virtual experience',
    blurb:
      'Work on the transaction processing pipeline of the Midas financial platform, from the Advanced Software Engineering programme on Forage.',
    stack: ['Software engineering', 'Finance'],
    github: 'https://github.com/Arpan7125/forage-midas',
  },
];

/** TODO(arpan): add the paper's title to `detail`, and a link if it has one. */
export const trophies = [
  {
    year: '2024',
    title: 'Winner, Smart India Hackathon internal round',
    detail: 'Mining Chatbot 2.0, an NLP assistant for mining law',
  },
  {
    year: '2025',
    title: 'Published AI research paper',
    detail: 'IJCRT journal',
  },
  {
    year: '2026',
    title: 'Google Cloud Engineering Certificate',
    detail: 'Google Cloud',
  },
  {
    year: '2025',
    title: 'Google Cloud Study Program',
    detail: 'Google Cloud',
  },
  {
    year: '2025',
    title: 'Advanced Software Engineering',
    detail: 'JPMorgan Chase virtual experience on Forage',
  },
  {
    year: '2025',
    title: 'Cybersecurity Analyst Job Simulation',
    detail: 'Tata Group',
  },
];

export const contactEmail = 'arpan.mukherjee@mca.christuniversity.in';

export const channels = [
  { label: 'Email', handle: contactEmail, href: `mailto:${contactEmail}` },
  {
    label: 'LinkedIn',
    handle: 'arpan-mukherjee',
    href: 'https://www.linkedin.com/in/arpan-mukherjee-361035428',
  },
  { label: 'GitHub', handle: 'Arpan7125', href: 'https://github.com/Arpan7125' },
];

/** Navigation. The page order matches this list. */
export const sections = [
  { id: 'driver', label: 'About' },
  { id: 'calendar', label: 'Experience' },
  { id: 'garage', label: 'Skills' },
  { id: 'results', label: 'Projects' },
  { id: 'trophies', label: 'Awards' },
];
