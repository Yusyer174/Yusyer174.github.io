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
    reviewCommit: '5d6563a93e5a65538616d0d349aa17dda04d50df',
    reviewCommitUrl:
      'https://github.com/Yusyer174/Nexus-Agent-Evaluation/commit/5d6563a93e5a65538616d0d349aa17dda04d50df',
    date: '2026-12-10',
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
    description: 'Merged on 2026-12-13 as commit 324ad35 after maintainer approval and 13/13 hosted CI jobs (run 48851613136). Adds an opt-in deterministic whole-bank candidate sampler with token-count matching, evaluated-task exclusion and helper provenance. Its sampler was used for the measured random_other_type arm in the Qwen3-4B and Qwen3.5-9B relevance runs (#428, #434), with same-type tasks excluded; the unrestricted random_bank arm itself has not been measured.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/333',
    description: 'Merged on 2026-12-12 as commit 260c32a after maintainer review and 13/13 hosted CI jobs (run 48994710863). Adds conservative CPU-only failure tags, including desk-lamp procedure checks and explicit step-limit handling. The bounded independent 20-episode human hand-check is now documented by #370; it is not an accuracy estimate. Issue #177 was closed as completed on 2026-12-16; no remaining work is assigned under that issue.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/370',
    description: 'Merged on 2026-12-14 after 13/13 hosted CI checks. Documents the independent hand-check of 20 failed B03/B07 episodes; one rule-coverage miss and one evidence limitation are recorded. This bounded qualitative review is not an estimate of tag accuracy.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/373',
    description: 'Merged on 2026-12-13 after 13/13 hosted CI checks. Adds a length-matched same-type control that excludes the retrieved pair and uses a separate deterministic seed stream. The control was measured as implemented in the Qwen3-4B and Qwen3.5-9B relevance runs (#428, #434); the PR itself adds the sampler and CPU regression tests, not those GPU runs.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/374',
    description: 'Merged on 2026-12-13 after 13/13 hosted CI checks. Independently rechecks RULE-V2 and RT-SWAP packages, including script-generated outputs and registered contrast/provenance checks. This is a package recheck, not a new experiment.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/375',
    description: 'Merged on 2026-12-13 after 13/13 hosted CI checks. Independently rechecks HARD and COMPOUND paired intervals and records the limits of filename-based evidence checks. No new model runs are claimed.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/411',
    description: 'Merged on 2026-12-16 as commit 888a4ea after 13/13 hosted CI checks. Splits unreadable action output from readable but inadmissible commands, when the allowed-action list is available. The maintainer later identified follow-up requirements for an explicit not-checked marker and collecting all tags in one pass; these remain tracked separately in #401. Implements the scoped gap-1 contribution only.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/412',
    description: 'Merged on 2026-12-16 as commit 8bb69e3 after 13/13 hosted CI checks. Recognizes two documented CRLF-only declarations by recomputing the committed report digests and checking that the working copy is unchanged; frozen reports and scientific results remain untouched.',
    status: 'Merged',
  },
  {
    repo: 'Adaptive Agent Memory Research',
    repoUrl: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research',
    pr: 'https://github.com/krapcys1-maker/adaptive-agent-memory-research/pull/414',
    description: 'Merged on 2026-12-16 after exact-head 13/13 CI. Independently rechecks HARD-V1 step-limit curves, seven registered task-type contrasts across six task types and process counters; the maintainer reproduced all 8 intervals, 42 task-type rows and checked counters. Completes items 2–4 of #343; together with #375 and #439, all five items are complete and #343 is closed. No new model runs are claimed.',
    status: 'Merged',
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
    description: 'Fork-only draft validation PR #3 against current upstream develop (4024005): all six positive fixtures reject foreign-project Atom hits alongside the expected Atom and retain a same-project rank-five control. Latest fork CI run 48598741812 passed on head 35c7041. This is not an upstream PR; keep it validation-only and do not merge it. The separate upstream PR #120 remains Draft and awaits maintainer review.',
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
    description: 'Citation-source isolation regression test. Hosted workflows await upstream authorization; Vercel team access is not needed for this test-only change.',
    status: 'Pending authorization',
  },
  {
    repo: 'RepoHeart',
    repoUrl: 'https://github.com/OpenAgentHQ/repo-heart',
    pr: 'https://github.com/OpenAgentHQ/repo-heart/pull/107',
    description: 'Synthetic failed workflow event fixture for issue #55. The maintainer confirmed it matches the request; hosted workflows still await maintainer authorization.',
    status: 'Pending authorization',
  },
  {
    repo: 'RepoHeart',
    repoUrl: 'https://github.com/OpenAgentHQ/repo-heart',
    pr: 'https://github.com/OpenAgentHQ/repo-heart/pull/108',
    description: 'Draft fork contribution for issue #54: synthetic pull_request.synchronize fixture and exact routing regression coverage. The existing issues.opened duplicate_detection assertion was restored in the latest fork commit. Hosted workflows report action_required and await upstream maintainer authorization.',
    status: 'Pending authorization',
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
