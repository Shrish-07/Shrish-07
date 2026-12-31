export type ProjectArea =
  | 'research'
  | 'machine-learning'
  | 'agents'
  | 'open-source'
  | 'software'
  | 'experiments'

export const areaLabels: Record<ProjectArea, string> = {
  research: 'Research',
  'machine-learning': 'Machine learning',
  agents: 'Agent systems',
  'open-source': 'Open source',
  software: 'Software engineering',
  experiments: 'Experiments',
}

export type ProjectTier = 'flagship' | 'selected' | 'archive'

export interface ProjectLink {
  label: string
  url: string
  note: string
}

export interface ProjectSection {
  heading: string
  body: string[]
}

export interface Project {
  slug: string
  name: string
  area: ProjectArea
  tier: ProjectTier
  period: string
  summary: string
  highlight: string
  role: string
  figure?: 'orbit-flow' | 'amyna-flow' | 'cache-bench' | 'risk-gates' | 'fairness-panel'
  sections: ProjectSection[]
  results?: string[]
  limits?: string[]
  links: ProjectLink[]
  citations?: string[]
}

export const projects: Project[] = [
  {
    slug: 'orbit',
    name: 'ORBIT',
    area: 'research',
    tier: 'flagship',
    period: 'July 2024 to present',
    summary:
      'We linked New York City property sales to election returns to study whether district vote shares help explain differences in sale prices.',
    highlight: 'None of the three vote-share measures remained significant in models with sale-year controls.',
    role: 'I co-developed the Python pipeline and worked on inference, model comparisons and reproducibility checks.',
    figure: 'orbit-flow',
    sections: [
      {
        heading: 'Which sales enter the study?',
        body: [
          'Election returns describe districts, while sale records identify individual properties. We used tax-lot geography to assign each sale to one of 51 council districts between 2016 and 2025.',
          'We started with 845,607 records. Removing duplicates and keeping sales above $10,000 left 566,956. Of those, 520,365 had complete data for the controls in our main analysis.',
        ],
      },
      {
        heading: 'What changes when we add sale year?',
        body: [
          'Our hedonic regressions account for property characteristics and district fixed effects. We compared three measures of Democratic vote share. Two come from mayoral elections, using either the two-party vote or all votes. The third uses the two-party presidential vote.',
          'All three vote-share measures were statistically significant in the district fixed-effects model with 520,365 sales. None remained significant in two specifications with sale-year controls. One used borough effects and kept the full sample. The other kept district effects, added a control for the number of units and used the 355,480 sales with that information.',
          'Year effects account for price changes shared across districts in a given year. Because the specifications also differ in geography or sample composition, the comparison cannot isolate the effect of adding year controls alone.',
          'We used 9,999 wild-cluster bootstrap replications for inference. We also examined spatial dependence and ran time-trend placebo tests to check how sensitive the estimates were to the timing of elections.',
        ],
      },
      {
        heading: 'Predicting prices on a holdout set',
        body: [
          'In a separate experiment we compared seven model variants, including LightGBM, XGBoost, CatBoost and Random Forest. We held out later observations, compared mean absolute errors and used SHAP to interpret model predictions.',
          'We selected the tuned Random Forest by holdout MAE. Its error was 0.4016 in log-price units. We used the same holdout to compare models, so the score describes that retrospective experiment. It cannot identify a causal effect of vote share.',
        ],
      },
      {
        heading: 'Reproducing the analysis',
        body: [
          'The 86-stage pipeline records input provenance, temporal splits and experiment selection. We excluded fields such as 2026 tax assessments that would leak future information into historical predictions. We also packaged a Streamlit interface with Docker and added automated checks in GitHub Actions.',
        ],
      },
    ],
    results: [
      'The October 2026 verification summary records 841 checks across 27 verifiers with no mismatches.',
    ],
    limits: [
      'The sales data are observational. The main close-election instrumental-variable specification cannot identify a causal effect.',
      'In the City of Yes difference-in-differences analysis, the 2022 to 2025 specification that treated 2024 as a pre-policy year gave a bootstrap p-value of 0.9829.',
    ],
    links: [
      {
        label: 'ORBIT source and methods',
        url: 'https://github.com/Shrish-07/O.R.B.I.T.',
        note: 'Data definitions, model specifications and experiment logs.',
      },
      {
        label: 'Regression specifications',
        url: 'https://github.com/Shrish-07/O.R.B.I.T./blob/main/results/robustness_checks_v3.json',
        note: 'Estimates, sample sizes and bootstrap p-values for models 4, 5 and 6.',
      },
      {
        label: 'City of Yes estimates',
        url: 'https://github.com/Shrish-07/O.R.B.I.T./blob/main/results/causal/city_of_yes_did_results_v3.json',
        note: 'Difference-in-differences estimates and bootstrap intervals.',
      },
      {
        label: 'Verification report',
        url: 'https://github.com/Shrish-07/O.R.B.I.T./blob/main/results/verification_summary.json',
        note: 'The committed consistency checks.',
      },
    ],
    citations: [
      'NYC Department of City Planning, PLUTO and PAD tax-lot data.',
      'NYC Department of Finance and ACRIS, property sales records.',
      'NYC Board of Elections, council and precinct election returns.',
      'Lundberg and Lee, A Unified Approach to Interpreting Model Predictions, NeurIPS 30, 2017.',
    ],
  },
  {
    slug: 'amyna',
    name: 'Amyna',
    area: 'agents',
    tier: 'flagship',
    period: 'October 2026 to present',
    summary:
      'Our four-agent prototype checks a medical bill against visit records and policy documents, then drafts a dispute.',
    highlight: 'Our team won the Relay Interactive Agents Track at MHacks 2026.',
    role: 'I co-built the FastAPI and PostgreSQL backend on a four-person team. My work included retrieval, voice tools, worker coordination and testing.',
    figure: 'amyna-flow',
    sections: [
      {
        heading: 'The MHacks prototype',
        body: [
          'At MHacks we built a prototype that checked a bill against visit evidence and helped a patient draft a dispute. An orchestrator coordinated three specialists for visits, bills and disputes.',
        ],
      },
      {
        heading: 'The current agent workflow',
        body: [
          'The agents exchange typed messages and use scoped tools. Persisted state lets a patient resume a dispute later. The workflow requires consent before an external action and refers sensitive cases to a person.',
          'I worked on filtered BM25 retrieval over synthetic policy documents. The draft can cite the passages behind a claim, so a reviewer can trace a discrepancy back to its source.',
        ],
      },
      {
        heading: 'What happens when two workers claim one job?',
        body: [
          'After MHacks, I moved three workflows into durable jobs with idempotent retries. Two workers could read the same pending job before either updated it. I replaced that sequence with a guarded SQL UPDATE RETURNING statement.',
          'The update only succeeds while the job is pending. A worker that loses the race gets no row back. I tested the change across five two-worker races.',
        ],
      },
      {
        heading: 'Testing the boundaries',
        body: [
          'I added an intent evaluation harness to pytest with seven labeled examples, three injection probes and checks for safety invariants. The examples exercise specific failure cases and are too few to estimate general accuracy.',
          'I integrated xAI voice tool calling and Telnyx call control over HTTPS and SIP. I added mock integration tests, Ed25519 webhook verification, regression tests for redaction and audit-chain integrity, and database migrations for recordings and audit fields.',
          'The expanded GitHub Actions workflow tests Python on Linux and Windows, checks TypeScript and OpenAPI contract drift, builds Docker images and runs mock HTTP smoke tests.',
        ],
      },
    ],
    limits: [
      'The prototype uses synthetic policy documents and mock calls. It has no clinical validation.',
    ],
    links: [
      {
        label: 'MHacks submission',
        url: 'https://devpost.com/software/billdozer',
        note: 'The original team demonstration.',
      },
      {
        label: 'Original repository',
        url: 'https://github.com/Shrish-07/Supreme-Waffles',
        note: 'The hackathon project and subsequent changes.',
      },
      {
        label: 'Active repository',
        url: 'https://github.com/tiwari-ira/amyna',
        note: 'Ongoing development with teammates.',
      },
      {
        label: 'Post-hackathon changes',
        url: 'https://github.com/tiwari-ira/amyna/pull/7',
        note: 'The October 19 merge covering job claims, evaluation and CI.',
      },
    ],
  },
  {
    slug: 'courtlistener',
    name: 'CourtListener',
    area: 'open-source',
    tier: 'flagship',
    period: 'December 2025 to present',
    summary:
      'I contributed a tokenization cache to CourtListener and proposed a Django command to repair text damaged by a legacy importer.',
    highlight: 'The merged patch cut a local repeated-input benchmark from about 0.22 to 0.003 seconds.',
    role: 'I submitted both pull requests as a volunteer contributor to the Free Law Project.',
    figure: 'cache-bench',
    sections: [
      {
        heading: 'Avoiding repeated tokenization',
        body: [
          'CourtListener groups similar parenthetical explanations in court opinions. The clustering code can tokenize the same text many times in a single run. I cached each result and evicted the least recently used entry when the cache filled up.',
          'The cache holds at most 4,096 entries. When a maintainer flagged failures in the tests, I traced them to cached tokens surviving between runs. Clearing the cache at the start of each clustering invocation keeps runs independent and preserves the grouping and scoring logic.',
          'The maintainers merged PR #6703 on January 8, 2026. The pull request reports an approximately 65-fold speedup on a local, tokenization-heavy workload with repeated inputs. The benchmark covers that operation alone.',
        ],
      },
      {
        heading: 'Repairing legacy encodings',
        body: [
          'An old importer read Windows-1252 bytes as Latin-1. Some punctuation became control characters in stored opinion text. In PR #7748 I proposed an idempotent repair command that can safely skip records it has already fixed.',
          'The command selects candidates in SQL batches, saves changes through the Django ORM and requests citation reannotation where needed. Regression tests cover dry runs, repeated execution and documents containing mixed encodings.',
        ],
      },
    ],
    limits: [
      'The encoding repair remains open upstream. The pull request tracks its review status.',
    ],
    links: [
      {
        label: 'Merged PR #6703',
        url: 'https://github.com/freelawproject/courtlistener/pull/6703',
        note: 'Benchmark, maintainer discussion and patch.',
      },
      {
        label: 'Open PR #7748',
        url: 'https://github.com/freelawproject/courtlistener/pull/7748',
        note: 'Repair logic, tests and review status.',
      },
      {
        label: 'CourtListener source',
        url: 'https://github.com/freelawproject/courtlistener',
        note: 'The upstream repository.',
      },
    ],
  },
  {
    slug: 'mcp-trading-agent',
    name: 'MCP Trading Agent',
    area: 'agents',
    tier: 'flagship',
    period: 'October 2026',
    summary:
      'I built a Python research prototype that uses Claude to propose trades and a separate risk engine to check each decision.',
    highlight: 'Python enforces liquidity filters, volatility-based sizing and stop-loss exits. Dry-run mode is the default.',
    role: 'I implemented the Model Context Protocol client, decision loop, risk checks and optional sentiment pipeline.',
    figure: 'risk-gates',
    sections: [
      {
        heading: 'From a quote to a proposed order',
        body: [
          'The agent reads quotes and portfolio data through MCP tools over Streamable HTTP. The client uses OAuth and PKCE. The model returns a structured decision with bounded scores, and Python computes the total used by the sizing rules.',
          'A separate monitor checks open positions between the three scheduled decision cycles. When a stop-loss condition is met, the engine forces a sale regardless of the model’s recommendation. Usage records track token costs for each request.',
        ],
      },
      {
        heading: 'Selecting a weekly universe',
        body: [
          'An optional step scores news headlines in batches with ModernBERT using PyTorch and Transformers. The pipeline checks the label map, selects a CPU or GPU and supports FP16 on CUDA. DistilBERT serves as a fallback.',
          'The selection step keeps existing holdings in the universe. If the sentiment pipeline fails, the agent retains the previous list.',
        ],
      },
    ],
    limits: [
      'The default configuration simulates orders. I used the prototype to study how the risk checks interact with model decisions.',
    ],
    links: [
      {
        label: 'MCP Trading Agent source',
        url: 'https://github.com/Shrish-07/MCP',
        note: 'Tool client, risk engine and sentiment scoring.',
      },
    ],
  },
  {
    slug: 'equity-signals',
    name: 'Cross-sectional equity signals',
    area: 'research',
    tier: 'selected',
    period: '2025 to 2026',
    summary:
      'We tested whether stock rankings based on momentum, reversal and volume held up in periods we had set aside for evaluation.',
    highlight: 'Mean Sharpe fell from 0.22 in sample to 0.03 out of sample across the validation folds.',
    role: 'I contributed to the analysis of cross-sectional signals in this collaborative study.',
    sections: [
      {
        heading: 'Separating training and test periods',
        body: [
          'We divided the time series into 20 blocks. Each block served as a test period, with a 105-day buffer on either side to reduce leakage from overlapping observations.',
          'The repository calls this Combinatorial Purged Cross-Validation. The implementation holds out one block at a time, so the results describe those 20 splits.',
        ],
      },
      {
        heading: 'How we counted reversals in rank',
        body: [
          'We ranked folds by their in-sample Sharpe ratios. Among the top half, we counted how many fell below the median out-of-sample Sharpe. The resulting fraction was about 0.60.',
          'The paper calls this a Probability of Backtest Overfitting diagnostic. The unit of comparison in this implementation is a fold, so the estimate applies to the ranking of test periods.',
        ],
      },
      {
        heading: 'A separate historical backtest',
        body: [
          'The QuantConnect backtest used a different universe and rebalanced a portfolio of 50 stocks weekly from January 2020 through August 2024. The report gives a Sharpe ratio of −0.57 for this run.',
        ],
      },
    ],
    limits: [
      'The estimate depends on the chosen signal family, sample and validation procedure.',
    ],
    links: [
      {
        label: 'Research code and manuscript',
        url: 'https://github.com/Sourish-07/cross-sectional-equity-validation',
        note: 'The dataset builder, validation runner and overfitting diagnostic.',
      },
      {
        label: 'SSRN reference',
        url: 'https://doi.org/10.2139/ssrn.6078546',
        note: 'DOI 10.2139/ssrn.6078546 as listed in the repository.',
      },
      {
        label: 'QuantConnect backtest',
        url: 'https://www.quantconnect.cloud/backtest/c3b036b3c9c13a2161a484db6037baac/?theme=chrome',
        note: 'Historical portfolio simulation.',
      },
    ],
    citations: [
      'Bailey, Borwein, López de Prado and Zhu, The Probability of Backtest Overfitting, Journal of Computational Finance 20(4), 2017.',
      'López de Prado, Advances in Financial Machine Learning, Wiley, 2018.',
    ],
  },
  {
    slug: 'algorithmic-auditor',
    name: 'Algorithmic Auditor',
    area: 'machine-learning',
    tier: 'selected',
    period: 'December 2025',
    summary:
      'I trained a mortgage approval classifier on public HMDA records and examined how its predictions varied across groups.',
    highlight: 'The 200-tree Random Forest scored about 0.79 ROC-AUC on a stratified holdout set.',
    role: 'I built the preprocessing, training and evaluation pipeline.',
    figure: 'fairness-panel',
    sections: [
      {
        heading: 'Ranking applications',
        body: [
          'I reserved 20 percent of the records for testing and trained a Random Forest with a maximum depth of eight and at least 200 observations per leaf. The model excludes race from its inputs.',
          'The baseline report records 41,855 cleaned rows and includes group-level SHAP analyses. Predictions stayed the same when the race field changed in isolation. Since race was excluded from training, that check cannot establish fairness. Other features can still correlate with race.',
        ],
      },
      {
        heading: 'Comparing groups at a fixed threshold',
        body: [
          'ROC-AUC measures how well the model ranks positive cases above negative ones. To compare groups, I also needed to choose a decision threshold. The audit uses 0.7 and computes rates on the full sample.',
          'Demographic parity compares the share of positive predictions in each group. Equal opportunity compares true positive rates among applicants whose loans were approved.',
        ],
      },
    ],
    limits: [
      'Changing the threshold or using only the held-out sample can change the group rates. I used the classifier exclusively for evaluation.',
    ],
    links: [
      {
        label: 'Algorithmic Auditor source',
        url: 'https://github.com/Shrish-07/algorithmic-auditor',
        note: 'Training configuration, baseline report and fairness diagnostics.',
      },
    ],
    citations: [
      'Home Mortgage Disclosure Act data, United States Consumer Financial Protection Bureau and FFIEC.',
    ],
  },
  {
    slug: 'politifolio',
    name: 'Politi-folio',
    area: 'software',
    tier: 'selected',
    period: 'February 2026',
    summary:
      'Our team built a dashboard that pairs XRP Ledger testnet activity with address screening and risk flags.',
    highlight: 'First place in the BNY Sponsor Prize at TartanHacks 2026.',
    role: 'I co-built the React and TypeScript frontend and the Node.js and Express backend. I worked on Vite configuration, application startup and API proxying.',
    sections: [
      {
        heading: 'Connecting the ledger and the dashboard',
        body: [
          'The Node.js and Express backend reads ledger activity and coordinates sanctions screening. The frontend displays flags alongside the corresponding transactions. I configured the development proxy so the browser could reach the API through the same origin as the app.',
        ],
      },
    ],
    limits: [
      'We built the prototype against a test network for the hackathon.',
    ],
    links: [
      {
        label: 'Team repository',
        url: 'https://github.com/jabnow/Politi-folio',
        note: 'Frontend, API and ledger integration.',
      },
      {
        label: 'Demonstration',
        url: 'https://politifolio.netlify.app/',
        note: 'The hackathon frontend.',
      },
    ],
  },
  {
    slug: 'fairground-audit',
    name: 'FairGround benchmark audit',
    area: 'machine-learning',
    tier: 'selected',
    period: '2026',
    summary:
      'I examined how sensitive the FairGround benchmark was to preprocessing choices and changes in the input data.',
    highlight: 'I tested how missing data and distribution shifts affected comparisons between models.',
    role: 'I ran replication experiments and wrote the audit memo.',
    sections: [
      {
        heading: 'Reproducing a fairness comparison',
        body: [
          'FairGround provides datasets and pipelines for comparing fairness metrics. I tried to reproduce the reported results and tracked which preprocessing choices I had to infer from the code.',
          'The memo also considers which questions a statistical benchmark can answer when a reviewer is assessing a legal standard.',
        ],
      },
    ],
    links: [
      {
        label: 'Audit notebooks and memo',
        url: 'https://github.com/Shrish-07/fairground-fairness-benchmark',
        note: 'Replication and sensitivity experiments.',
      },
    ],
    citations: [
      'Simson, Fabris, Fröhner, Kreuter and Kern, the FairGround Corpus for algorithmic fairness research, arXiv 2510.22363, 2025.',
    ],
  },
  {
    slug: 'due-process-index',
    name: 'Due Process Stress Index',
    area: 'experiments',
    tier: 'archive',
    period: '2026',
    summary: 'I wrote a Python framework for examining procedural safeguards in automated decisions.',
    highlight: 'The framework checks dependencies between five indicators when computing a composite score.',
    role: 'I implemented the indicators and wrote the accompanying framework note.',
    sections: [
      {
        heading: 'Defining the indicators',
        body: [
          'The model considers notice, time to respond, opportunities to contest a decision, human override and error correction. It records failure modes when the indicators violate the specified dependencies.',
          'The index is illustrative. The weights and rules encode assumptions that would need validation before use on real cases.',
        ],
      },
    ],
    links: [
      {
        label: 'Framework and note',
        url: 'https://github.com/Shrish-07/procedural-due-process-index',
        note: 'Indicator definitions and dependency checks.',
      },
    ],
  },
  {
    slug: 'ai-legal-sim',
    name: 'AI-mediated procedure simulation',
    area: 'experiments',
    tier: 'archive',
    period: '2026',
    summary: 'I modeled how agents with limited information respond to deadlines in an automated decision process.',
    highlight: 'In one configuration, exploiting a deadline led to a violation in every simulated case.',
    role: 'I implemented the simulation and ran the experiments.',
    sections: [
      {
        heading: 'Changing the strategy',
        body: [
          'The baseline agents completed their cases without violations. I kept the rules fixed and changed the agents’ strategy to exploit a deadline. The result depends on those simulated rules and assumptions.',
        ],
      },
    ],
    links: [
      {
        label: 'Simulation source',
        url: 'https://github.com/Shrish-07/ai-legal-simulation',
        note: 'Experiment configurations and results.',
      },
    ],
  },
  {
    slug: 'lawlens',
    name: 'LawLens',
    area: 'software',
    tier: 'archive',
    period: '2025',
    summary: 'A document summarizer with a Next.js frontend and a FastAPI backend.',
    highlight: 'The API extracts PDF text with PyPDF and sends 800-character chunks to DistilBART.',
    role: 'I contributed to the document summarizer.',
    sections: [
      {
        heading: 'Handling a long document',
        body: [
          'Splitting the text keeps each model input short, though a passage can lose context when a chunk ends mid-argument. The API stores document ownership in SQLite using SQLAlchemy and removes expired files. It uses JWT sessions and bcrypt password hashes.',
        ],
      },
    ],
    links: [
      {
        label: 'LawLens source',
        url: 'https://github.com/Shrish-07/Lawlens',
        note: 'Web application and API.',
      },
    ],
  },
  {
    slug: 'vitatrack',
    name: 'VitaTrack',
    area: 'software',
    tier: 'archive',
    period: '2025',
    summary: 'A dashboard for local weather, air quality and alerts, alongside a hydration tracker.',
    highlight: 'One ZIP code lookup supplies data for the standard layout, a simplified view and spoken updates.',
    role: 'I contributed to the dashboard.',
    sections: [
      {
        heading: 'Combining local feeds',
        body: [
          'The backend collects weather from OpenWeather, air quality from EPA AirNow and alerts from disaster feeds. The interface can read updates aloud so users can check conditions without scanning the dashboard.',
        ],
      },
    ],
    links: [
      {
        label: 'VitaTrack source',
        url: 'https://github.com/Shrish-07/VitaTrack',
        note: 'Frontend and API integrations.',
      },
    ],
  },
  {
    slug: 'attune',
    name: 'Attune',
    area: 'experiments',
    tier: 'archive',
    period: '2026, NexHacks',
    summary: 'Our team explored how computer vision could flag potential falls for a caregiver.',
    highlight: 'The prototype combined YOLOv8 detection with a LiveKit stream.',
    role: 'I contributed to the team prototype at NexHacks.',
    sections: [
      {
        heading: 'Processing a camera feed',
        body: [
          'The demo accepts webcam feeds or recorded clips. It uses YOLOv8 and Overshoot.ai to analyze activity and surfaces possible signs of distress for review. The prototype has no clinical validation.',
        ],
      },
    ],
    links: [
      {
        label: 'NexHacks submission',
        url: 'https://devpost.com/software/h-pi5j48',
        note: 'Project description and demo.',
      },
      {
        label: 'Team repository',
        url: 'https://github.com/Shrish-07/NexHacks',
        note: 'Hackathon source.',
      },
    ],
  },
  {
    slug: 'trust-me-bro',
    name: 'Trust Me Bro',
    area: 'experiments',
    tier: 'archive',
    period: '2026, Hack@Brown',
    summary: 'A party game where players bet on a verdict generated from speech and simulated sensor readings.',
    highlight: 'A Node.js server broadcasts each round to the React interface over WebSockets.',
    role: 'I contributed to the team build at Hack@Brown.',
    sections: [
      {
        heading: 'Keeping the game in sync',
        body: [
          'The game combines a transcript with a physiological signal to generate a score. We mocked the sensor input and parts of the Gemini analysis for the demo. The score determines the outcome of a round.',
        ],
      },
    ],
    links: [
      {
        label: 'Team repository',
        url: 'https://github.com/Sourish-07/HackBrown',
        note: 'Game logic, backend and frontend.',
      },
    ],
  },
  {
    slug: 'intellicare',
    name: 'IntelliCare AI',
    area: 'experiments',
    tier: 'archive',
    period: '2026, HackDartmouth XI',
    summary: 'Our team built a prototype that summarizes events across rooms for a nursing dashboard.',
    highlight: 'The pipeline compresses event streams before passing them to a language model.',
    role: 'I contributed to the team build at HackDartmouth XI.',
    sections: [
      {
        heading: 'Reducing prompt length',
        body: [
          'A summarization step condenses each room’s event history before a user asks a question through a LiveKit voice interface. We explored how much context we could preserve with a smaller prompt. The prototype was a hackathon demonstration.',
        ],
      },
    ],
    links: [
      {
        label: 'Team repository',
        url: 'https://github.com/Sourish-07/HackDartmouth',
        note: 'Event processing and the voice interface.',
      },
    ],
  },
]

export const flagshipProjects = projects.filter((p) => p.tier === 'flagship')

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
