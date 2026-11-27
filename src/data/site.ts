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
  tagline: 'Reproducible ML baseline on historical housing data',
  description:
    'An educational linear-regression baseline for historical California median house values. Preprocessing is fitted on training data only, using a fixed 80/20 split.',
  repo: 'https://github.com/Yusyer174/house-prices-prediction-portfolio',
  modelCard: 'https://github.com/Yusyer174/house-prices-prediction-portfolio/blob/main/MODEL_CARD.md',
  validation: 'https://github.com/Yusyer174/house-prices-prediction-portfolio/actions/runs/43220651075',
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
    repo: 'AI-Research-Agent',
    repoUrl: 'https://github.com/hemanthkumar1012/AI-Research-Agent',
    pr: 'https://github.com/hemanthkumar1012/AI-Research-Agent/pull/2',
    description: 'Draft citation-source isolation regression test',
    status: 'Draft PR',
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
