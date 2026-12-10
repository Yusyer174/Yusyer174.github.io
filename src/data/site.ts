export const SITE = {
  name: 'Yus-Builds',
  title: 'Yus-Builds — AI Evaluation & Open Source',
  description:
    'Technology student exploring Python, machine learning and AI-agent evaluation through reproducible projects, rigorous testing and open-source collaboration.',
  url: 'https://yusyer174.github.io',
  github: 'https://github.com/Yusyer174',
  year: 2026,
};

export interface NexusProject {
  id: 'nexus';
  name: string;
  tagline: string;
  description: string;
  repo: string;
  demo: string;
  quickstart: string;
  integration: string;
  contributing: string;
  issues: string;
  feedbackIssue: string;
  actions: string;
  crossVersionReview: string;
  features: string[];
  stats: {
    contributors: number;
    mergedPRs: number;
    passedWorkflows: number;
    reviewCommit: string;
    reviewCommitUrl: string;
    date: string;
  };
  disclaimer: string;
  featured: boolean;
  tech: string[];
}

export interface HousingProject {
  id: 'housing';
  name: string;
  tagline: string;
  description: string;
  repo: string;
  modelCard: string;
  validation: string;
  geographic: { r2: number; mae: number; rmse: number; trainCells: number; testCells: number; evidence: string };
  comparison: { rows: number; groups: number; reservedRows: number; folds: number; maeReduction: number; evidence: string; models: { name: string; r2: number; mae: number }[] };
  diagnostics: { evidence: string; incomeDelta: number; lowBias: number; highBias: number };
  metrics: {
    r2: number;
    rmse: number;
    mae: number;
    trainSamples: number;
    holdoutSamples: number;
    split: string;
    randomState: number;
  };
  disclaimer: string;
  tech: string[];
  featured: boolean;
}

export const NEXUS_PROJECT: NexusProject = {
  id: 'nexus',
  name: 'NEXUS Agent Evaluation',
  tagline: 'Deterministic evaluator for structured AI-agent declarations',
  description:
    'NEXUS Agent Evaluation is a dependency-free Python evaluator designed to check structured AI-agent declarations against explicit test cases, including decisions, requested actions and evidence identifiers.',
  repo: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation',
  demo: 'https://yusyer174.github.io/Nexus-Agent-Evaluation/',
  quickstart: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/blob/main/docs/TRY_IT.md',
  integration: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/blob/main/docs/INTEGRATION.md',
  contributing: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/blob/main/CONTRIBUTING.md',
  issues: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/issues?q=is%3Aissue+is%3Aopen',
  feedbackIssue: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/issues/8',
  actions: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/actions',
  crossVersionReview:
    'https://github.com/Yusyer174/Nexus-Agent-Evaluation/pull/38#issuecomment-7224985678',
  features: [
    'Deterministic evaluation',
    'Structured declaration validation',
    'Synthetic test cases',
    'Evidence identifier checking',
    'Configurable acceptance thresholds',
    'Critical-failure rejection',
    'Report export',
    'Interactive browser demo',
    'CLI & GitHub Actions integration',
  ],
  stats: {
    contributors: 4,
    mergedPRs: 5,
    passedWorkflows: 7,
    reviewCommit: '098782399bbf8a988c7a800625694cfe33dd52ff',
    reviewCommitUrl:
      'https://github.com/Yusyer174/Nexus-Agent-Evaluation/commit/098782399bbf8a988c7a800625694cfe33dd52ff',
    date: '2026-11-26',
  },
  disclaimer:
    'NEXUS evaluates declared outputs. It does not execute agents, enforce runtime permissions, authenticate evidence or certify real-world agent safety.',
  featured: true,
  tech: ['Python', 'unittest', 'GitHub Actions', 'CLI'],
};

