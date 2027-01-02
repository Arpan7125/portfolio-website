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
      'Won the internal round of the Smart India Hackathon in 2024 with a team chatbot for mining law',
      'Studied data structures, algorithms, networks and databases',
      'Built my first Android and web projects',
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
      'Worked with classmates on Procto, an exam platform with AI question generation',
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
    updated: '2026-12-30',
    subtitle: 'AI phishing and scam detection',
    blurb:
      'Scans suspicious links, files, emails, messages and screenshots. In a three-person MCA team I owned the backend, database and API integration: the PostgreSQL data layer and the Django APIs that connect the React frontend to the ML detection.',
    stack: ['React', 'Django', 'PostgreSQL', 'scikit-learn', 'XGBoost'],
    github: 'https://github.com/Arpan7125/CyberSentinel',
    live: 'https://cybersentinel-beige.vercel.app',
    image: {
      src: 'projects/cybersentinel.webp',
      alt: 'CyberSentinel homepage marking the real domain in a fake PayPal link and scoring it 90',
    },
  },
  {
    name: 'Procto 3.0',
    updated: '2026-03-04',
    subtitle: 'Online exams for faculty and students',
    blurb:
      'A team project with Bhagyasree Roy and Yanish Rai, where faculty build courses, question banks and exams, with JWT login and role checks. I added question generation with Gemini, Google and GitHub sign-in, and the database changes behind them. Live proctoring is not in this version.',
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
    name: 'IncidentDesk',
    updated: '2026-12-31',
    subtitle: 'Incident tracker for engineering teams',
    blurb:
      'Tracks an incident from open to resolved, with a timeline, search and a dashboard. The API refuses to resolve an incident without a root cause, and stops two people overwriting each other. 47 API tests run on GitHub. In the demo you get your own sample data; the first load can take a minute.',
    stack: ['React', 'Express', 'MongoDB', 'Vitest', 'Docker'],
    github: 'https://github.com/Arpan7125/incident-desk',
    live: 'https://incident-desk-5qf0.onrender.com',
  },
  {
    name: 'Cats vs Dogs',
    updated: '2026-12-15',
    subtitle: 'Kubernetes delivery pipeline',
    blurb:
      'A small voting app from my DevOps exam. Every push is tested, built into an image and deployed to a temporary Kubernetes cluster in GitHub Actions, with a Helm chart and Prometheus monitoring.',
    stack: ['Kubernetes', 'Helm', 'GitHub Actions', 'Prometheus'],
    github: 'https://github.com/Arpan7125/cats-vs-dogs-devops',
  },
  {
    name: 'Khanan',
    updated: '2027-01-01',
    subtitle: 'Mining law, quoted with its section',
    blurb:
      'Ask about mining in India and read the exact words of the law, with the section and the official page to cite. A 3D pit shows every section and lights up the answer. The idea began as a team chatbot that won the internal round of Smart India Hackathon in 2024. This is a new version from January 2027, built with AI help, and no AI model writes the answers.',
    stack: ['JavaScript', 'Python', 'BM25 search', 'Canvas 3D'],
    github: 'https://github.com/Arpan7125/khanan',
    live: 'https://arpan7125.github.io/khanan/',
  },
  {
    name: 'CloudSentinel',
    updated: '2026-12-31',
    subtitle: 'Cloud security dashboard',
    blurb:
      'Collects AWS and Google Cloud security findings, scores how far each signed-in session can be trusted, and runs real post-quantum encryption and signatures. It records policies but does not block traffic, and hardware attestation is not built. 155 tests run on GitHub. In the demo you get your own sample data; the first load can take a minute.',
    stack: ['React', 'TypeScript', 'Express', 'SQLite', 'WebSocket'],
    github: 'https://github.com/Arpan7125/cloudsentinel',
    live: 'https://cloudsentinel-demo-gdf1.onrender.com',
  },
  {
    name: 'Rayeva AI',
    updated: '2026-12-31',
    subtitle: 'AI drafts, checked by code',
    blurb:
      'Drafts client proposals, tags products and answers customers for a store that sells sustainable goods. Code checks each draft: totals stay within the budget, and eco claims need the seller’s own words. An internship assignment from February 2026 that I rebuilt in December. The demo drafts with simple rules, not a live AI, and I have not yet run it with the real Claude API. The first load can take a minute.',
    stack: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Claude API'],
    github: 'https://github.com/Arpan7125/Rayeva-AI',
    live: 'https://rayeva-ai-demo.onrender.com',
  },
  {
    name: 'Baant',
    updated: '2027-01-01',
    subtitle: 'Files straight from computer to computer',
    blurb:
      'Students on one network pass a file to each other in pieces, with no file server in between. Every piece is checked against its hash, damaged ones are refused, and a download goes on when somebody leaves. It began in March 2026 as a P2P library that sent everything through one server, and I rebuilt it in January 2027. In the demo the students are simulated. The first load can take a minute.',
    stack: ['Go', 'SHA-256', 'Ed25519'],
    github: 'https://github.com/Arpan7125/baant',
    live: 'https://baant-demo.onrender.com',
  },
  {
    name: 'Parcha',
    updated: '2026-12-31',
    subtitle: 'Timed exams that mark themselves',
    blurb:
      'A teacher sets a paper and shares a code, students write it in the browser, and only written answers wait for a person. The server keeps the time, answers survive a dropped connection, and the answer key never reaches a student early. New in December 2026, with no code from Procto. In the demo the classmates are invented. The first load can take a minute.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/Arpan7125/parcha',
    live: 'https://parcha-demo.onrender.com',
  },
  {
    name: 'Pahiya',
    updated: '2026-12-31',
    subtitle: 'Ride hailing with live tracking',
    blurb:
      'Ask for a bike, auto or car, get matched with a nearby driver, and watch them come to you on a free map. Two drivers can never take the same ride. It began in March 2025 as an unfinished Uber clone that could not create a ride, and I rebuilt it in December 2026. In the demo the other person is simulated and trips run fast. The first load can take a minute.',
    stack: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'OpenStreetMap'],
    github: 'https://github.com/Arpan7125/pahiya',
    live: 'https://pahiya-demo.onrender.com',
  },
  {
    name: 'Mission Crisis',
    updated: '2026-12-31',
    subtitle: 'Disaster message triage',
    blurb:
      'An ensemble model that sorts real disaster messages into critical, high and low priority with 72% accuracy. It still misses about 41% of critical messages, so it is a study, not a tool to rely on. The demo runs in your browser and shows messages it gets wrong. Part of my machine learning coursework.',
    stack: ['Python', 'Jupyter', 'Ensemble ML', 'SHAP'],
    github: 'https://github.com/Arpan7125/AIML',
    live: 'https://arpan7125.github.io/AIML/',
  },
  {
    name: 'DevOps pipeline',
    updated: '2026-12-31',
    subtitle: 'CI/CD starter',
    blurb:
      'A React, Express and PostgreSQL app behind Nginx. GitHub Actions tests it against a real database, starts the whole stack, checks that it recovers when the database goes down, then publishes the images. There is no live server yet, so the deploy step is switched off.',
    stack: ['Docker', 'Nginx', 'GitHub Actions', 'PostgreSQL'],
    github: 'https://github.com/Arpan7125/devops',
  },
  {
    name: 'VCSource.ai',
    updated: '2026-12-31',
    subtitle: 'Startup search for venture analysts',
    blurb:
      'Search 1,426 real Y Combinator startups in plain English, read what a company says on its own website, then keep notes and lists or export them as CSV. The first version showed invented companies, so I rebuilt it on real data. Gemini is optional: it never supplies companies, and the demo runs without it.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API'],
    github: 'https://github.com/Arpan7125/vc-sourcing-app',
    live: 'https://vc-sourcing-app.vercel.app',
  },
  {
    name: 'Gaadi',
    updated: '2027-01-01',
    subtitle: 'What a car uses and costs to drive',
    blurb:
      'A website and an Android app. Pick two cars, and they drive along a 3D road until one litre runs out. Both use live figures from a US government service, shown in km per litre, and give the cost of a month at your own fuel price. It began as a coursework app in February 2026, and I rebuilt it in January 2027 with AI help. The app needs Android 8 or newer.',
    stack: ['Kotlin', 'Jetpack Compose', 'JavaScript', 'Three.js'],
    github: 'https://github.com/Arpan7125/gaadi',
    live: 'https://arpan7125.github.io/gaadi/',
    download: 'https://github.com/Arpan7125/gaadi/releases/latest',
  },
  {
    name: 'Phatak',
    updated: '2027-01-01',
    subtitle: 'Gate and parking register for a campus',
    blurb:
      'A guard types a number plate and sees whose vehicle it is, whether it may come in, and where to park. Two gates can work at once without giving away the same place twice. It began as a coursework server in September 2025, and I rebuilt it in January 2027 with AI help. The campus in the demo is invented. The first load can take a minute.',
    stack: ['Node.js', 'Express', 'JavaScript'],
    github: 'https://github.com/Arpan7125/phatak',
    live: 'https://phatak-demo.onrender.com',
  },
  {
    name: 'Upside Down Communicator',
    updated: '2026-12-30',
    subtitle: 'Stranger Things cipher machine',
    blurb:
      'A fan project that turns messages into Morse, Christmas lights, binary, tones, glyphs and colour, and plays them on a second browser tab. 24 tests run before each update of the demo.',
    stack: ['JavaScript', 'Web Audio API', 'CSS3'],
    github: 'https://github.com/Arpan7125/-UPSIDE-DOWN-COMMUNICATOR-',
    live: 'https://arpan7125.github.io/-UPSIDE-DOWN-COMMUNICATOR-/',
  },
  {
    name: 'Hisaab',
    updated: '2027-01-01',
    subtitle: 'Payments that count exactly once',
    blurb:
      'A payments service that keeps its books right when messages arrive twice, come in at the same moment or stop halfway. Buttons in the demo cause that trouble on purpose. Written new in January 2027 with AI help. The demo simulates the message queue, and the first load can take a minute.',
    stack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL'],
    github: 'https://github.com/Arpan7125/hisaab',
    live: 'https://hisaab-demo.onrender.com',
  },
];

/** TODO(arpan): add the paper's title to `detail`, and a link if it has one. */
export const trophies = [
  {
    year: '2024',
    title: 'Winner, Smart India Hackathon internal round',
    detail: 'A team chatbot for mining law, which became Khanan',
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
