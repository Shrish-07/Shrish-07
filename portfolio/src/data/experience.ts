export const education = {
  school: 'Rutgers University',
  place: 'New Brunswick, New Jersey',
  degrees: [
    'Bachelor of Science in Computer Science',
    'Bachelor of Arts in Mathematics',
  ],
  graduation: 'Expected June 2029',
  coursework: [
    'Data Structures',
    'Linear Algebra',
    'Calculus III',
    'Computer Architecture',
    'Discrete Structures I',
  ],
}

export interface Role {
  title: string
  org: string
  period: string
  location?: string
  body: string[]
  links?: { label: string; url: string }[]
}

export const roles: Role[] = [
  {
    title: 'Aresty Research Assistant',
    org: 'The American Voter Project, Bloustein School of Planning and Public Policy',
    period: 'May 2026 to present',
    location: 'Rutgers University',
    body: [
      'I am one of eight research assistants selected for the project. With Dr. Debra Borie-Holtz as my advisor, I study how changes to election laws since 2020 relate to voter turnout.',
      'I prepare voting and legislative data for statistical analysis, develop predictive models and visualize the results for our research group.',
    ],
    links: [
      { label: 'Aresty Research Center', url: 'https://aresty.rutgers.edu/' },
    ],
  },
  {
    title: 'Open-source contributor',
    org: 'CourtListener, Free Law Project',
    period: 'December 2025 to present',
    body: [
      'I worked with maintainers on a caching patch for citation clustering. The review led me to change when the cache clears so consecutive runs stay independent.',
      'My second contribution is an open pull request for a Django command that repairs incorrectly decoded text in batches.',
    ],
    links: [
      {
        label: 'Merged PR #6703',
        url: 'https://github.com/freelawproject/courtlistener/pull/6703',
      },
      {
        label: 'Open PR #7748',
        url: 'https://github.com/freelawproject/courtlistener/pull/7748',
      },
    ],
  },
]

export interface Award {
  title: string
  org: string
  when: string
  kind: 'nomination' | 'team-award'
  body: string
  link?: { label: string; url: string }
}

export const awards: Award[] = [
  {
    title: 'CRA Outstanding Undergraduate Researcher Award nominee',
    org: 'Computing Research Association',
    when: 'October 2026',
    kind: 'nomination',
    body:
      'I was nominated for the Computing Research Association’s undergraduate research award.',
  },
  {
    title: 'First place, Relay Interactive Agents Track',
    org: 'MHacks 2026, University of Michigan',
    when: 'October 2026',
    kind: 'team-award',
    body:
      'Our four-person team won the track for Amyna. I co-built the backend for the medical-bill dispute prototype.',
    link: { label: 'MHacks submission', url: 'https://devpost.com/software/billdozer' },
  },
  {
    title: 'First place, BNY Sponsor Prize',
    org: 'TartanHacks 2026, Carnegie Mellon University',
    when: 'February 2026',
    kind: 'team-award',
    body:
      'Our team built Politi-folio to screen XRP Ledger testnet transactions. I worked on application startup, Vite configuration and the API proxy.',
    link: { label: 'Repository', url: 'https://github.com/jabnow/Politi-folio' },
  },
]

export const skillGroups: { group: string; items: { name: string; evidence: string }[] }[] = [
  {
    group: 'Programming',
    items: [
      { name: 'Python', evidence: 'ORBIT, Amyna and the MCP Trading Agent' },
      { name: 'SQL', evidence: 'PostgreSQL worker claims in Amyna' },
      { name: 'R, C, C++ and Java', evidence: 'Additional languages I use' },
      { name: 'TypeScript and JavaScript', evidence: 'Politi-folio and LawLens' },
    ],
  },
  {
    group: 'Statistics',
    items: [
      { name: 'Fixed effects and wild-cluster bootstrap', evidence: 'ORBIT inference study' },
      { name: 'Spatial GIS', evidence: 'Matching tax lots to council districts in ORBIT' },
      { name: 'Instrumental variables and difference-in-differences', evidence: 'ORBIT identification checks' },
      { name: 'Purged validation and backtest diagnostics', evidence: 'Cross-sectional equity signals' },
    ],
  },
  {
    group: 'Machine learning',
    items: [
      { name: 'pandas, NumPy and scikit-learn', evidence: 'Algorithmic Auditor and ORBIT' },
      { name: 'LightGBM, XGBoost, CatBoost and SHAP', evidence: 'ORBIT prediction experiments' },
      { name: 'PyTorch and Transformers', evidence: 'ModernBERT inference in the MCP Trading Agent' },
    ],
  },
  {
    group: 'Software engineering',
    items: [
      { name: 'FastAPI, PostgreSQL, SQLAlchemy and Alembic', evidence: 'Amyna backend' },
      { name: 'uAgents and tool calling', evidence: 'Amyna agent orchestration' },
      { name: 'Claude API and Model Context Protocol', evidence: 'Structured decisions in the MCP Trading Agent' },
      { name: 'WebSockets', evidence: 'Round updates in Trust Me Bro' },
      { name: 'Django', evidence: 'CourtListener encoding repair' },
      { name: 'React, Node.js and Express', evidence: 'Politi-folio dashboard and API' },
      { name: 'Next.js', evidence: 'LawLens document interface' },
    ],
  },
  {
    group: 'Testing and reproducibility',
    items: [
      { name: 'pytest and GitHub Actions', evidence: 'Amyna regression tests and cross-platform CI' },
      { name: 'Docker', evidence: 'ORBIT Streamlit interface and Amyna builds' },
      { name: 'LaTeX', evidence: 'Equity signal manuscript' },
    ],
  },
]
