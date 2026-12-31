export interface ResearchRecord {
  id: string
  kind: 'preprint' | 'in-progress' | 'ongoing' | 'note'
  statusLabel: string
  title: string
  where: string
  when: string
  with?: string
  summary: string[]
  methods?: string[]
  findings?: string[]
  links: { label: string; url: string; note?: string }[]
}

export const researchRecords: ResearchRecord[] = [
  {
    id: 'orbit',
    kind: 'in-progress',
    statusLabel: 'Working paper',
    title: 'Vote share and residential sale prices in New York City',
    where: 'ORBIT',
    when: 'July 2024 to present',
    with: 'Joint research',
    summary: [
      'Do property prices vary with local voting patterns after accounting for the features of a home and the timing of its sale? We studied 520,365 sales across 51 council districts from 2016 through 2025.',
    ],
    methods: [
      'Hedonic regressions with district fixed effects and tests for spatial dependence.',
      'Wild-cluster bootstrap inference with 9,999 replications and time-trend placebo tests.',
      'Instrumental-variable and difference-in-differences specifications to investigate identification.',
    ],
    findings: [
      'All three vote-share measures were significant in the district model. None remained significant in two models with sale-year controls. One used borough effects. The other kept district effects and added unit counts, reducing the sample to 355,480 sales.',
      'The close-election instrument did not identify a causal effect in the main specification.',
    ],
    links: [
      { label: 'ORBIT methods and experiments', url: '/projects/orbit' },
      { label: 'Research code', url: 'https://github.com/Shrish-07/O.R.B.I.T.' },
    ],
  },
  {
    id: 'american-voter',
    kind: 'ongoing',
    statusLabel: 'Aresty Research Assistant',
    title: 'The American Voter Project',
    where: 'Rutgers University, Bloustein School of Planning and Public Policy',
    when: 'May 2026 to present',
    with: 'Advisor Dr. Debra Borie-Holtz',
    summary: [
      'Our group studies how changes to election laws since 2020 relate to voter turnout. I work with legislative and voting data, build predictive models and visualize the results of our statistical analyses.',
    ],
    links: [
      { label: 'Aresty Research Center', url: 'https://aresty.rutgers.edu/' },
    ],
  },
  {
    id: 'equity-signals',
    kind: 'preprint',
    statusLabel: 'Preprint',
    title: 'An Empirical Evaluation of Cross-Sectional Equity Signals Under Backtest Overfitting Diagnostics',
    where: 'Quantitative finance',
    when: '2026',
    with: 'Collaborative study',
    summary: [
      'I contributed to a study of equity signals based on momentum, reversal and volume. We wanted to see how often strong in-sample results survived a change in the test period.',
    ],
    methods: [
      'We held out each of 20 time blocks in turn, leaving a 105-day buffer on both sides.',
      'A separate weekly QuantConnect backtest simulated a 50-stock portfolio from January 2020 through August 2024.',
    ],
    findings: [
      'Mean Sharpe fell from 0.22 in sample to 0.03 out of sample.',
      'The study reports an overfitting diagnostic near 0.60. Of the folds in the top half by in-sample Sharpe, about 60 percent fell below the median out-of-sample Sharpe.',
    ],
    links: [
      { label: 'Validation procedure', url: '/projects/equity-signals' },
      { label: 'Manuscript and code', url: 'https://github.com/Sourish-07/cross-sectional-equity-validation' },
      { label: 'SSRN reference', url: 'https://doi.org/10.2139/ssrn.6078546', note: 'DOI 10.2139/ssrn.6078546' },
    ],
  },
  {
    id: 'dpsi',
    kind: 'note',
    statusLabel: 'Framework note',
    title: 'The Due Process Stress Index',
    where: 'Procedural fairness',
    when: '2026',
    summary: [
      'I explored how to represent procedural safeguards as five weighted indicators. The framework checks whether the indicators agree with the dependencies specified in the model.',
    ],
    links: [
      { label: 'Framework and note', url: 'https://github.com/Shrish-07/procedural-due-process-index' },
    ],
  },
]

export const writing: { title: string; kind: string; url: string; note: string }[] = [
  {
    title: 'Auditing the FairGround fairness benchmark against EU AI Act standards',
    kind: 'Audit memo',
    url: 'https://github.com/Shrish-07/fairground-fairness-benchmark',
    note: 'A replication study with tests for missing data and distribution shift.',
  },
  {
    title: 'The black box in the courtroom',
    kind: 'Essay',
    url: 'https://medium.com/@shrishvenugopal11',
    note: 'How courts can evaluate opaque risk assessments.',
  },
  {
    title: 'The law is moving at human speed in a machine-speed world',
    kind: 'Essay',
    url: 'https://medium.com/@shrishvenugopal11',
    note: 'The timing of automated decisions and legal review.',
  },
]