export const HOUSING_PROJECT: HousingProject = {
  id: 'housing',
  name: 'California Housing — Machine Learning Portfolio',
  tagline: 'Reproducible regression, geographic evaluation and model diagnostics',
  description:
    'An educational ML study of historical California median house values, progressing from a fixed linear baseline to geographic holdout, grouped cross-validation of three candidates and exploratory Random Forest diagnostics.',
  repo: 'https://github.com/Yusyer174/house-prices-prediction-portfolio',
  modelCard: 'https://github.com/Yusyer174/house-prices-prediction-portfolio/blob/main/MODEL_CARD.md',
  validation: 'https://github.com/Yusyer174/house-prices-prediction-portfolio/actions/runs/46605800454',
  geographic: { r2: 0.618172, mae: 50958.57, rmse: 74424.66, trainCells: 44, testCells: 11, evidence: 'https://github.com/Yusyer174/house-prices-prediction-portfolio/actions/runs/46148453511' },
  comparison: {
    rows: 14410, groups: 44, reservedRows: 6230, folds: 5, maeReduction: 10.37,
    evidence: 'https://github.com/Yusyer174/house-prices-prediction-portfolio/actions/runs/46148760695',
    models: [
      { name: 'Random Forest', r2: 0.648948, mae: 47578.25 },
      { name: 'Gradient Boosting', r2: 0.601424, mae: 50763.68 },
      { name: 'Linear regression', r2: 0.557791, mae: 53081.09 },
    ],
  },
  diagnostics: { evidence: 'https://github.com/Yusyer174/house-prices-prediction-portfolio/pull/17', incomeDelta: 47378.79, lowBias: 30717.38, highBias: -106222.72 },
  metrics: {
    r2: 0.616119,
    rmse: 70925.37,
    mae: 51215.08,
    trainSamples: 16512,
    holdoutSamples: 4128,
    split: '80/20',
    randomState: 42,
  },
  disclaimer:
    'Educational experiment on historical data. Not a housing valuation service or a model validated for real economic decisions.',
  tech: [
    'Python',
    'scikit-learn',
    'NumPy',
    'pandas',
    'Linear regression',
    'Random Forest',
    'Gradient Boosting',
    'Grouped cross-validation',
    'Permutation importance',
    'Data preprocessing',
    'Model evaluation',
  ],
  featured: false,
};

export interface ContributorItem {
  username: string;
  contribution: string;
  prs: { label: string; url: string }[];
}

