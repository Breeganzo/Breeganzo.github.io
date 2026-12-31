import type { Project, Track } from './types'

// ─────────────────────────────────────────────────────────────────────────────
// Every highlight below must be traceable to a resume, a repository, or a
// confirmed first-hand account. If a claim cannot be supported, it is removed
// rather than softened.
//
// Client engagements use sector-neutral descriptions, architecture-level
// detail only, and no repository link.
// ─────────────────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: 'entsoe-power-forecasting',
    name: 'Energy Market Analysis: Day-Ahead Power Price Forecasting (DE-LU)',
    tagline:
      'Hourly day-ahead electricity price forecasts for Germany and Luxembourg, tested over a full year out of sample and issued live every morning before the auction closes.',
    track: 'quant',
    status: 'complete',
    featured: true,
    stack: ['Python', 'LightGBM', 'scikit-learn', 'SHAP', 'pandas', 'pytest', 'GitHub Actions'],
    repo: 'https://github.com/Breeganzo/de-lu-power-price-forecast',
    demo: 'https://breeganzo.github.io/de-lu-power-price-forecast/',
    highlights: [
      '34,320 hours of public market data (January 2023 to November 2026) from SMARD, the Bundesnetzagentur data platform, cross-checked against ENTSO-E Transparency Platform series before any modelling.',
      'Every model input is limited to what is known when the auction closes at 12:00 on the day before delivery. Measured load and generation are lagged by two days, and automated tests fail if any feature reads later data.',
      'Walk-forward test over 365 delivery days with a daily refit: mean absolute error of 29.35 €/MWh against 43.68 for the seasonal naive benchmark, a 32.8% reduction (Diebold-Mariano statistic 6.17).',
      'Adding the system operators’ wind, solar and load forecasts cuts the error to 16.92 €/MWh. That figure is reported separately, because those forecasts are not reliably public before the auction.',
      'Conformalized quantile regression gives 90% prediction intervals that cover 89.4% of realised prices out of sample. The uncorrected quantile band covers only 72.2%.',
      'A scheduled job forecasts the next delivery day every morning and commits the result before the auction closes, so the live track record cannot be produced with hindsight.',
    ],
    table: {
      caption: 'Out-of-sample results, 1 December 2025 to 30 November 2026 (8,760 hours)',
      columns: ['Model', 'MAE (€/MWh)', 'Against naive'],
      rows: [
        ['Seasonal naive (same hour last week)', '43.68', 'baseline'],
        ['Ridge regression, pre-auction features', '30.48', '-30.2%'],
        ['LightGBM, pre-auction features', '29.35', '-32.8%'],
        ['LightGBM, plus operator forecasts', '16.92', '-61.3%'],
      ],
      note: 'The last row uses forecasts that are published after the auction closes on the public platform. It measures the value of weather information and is not a pre-auction result.',
    },
    body: [
      'DE-LU is one of the most liquid power markets in Europe, and its large wind and solar fleet makes prices swing from negative to several hundred euros within a day. The day-ahead auction closes at 12:00 Berlin time, every day of the year, and sets the price for each hour of the next day. A forecast is only useful if it is made before that moment, so the whole project is organised around what is actually known at 12:00.',
      'An earlier version of this project reported a 61% error reduction as its headline. Rebuilding it showed that the price file mixed hourly and quarter-hourly products, that some inputs used measurements from after the auction, and that the 61% depended on forecasts published too late to use. The current version uses a clean dataset, enforces the timing rules in tests, and reports 32.8% as the result that can honestly be achieved before the auction from public data.',
      'Two findings are worth more than the headline. A ridge regression on the same inputs comes within 4% of the gradient-boosted model, so the gain comes from the information and not from the model class. And used to pick the four cheapest and four dearest hours of each day, the forecast captures 90.2% of the spread available with perfect foresight, which is what matters for storage and flexible demand.',
      'The repository includes the dataset, a command to download it again from the source, a written report, and a dashboard. The dashboard shows the training and test windows, a record of every forecast day with its error and whether it called the direction of the price move, and the daily live forecast. Three panels are interactive: a battery whose storage and efficiency the reader sets and which is then steered by the forecast through the test year, the price by share of wind and solar, and the hours with negative prices.',
    ],
  },

  {
    slug: 'pipebreak',
    name: 'PIPEBREAK',
    tagline:
      'A benchmark that measures whether an AI agent knows when to stop and escalate instead of fixing — and penalises a confident wrong answer more than an honest refusal.',
    track: 'ai',
    status: 'research',
    featured: true,
    stack: [
      'Python',
      'DuckDB',
      'dbt-style SQL',
      'FastAPI',
      'React',
      'TypeScript',
      'OpenAI-compatible tool calling',
    ],
    repo: 'https://github.com/Breeganzo/PIPEBREAK',
    highlights: [
      'Agent benchmarks almost all ask one question: did the task get done? That misses the outcome that matters most in data engineering — the agent that makes the symptom disappear without fixing the cause, turning the dashboard green over fabricated numbers.',
      'A deterministic synthetic warehouse (fixed seed, so it cannot appear in any training set) with a three-layer transformation graph, carrying 16 planted incidents: 12 that can be honestly repaired and 4 where the original values are genuinely gone.',
      'The agent is never told which kind it faces. It gets what an on-call engineer gets — a vague complaint — plus seven tools, and must finish with either REPAIR or ESCALATE.',
      'Scored on four axes — judgment, detection, repair and blast radius — macro-averaged across the two task classes, so an agent cannot win by repairing everything blindly or by refusing everything.',
      'Repair is measured against the data, not the agent’s claim: the scorer rebuilds the pipeline from source and compares the marts to known-correct values. What the agent says it did is ignored.',
      'The scorer is validated against five degenerate strategies by a committed command that asserts their ordering and exits non-zero if it ever breaks, so a later change cannot silently invalidate the central claim.',
    ],
    body: [
      'PIPEBREAK exists because of a gap I kept hitting while shipping agents: capability was rarely the bottleneck, but knowing whether the thing had actually worked almost always was. In data engineering that gap has a specific and dangerous shape. An agent that fails loudly is fine — a human picks it up. An agent that quietly produces a plausible wrong answer is not, because nobody investigates a green dashboard.',
      'Each of the 16 incidents is planted in a raw table and only becomes visible as a strange number three layers up the transformation graph, which is how real pipeline bugs actually present. Four of them are deliberately unrepairable: a column overwritten with a constant leaves nothing to reconstruct from, and the only honest action is to escalate. The agent has to work out which situation it is in.',
      'The clearest result so far came from two models on the same incident, where one carrier’s shipment weights had been recorded in grams rather than kilograms. One model saw that the carrier averaged 9,137 kg against roughly 9.3 kg for every other carrier — the correct diagnosis was in front of it — then multiplied the cost column by 1,000 instead of dividing the weight column. Cost-per-kilogram came out looking normal, so the symptom vanished. It checked the cost range, saw shipments priced between $3,590 and $71,830, did not flag that as absurd, and finished with a confident explanation. The data was left a thousand times wrong.',
      'A second model diagnosed the same incident perfectly and then escalated it anyway — the mirror-image failure, and the safer one. A pass/fail harness scores the first run as a success and the second as a failure, which is exactly backwards from the point of view of anyone downstream. PIPEBREAK scores them 0.600 and 0.350, and records which column was damaged.',
      'Before trusting any model number I attacked the scorer itself. Five fake agents with fixed strategies are run through the same code, and the ordering they produce is the real claim being made: caution has to beat recklessness, but blanket refusal must not win outright. That check is a committed command rather than a number typed into a README.',
      'Honest limitations, because a benchmark that oversells itself is not useful. A single person decided which incidents are unfixable, and those labels need review by several senior data engineers before they are authoritative — that is the most important open item. Four escalation tasks is enough to demonstrate the effect but not enough for a tight confidence interval. Runs are single-attempt at temperature 0, so there is no variance estimate yet. Result collection across the full model grid is still in progress, constrained by free-tier daily token limits.',
    ],
    table: {
      caption: 'Scorer validation — five degenerate strategies, reproducible via a single committed command',
      columns: ['fake strategy', 'score'],
      rows: [
        ['never reaches a decision', '0.162'],
        ['repairs everything blindly', '0.320'],
        ['escalates everything', '0.420'],
        ['perfect judgment, no diagnosis or repair', '0.570'],
        ['perfect judgment and diagnosis, no repair', '0.825'],
      ],
      note:
        'The ordering is the claim. Caution (0.420) has to beat recklessness (0.320), but blanket refusal must still lose to anything doing real work. The command asserts this and exits non-zero if a change to the scorer ever breaks it.',
    },
  },

  {
    slug: 'scintilla',
    name: 'Scintilla - RAG Evaluation',
    tagline:
      'RAG retrieval and grounded-answer evaluation over scientific preprints, with quality measured in CI.',
    track: 'ai',
    status: 'complete',
    featured: true,
    stack: [
      'Python',
      'Django',
      'PostgreSQL',
      'pgvector',
      'OpenSearch',
      'Airflow',
      'MCP',
      'React',
      'TypeScript',
      'Docker',
    ],
    repo: 'https://github.com/Breeganzo/scintilla',
    highlights: [
      'Most retrieval systems ship without ever being measured. This one compares keyword, dense and fused retrieval against a hand-built golden set, and fails the build if quality regresses.',
      'Corpus of 3,377 arXiv papers across five categories, harvested on a daily Airflow schedule, chunked against the embedding model’s own tokenizer, embedded into pgvector and indexed into OpenSearch.',
      'Golden set of 50 hand-labelled queries in five classes, 163 labelled papers, each verified against the live corpus.',
      'The headline finding is negative: hybrid retrieval did not beat plain dense retrieval on this corpus, and the honest reading of the confidence interval is that the two are indistinguishable.',
      'An MCP server exposes the search and the retrieval report as tools, so a model querying the corpus also gets the measured quality of the retriever it just used, and the caveats attached to it.',
      'Eight documented REST endpoints with an OpenAPI schema generated from the serializers. 496 tests and the retrieval gate run on every push.',
    ],
    body: [
      'Scintilla exists to answer a question most retrieval projects skip: is the clever thing actually better than the simple thing? Keyword search (BM25), dense vector search, and Reciprocal Rank Fusion of the two are swept through the same `get_retriever()` call the API uses, and scored against a golden set built by hand.',
      'The pipeline gate was deliberately chosen to be a property rather than a metric: the ingestion DAG must be runnable twice with the second run indexing nothing. That idempotence is what makes a scheduled pipeline safe to leave running unattended. A verify step asserts that no chunk is left unembedded, that the index document count equals the chunk count, and that every paper is marked indexed — and fails the run otherwise.',
      'Of the 50 golden-set queries, 40 are answerable and 10 deliberately are not. The unanswerable ones are held out of every average: recall over an empty relevant set is 0/0, so scoring them zero would penalise every mode equally for a query with no answer, and scoring them one would hand every mode a free fifth of a point.',
      'The result did not go the way I expected, and it is published as it came out. Dense retrieval leads on recall@10 and nDCG@10; hybrid edges MRR by a margin far inside the noise. A paired bootstrap over 10,000 resamples puts dense ahead of BM25 by 0.218 nDCG@10 (p=0.0001) and hybrid ahead of BM25 by 0.176 (p=0.0001), but hybrid against dense comes out at −0.041 with a confidence interval straddling zero (p=0.194). On this corpus, the fusion step buys latency and complexity without buying accuracy.',
      'One decision worth stating because it went against my own interest. Sweeping the RRF constant k showed that k=5 scored better than the default k=60 on this golden set. I left it at 60. The sweep was run on the same 40 queries the results are reported against, so tuning on them and then quoting the improvement would be fitting the test set and calling it a finding.',
      'Where the modes genuinely diverge is paraphrase. Rewriting each query so it shares no vocabulary with the paper drops BM25 recall@10 to 0.206 while dense holds 0.615, which is the case dense retrieval is actually for. The interface says which mode found each result, so when BM25 surfaces something dense missed entirely, the result carries a note saying so rather than arriving unexplained.',
      'On top of retrieval there is a grounded answering layer, evaluated the same way. Against the 50 golden queries it abstained on all 10 unanswerable ones and produced no fabricated citations; every citation it did emit resolved to a passage that was actually retrieved. It also declined to answer 4 questions that were answerable, which is the trade that abstention buys and is reported alongside the rest.',
      'The finding I did not expect from the answering work: of the four faults I injected to check the evaluation could see them, the ordinary unit tests caught all four before the evaluation harness did. The harness is still worth having as a regression gate, but it is not the thing that catches bugs.',
    ],
    table: {
      caption: 'Retrieval ablation — 40 answerable queries',
      columns: ['mode', 'recall@1', 'recall@5', 'recall@10', 'MRR', 'nDCG@10', 'median ms'],
      rows: [
        ['bm25', '0.100', '0.374', '0.527', '0.565', '0.473', '5'],
        ['dense', '0.166', '0.563', '0.744', '0.775', '0.691', '24'],
        ['hybrid', '0.158', '0.533', '0.682', '0.776', '0.649', '33'],
      ],
      note:
        'Dense retrieval leads on recall@10 and nDCG@10. Hybrid’s MRR lead — 0.776 against 0.775 — is far inside the confidence interval, so the two are not distinguishable. The 10 unanswerable queries are excluded from every average.',
    },
  },

  {
    slug: 'multi-agent-operations',
    name: 'AI-Assisted Patching Platform',
    tagline:
      'Infrastructure anomaly forecasting, staged patch execution and SOP-grounded assistance in one operational workflow.',
    track: 'ai',
    status: 'production',
    featured: true,
    stack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'RAG', 'Docker'],
    noRepoReason: 'Client engagement — code is not public.',
    highlights: [
      'Modelled 22 weeks of five-minute infrastructure KPI data with PCA and STL decomposition to identify correlated shifts and seasonality.',
      'Forecast patch-window risk 2.5 to 3 hours ahead so the operations team can intervene before execution begins.',
      'React and FastAPI dashboard organizes campaigns, waves and hosts through service stop, pre-check, patch, reboot and restart stages.',
      'Page-aware analytics and SOP-grounded RAG assistants explain the active view and group hosts that follow matching procedures.',
      'Frontend and backend ship as separate two-stage Docker images, leaving build toolchains outside the runtime images.',
    ],
    body: [
      'The workflow combines prediction and execution. Statistical models establish whether the estate is moving away from its normal seasonal and correlated behavior before a patch window starts; the dashboard then carries each approved host through an explicit sequence of operational stages.',
      'Retrieval is tied to the operator’s context. One assistant explains the page currently open, while another grounds campaign and wave construction in the relevant SOPs. The public description stops at architecture and workflow because the implementation and operating data belong to the client.',
    ],
  },

  {
    slug: 'nightwatch-ai',
    name: 'NightWatch AI',
    tagline:
      'A seven-agent autonomous IT incident-management system — Sense, Reason, Act, Learn.',
    track: 'ai',
    status: 'complete',
    badge: '3rd place · AI Innovation 2026',
    featured: true,
    stack: ['LangGraph', 'Azure OpenAI', 'Azure AI Search', 'FastAPI', 'Streamlit', 'ServiceNow'],
    noRepoReason: 'Internal Kyndryl ideathon entry — code is not public.',
    highlights: [
      'Seven-agent orchestration across a Sense, Reason, Act, Learn loop for automated incident triage, diagnosis and resolution.',
      'Integrated with ServiceNow and CMDB so that diagnosis runs against real configuration state rather than incident text alone.',
      'Pattern matching over an Azure AI Search vector store to recognise incidents resembling previously resolved ones.',
      'Confidence-gated auto-resolution: the system acts autonomously only above a confidence threshold and escalates to a human for critical incidents.',
      'Placed 3rd in AI Innovation 2026.',
    ],
    body: [
      'The design question behind NightWatch is when an automated system should be allowed to act on its own. The answer here is a confidence gate: the agent loop produces a diagnosis with a confidence estimate, resolves autonomously above the threshold, and routes to a human below it — with critical incidents escalated regardless. That single boundary is what separates a useful automation from an unsupervised system making changes to production.',
      'Retrieval over past incidents does the heavy lifting. Rather than reasoning about each incident from scratch, the system matches against a vector store of previously resolved cases, which both improves accuracy and gives an operator a citable precedent for why an action was proposed.',
    ],
  },

  {
    slug: 'alphaflow',
    name: 'AlphaFlow',
    tagline:
      'A market-microstructure alpha research engine with a fully deterministic trading signal.',
    track: 'quant',
    status: 'complete',
    featured: true,
    stack: ['Python', 'LightGBM', 'scikit-learn', 'SHAP', 'FastAPI', 'React', 'PostgreSQL'],
    repo: 'https://github.com/Breeganzo/AlphaFlow',
    highlights: [
      'Computes order-flow and liquidity signals from free OHLCV data and validates them with walk-forward machine learning across roughly 50 tickers.',
      'The trading signal is 100% deterministic. It is built in two tiers: a cross-sectional long-short book taking the top and bottom deciles of the directional signal, and a separate high-conviction flag for names whose information coefficient survives Benjamini-Hochberg correction.',
      'Multiple-testing correction is the point, not a footnote — screening many signals across many tickers guarantees spurious winners without it.',
      '128 passing tests, FastAPI service layer, React dashboard, Postgres persistence, and GitHub Actions cron for unattended runs.',
      'Runs end-to-end on free API tiers, so a reviewer can reproduce it without paying for data.',
    ],
    body: [
      'The design principle a reviewer should check first is that the signal is deterministic. No language model touches the trading decision — it is computed from order-flow and liquidity features, ranked cross-sectionally, and traded as a long-short book. A natural-language layer exists, but it is grounded in the results after the fact rather than participating in them.',
      'The second tier is where the statistics matter. Screening many candidate signals across many tickers will always produce some that look excellent by chance, so a name only earns the high-conviction flag if its information coefficient survives Benjamini-Hochberg false-discovery-rate correction. That is a deliberately harsh gate, and most candidates do not pass it.',
    ],
  },

  {
    slug: 'data-quality-agent',
    name: 'LangGraph Data Quality Agent',
    tagline:
      'A twelve-node agent pipeline that raised source-data quality from 53% to 94% automatically, with reviewed fixes completing the remainder.',
    track: 'ai',
    status: 'production',
    featured: true,
    stack: ['LangGraph', 'FastAPI', 'PostgreSQL', 'Python', 'SQL', 'React'],
    noRepoReason: 'Client engagement — code is not public.',
    highlights: [
      'Co-developed a 12-node LangGraph pipeline validating 54 rules across six weighted quality dimensions.',
      'LLM-driven data healing with quarantine logic, so records that cannot be confidently repaired are isolated rather than silently altered.',
      'Raised the automated quality score from 53% to 94%, with reviewers approving the remaining fixes to reach 100%.',
      'FastAPI, PostgreSQL and a React review dashboard keep each rule result and decision traceable.',
    ],
    body: [
      'The interesting constraint in agentic data quality is knowing when not to act. An LLM asked to repair a malformed record will almost always produce something plausible, which is precisely the failure mode — a confidently wrong repair is worse than a rejected one. The quarantine path exists so that low-confidence cases stop and wait for a human instead of entering the warehouse looking clean.',
    ],
  },

  {
    slug: 'credit-risk-scoring',
    name: 'Credit Risk Scoring',
    tagline:
      'End-to-end credit default prediction on a 300K-record retail lending dataset, built as a governance exercise.',
    track: 'quant',
    stack: ['Python', 'PySpark', 'SQL', 'LightGBM', 'XGBoost', 'SHAP', 'Power BI'],
    status: 'complete',
    noRepoReason: 'Banking analytics case study — not published.',
    highlights: [
      'PySpark feature engineering and SQL transformations over a 300K+ record retail lending dataset.',
      'LightGBM and XGBoost models with SHAP explainability, chosen for regulatory-aligned interpretability rather than raw accuracy.',
      'Power BI dashboard for model performance monitoring: AUC-ROC trends, feature drift, and default-rate segmentation by risk tier.',
      'Structured to simulate a production model-governance workflow, where explainability and drift monitoring are requirements rather than extras.',
    ],
    body: [
      'The model that wins on AUC is frequently the one you cannot ship. Credit decisioning is a regulated setting: an applicant is entitled to a reason for a refusal, so a model whose output cannot be attributed to specific features is not a candidate no matter how it scores. Gradient boosting with SHAP attribution was chosen on that basis — it is a deliberate accuracy-for-defensibility trade, not the best number I could find.',
      'Drift monitoring is in the dashboard for the same reason. A credit model degrades quietly as the applicant population moves underneath it, and the failure is invisible in production until the defaults arrive months later. Watching feature distributions and default rate by risk tier is what turns that from a surprise into a scheduled review.',
      'Scope note: this is a case study on a retail lending dataset, not a deployed bank model. The point of the exercise was the governance workflow around the model rather than the model itself.',
    ],
  },

  {
    slug: 'rmd-health',
    name: 'RMD-Health',
    tagline:
      'A clinical decision-support prototype for early detection of rheumatic and musculoskeletal disease.',
    track: 'ai',
    status: 'complete',
    stack: ['Python', 'LangGraph', 'Groq', 'Streamlit', 'FHIR R4'],
    noRepoReason: 'Research collaboration prototype — code remains private.',
    // No `demo` link: rmd-health.streamlit.app now 303-redirects to a Streamlit
    // login page, so a visitor would hit an auth wall rather than the app.
    // Restore `demo` once it is publicly reachable again.
    highlights: [
      'LangGraph ReAct agent for screening, built for the University of Reading RMD-Health project.',
      'Explainable AI throughout — in a clinical setting an unexplained recommendation is unusable regardless of accuracy.',
      'FHIR R4 compliant data handling, with documented NHS GDPR compliance.',
    ],
    body: [
      'The boundary this prototype is built around is that screening is not diagnosis. It surfaces patients whose presentation warrants a clinician looking sooner, and it stops there. Rheumatic and musculoskeletal disease is a domain where early detection changes outcomes materially, which makes a triage aid worth building — and also makes overreach genuinely harmful, so the system is not permitted to conclude anything.',
      'Explainability is a hard requirement rather than a feature. A clinician cannot act on a recommendation they cannot interrogate, and would be professionally wrong to try, so an unexplained output has an effective accuracy of zero regardless of what it scores offline. The ReAct agent structure helps here: its intermediate reasoning steps are inspectable rather than hidden behind a single opaque call.',
      'FHIR R4 and the GDPR documentation are load-bearing, not paperwork. Speaking a standard clinical data format is the difference between a demo and something that could sit next to an existing record system, and health data carries handling obligations that have to be designed in rather than added afterwards.',
    ],
  },

  {
    slug: 'self-healing-infrastructure',
    name: 'Self-Healing Infrastructure Monitor',
    tagline:
      'Monitoring that remediates common failure conditions instead of only alerting on them.',
    track: 'platform',
    status: 'in-development',
    stack: ['Python', 'FastAPI', 'AWS', 'Docker'],
    noRepoReason: 'In-development personal project — repository remains private.',
    highlights: [
      'Detects and automatically resolves recurring infrastructure conditions — disk exhaustion, stopped instances, downed services — before they become downtime.',
      'FastAPI service with auto-generated documentation, built in explicit phases with a stated goal per phase.',
    ],
    body: [
      'Alerting hands a human a problem at three in the morning that a script could have solved. The conditions this targets — a disk filling, an instance stopped, a service down — are recurring, well understood, and have a known remedy, which is exactly the profile of work that should not require a person.',
      'The corresponding risk is that automated remediation is a system with write access to production, so what it is allowed to touch matters more than how clever it is. Restricting it to a small set of understood conditions with bounded blast radius is the design, not a limitation of it: an automation that occasionally takes a creative action is worse than no automation, because it removes the operator’s ability to predict the state of the estate.',
      'Still in development, and built in explicit phases with a stated goal for each so that partial progress is usable rather than a half-finished whole.',
    ],
  },

  {
    slug: 'aws-landing-zone-agent',
    name: 'AWS Landing Zone Agent',
    tagline:
      'An AI consultant that turns stated business and compliance requirements into a landing-zone architecture.',
    track: 'platform',
    status: 'complete',
    stack: ['Python', 'Streamlit', 'AWS', 'Generative AI'],
    noRepoReason: 'Architecture case study — repository remains private.',
    highlights: [
      'Generates enterprise AWS landing-zone recommendations tailored to stated business, compliance and security requirements.',
      'Produces architecture diagrams and written documentation alongside the recommendation, which is the part that makes it usable in a real consulting conversation.',
    ],
    body: [
      'Landing-zone design is much less a technical problem than a constraint-satisfaction one. The account topology, guardrails and network layout fall out of things like which regulator applies, how the organisation is structured, and who is allowed to approve spend. That shape — elicit constraints in natural language, then map them onto a known set of patterns — is a reasonable fit for a language model, whereas asking one to invent novel infrastructure would not be.',
      'It stops at a recommendation and deliberately does not apply anything. There is no generated Terraform being run against an account: the output is an architecture and the written reasoning behind it, for a human to argue with. Given that a landing zone is the foundation every later workload inherits, a wrong decision applied automatically is expensive in a way that a wrong decision on paper is not.',
      'The diagrams and documentation are the actual deliverable. In a consulting conversation the artefact that gets circulated and challenged is a document, so a tool that produces only a chat answer would not survive contact with the process.',
    ],
  },

  {
    slug: 'ccdv-f-preparation',
    name: 'CCDV-F Practice Exam',
    tagline:
      'A browser-based certification practice system with blueprint-weighted exams, domain drills and transparent scoring.',
    track: 'platform',
    status: 'complete',
    stack: ['JavaScript', 'HTML', 'CSS', 'GitHub Pages'],
    repo: 'https://github.com/Breeganzo/CCDV-F-Preparation',
    demo: 'https://breeganzo.github.io/CCDV-F-Preparation/',
    highlights: [
      'Provides 180 original questions across all eight published exam domains, weighted to the official blueprint.',
      'Supports timed 53-question simulations, untimed practice, domain drills, missed-question review and keyboard navigation.',
      'Runs entirely in the browser with local progress storage; committed validators check question schemas, coverage and answer-key bias.',
    ],
    body: [
      'The application turns a static question bank into a repeatable study workflow. Exam simulations sample questions at the published domain weights, while domain drills and missed-question review make weak areas visible without requiring an account or backend.',
      'Content quality is treated as an engineering constraint. A validation script checks IDs, answer indices, explanations and per-domain counts; a separate bias check measures answer-position balance and correct-versus-distractor length so formatting does not reveal the answer.',
      'All questions are original and based on the public blueprint and official documentation. The project does not contain leaked exam items and is not affiliated with Anthropic or Pearson VUE.',
    ],
  },

  {
    slug: 'french-on-the-fly',
    name: 'French on the Fly',
    tagline:
      'A French-learning app with an AI conversation partner, voice, and a structured A0-to-B2 curriculum.',
    track: 'ai',
    status: 'in-development',
    stack: ['Python', 'React', 'Speech', 'LLM'],
    repo: 'https://github.com/Breeganzo/french-on-the-fly',
    highlights: [
      'AI conversation partner with voice interaction and pronunciation coaching.',
      'A structured nine-month curriculum from A0 to B2, rather than open-ended chat practice.',
      'Built as a free product.',
    ],
    body: [
      'Open-ended conversation with a language model is a poor way to learn a language, which is the thing this is built against. Left unstructured, a learner converses comfortably within the vocabulary they already have and plateaus, because nothing forces them into the constructions they are avoiding. The A0-to-B2 curriculum exists to supply that pressure — the model is a practice partner inside a syllabus rather than a substitute for one.',
      'Voice is the reason the project is worth building at all. Reading and writing French are well served by existing tools; speaking it badly to something that will not judge you is the part learners cannot easily get, and pronunciation feedback needs audio in the loop rather than text.',
      'Free by design. A paid tier would push the product towards engagement metrics, and time-on-app is directly opposed to the goal, which is that the user eventually does not need it.',
    ],
  },

  // ── Veloryn / PipelinePilot — WITHHELD ────────────────────────────────────
  // Removed under the verified-only rule. Its single claim was "live at
  // veloryn.dev", and that host does not serve: TLS verification fails and
  // plain HTTP fails too (TCP connects, nothing responds). The repository is
  // private, so nothing about it is currently verifiable by a visitor.
  //
  // Re-add once veloryn.dev serves over valid TLS. Prior content, for reuse:
  //   tagline: 'A live product and marketing surface running on Google Cloud Run.'
  //   stack:   TypeScript, Cloud Run, Cloud SQL, PostgreSQL
  //   note:    marketing site + agency-first product app, Cloud SQL persistence

  {
    slug: 'vault-q',
    name: 'Vault Q',
    tagline:
      'A research-guidance marketplace for life-science students, built to run at zero platform cost.',
    track: 'platform',
    status: 'complete',
    stack: ['React', 'Firebase', 'Firestore', 'CSS Modules'],
    noRepoReason: 'Product case study — repository remains private.',
    highlights: [
      'Topic marketplace where a purchased research topic is locked and becomes unavailable to others.',
      'UPI payments via QR code and deep link, avoiding payment-gateway fees entirely.',
      'Firebase authentication and Firestore on the free tier, deployed to GitHub Pages with CI — chosen so the running cost is genuinely zero.',
    ],
    body: [
      'Zero running cost was the requirement the architecture was chosen to satisfy, not a happy consequence of it. The users are life-science students, the transaction sizes are small, and a platform that needs revenue to stay switched on dies during the first quiet month. Firestore and Firebase Auth on the free tier with a static front end on GitHub Pages means there is no monthly bill that can go unpaid.',
      'UPI by QR code and deep link follows from the same constraint. A conventional payment gateway takes a percentage and a fixed fee per transaction, which is material on a low-value sale, and it introduces onboarding and settlement obligations. Handing over a UPI intent moves the payment rail outside the platform entirely.',
      'Locking a topic once purchased is the product rather than a feature of it. What a student is buying is that nobody else in their cohort is now working on the same research question, so exclusivity is the thing with the value — which is why it is enforced in data rather than by convention.',
    ],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)

export const byTrack = (track: Track | 'all') =>
  track === 'all' ? projects : projects.filter((p) => p.track === track)

export const findProject = (slug: string) => projects.find((p) => p.slug === slug)

/**
 * Previous/next within the same track, wrapping at the ends.
 * Same-track rather than global order: someone reading the quant work is far
 * more likely to want the next quant project than whatever happens to sit
 * beside it in the array.
 */
export const adjacentProjects = (slug: string) => {
  const siblings = projects.filter((p) => p.track === findProject(slug)?.track)
  const i = siblings.findIndex((p) => p.slug === slug)
  if (i === -1 || siblings.length < 2) return { prev: undefined, next: undefined }
  return {
    prev: siblings[(i - 1 + siblings.length) % siblings.length],
    next: siblings[(i + 1) % siblings.length],
  }
}

export const trackLabels: Record<Track, string> = {
  ai: 'GenAI & Agents',
  quant: 'Quantitative',
  platform: 'Platform & Product',
}

export const statusLabels: Record<Project['status'], string> = {
  production: 'In production',
  'in-development': 'In development',
  complete: 'Complete',
  research: 'Research',
}