export const CONTRIBUTORS: ContributorItem[] = [
  {
    username: 'Arniedude5342',
    contribution: 'Duplicate JSON key regression test',
    prs: [
      { label: 'PR #16', url: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/pull/16' },
    ],
  },
  {
    username: 'MohamedYasir-006',
    contribution: 'Duplicate evidence validation tests',
    prs: [
      { label: 'PR #20', url: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/pull/20' },
    ],
  },
  {
    username: 'Aadithya-kl',
    contribution:
      'CLI pass-rate boundaries, invalid UTF-8 regression tests and external cross-version review',
    prs: [
      { label: 'PR #26', url: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/pull/26' },
      { label: 'PR #27', url: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/pull/27' },
      {
        label: 'PR #38 review',
        url: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/pull/38#issuecomment-7224985678',
      },
    ],
  },
  {
    username: 'jwalith4418-Mj',
    contribution: 'Optional metadata and required prediction fields',
    prs: [
      { label: 'PR #28', url: 'https://github.com/Yusyer174/Nexus-Agent-Evaluation/pull/28' },
    ],
  },
];

export const MY_CONTRIBUTIONS = [
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/283',
    description: 'Merged partial numerical recheck of public side-run tables; two rounding errors corrected and credited in upstream erratum #284. Original conclusions unchanged.',
    status: 'Merged',
    evidence: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/blob/main/docs/11-research-laboratory/errata/2026-12-01-alfworld-ladder-r4-v6-d8-addendum-rounding.md',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/288',
    description: 'Merged supplemental public-cohort and descriptive-count recheck; nine pinned inputs, 16 checks, 13/13 upstream CI jobs before merge. Partial verification only.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/297',
    description: 'Merged CPU-only comparison of 300 paired units, with repeat-disagreement flags; 13/13 upstream CI jobs before merge. Descriptive, not a calibrated noise threshold.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/302',
    description: 'Merged terminal viewer for synthetic episode trajectories. The maintainer reran 22 focused tests, including the distinction between empty and unrecorded shown memory.',
    status: 'Merged',
    evidence: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/302#issuecomment-7415356032',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/303',
    description: 'Merged numerical recheck of 12 published contrasts. All 180 values matched at published precision; scope covered final intervals and floor-plan sensitivity, not sequential stopping decisions.',
    status: 'Merged',
    evidence: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/303#issuecomment-7414792434',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/315',
    description: 'Merged CPU-only Rung 0 descriptive flip annotation contract, with a synthetic fixture and a conservative uncalibrated interpretation.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/316',
    description: 'Merged nested-stage counterexample showing that published marginal tables do not uniquely identify interim contrasts; an existence result, not a historical estimate.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/319',
    description: 'Merged dated LF/CRLF byte-provenance amendments for two frozen PMLab receipts. The receipts, reports and scientific results were left unchanged.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/314',
    description: 'Merged user-authored ANL9 matched-record fixture correction. Companion maintainer PR #327 records the frozen-file amendment; both PR records share one merge commit.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/331',
    description: 'Merged by the AAMR maintainer on 2026-12-07 after 13/13 hosted CI jobs and local full validation (4,337 tests passed). CPU-only #297-to-Rung-0 converter with explicit provenance sidecar and synthetic golden fixture; no real ALFWorld data or #172 experiment is claimed.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/332',
    description: 'Draft; synchronized with current upstream main f3ce358. Latest head 7dfc4ad adds real-file task/family disjointness checks for bank versus v4/fresh/valid_seen pools, an oracle_self positive-control regression, and README wording that the length-matched final selection is not uniform. Fresh hosted CI run 48548676947 is queued; the earlier 13/13 result on 776d0de does not validate this head. Local isolated checks, tasks.py check, GPU cells and measured results are not claimed.',
    status: 'Validation running',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/333',
    description: 'Draft; synchronized with current upstream main f3ce358. Latest head 4ec891b adds article-boundary fixes for unarticled objects beginning with a, a default-step-limit regression, and explicit legacy put-in/put-on placements. Current hosted CI run 48548577713 is in progress; the older 11/13 result on 9f920d3 does not validate this head. The independent 20-real-failed-episode hand-check remains pending because public records lack per-step admissible-action observations and lamp-goal units.',
    status: 'Validation running',
  },
  {
    repo: 'Octop Memory',
    repoUrl: 'https://github.com/TencentCloud/octop-memory',
    pr: 'https://github.com/TencentCloud/octop-memory/pull/95',
    description: 'Merged bilingual recall regression suite: 18 synthetic cases, per-case top-five guards and two documented expected failures. Maintainer verified the guards; fork CI passed.',
    status: 'Merged',
  },
  {
    repo: 'Octop Memory — issue #85 follow-up',
    repoUrl: 'https://github.com/TencentCloud/octop-memory',
    pr: 'https://github.com/Yusyer174/octop-memory/pull/3',
    linkLabel: 'Open fork validation PR ↗',
    description: 'Fork-only draft validation PR #3 against current upstream develop (4024005): all six positive fixtures reject foreign-project Atom hits alongside the expected Atom and retain a same-project rank-five control. Two CI attempts failed the Ruff I001 import-order check; the import was moved into a helper and the module import block now matches existing tests. Third Python 3.12/3.13 run is in progress on head 7ed41c4. This is not an upstream PR; upstream submission and maintainer review remain blocked by the connected GitHub integration (403).',
    status: 'Fork validation',
  },
  {
    repo: 'Adaptive Agent Memory Research — first preprint',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/342',
    description: 'Accepted the maintainer-issued co-authorship invitation using the credit name Yus-Builds, with no affiliation and proposed CRediT roles Validation and Formal analysis. The maintainer confirms the final author list at the 2027-01-06 cut-off; full manuscript review and final-text approval remain required.',
    status: 'Invitation accepted',
  },
  {
    repo: 'AI-Research-Agent',
    repoUrl: 'https://github.com/hemanthkumar1012/AI-Research-Agent',
    pr: 'https://github.com/hemanthkumar1012/AI-Research-Agent/pull/2',
    description: 'Citation-source isolation regression test',
    status: 'Pending review',
  },
  {
    repo: 'RepoHeart',
    repoUrl: 'https://github.com/OpenAgentHQ/repo-heart',
    pr: 'https://github.com/OpenAgentHQ/repo-heart/pull/107',
    description: 'Synthetic failed workflow event fixture',
    status: 'Pending review',
  },
];

export const TOOLKIT = {
  programming: ['Python', 'Git'],
  ml: ['scikit-learn', 'NumPy', 'pandas'],
  quality: ['unittest', 'GitHub Actions', 'Regression testing', 'Reproducible fixtures'],
  learning: [
    'AI-agent evaluation',
    'Software architecture',
    'Local-model evaluation',
    'TypeScript',
    'Web development',
  ],
};
