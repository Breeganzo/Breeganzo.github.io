import type { SkillGroup } from './types'

// No proficiency ratings, levels or bars. Self-assessment adds nothing a
// reviewer will trust, and a "beginner" label only ever subtracts.

export const skillGroups: SkillGroup[] = [
  {
    name: 'GenAI & Agents',
    items: [
      'RAG pipeline design',
      'Multi-agent orchestration',
      'LangChain',
      'LangGraph',
      'AWS Bedrock',
      'Azure AI Foundry',
      'Azure OpenAI',
      'FAISS',
      'pgvector',
      'Azure AI Search',
      'Evaluation and monitoring',
    ],
  },
  {
    name: 'Quantitative & Statistical Methods',
    quant: true,
    items: [
      'Time-series modelling and forecasting',
      'Walk-forward cross-validation',
      'ARIMA / VAR (statsmodels)',
      'Stationarity handling',
      'Multiple-testing correction',
      'Hypothesis testing',
      'STL decomposition',
      'EWMA',
      'PCA',
      'SHAP attribution',
      'Prediction intervals',
    ],
  },
  {
    name: 'Machine Learning',
    quant: true,
    items: [
      'scikit-learn',
      'LightGBM',
      'XGBoost',
      'Logistic regression',
      'Feature engineering',
      'Explainability',
      'Model evaluation and drift monitoring',
    ],
  },
  {
    name: 'Programming & Data',
    items: [
      'Python',
      'SQL',
      'pandas',
      'NumPy',
      'FastAPI',
      'REST APIs',
      'PostgreSQL',
      'MongoDB',
      'React',
      'TypeScript',
    ],
  },
  {
    name: 'Cloud & Platform',
    items: [
      'AWS (Bedrock, EC2, S3, VPC, RDS, DynamoDB, IAM, CloudWatch)',
      'Azure (AI Foundry, OpenAI, AI Search)',
      'Cloudera',
      'Docker',
      'Multi-stage image builds',
    ],
  },
  {
    name: 'Engineering Practices',
    items: [
      'Git and GitHub, main/develop branching',
      'Pull-request review',
      'Unit and integration testing',
      'CI/CD (GitHub Actions)',
      'Reproducible pipelines',
    ],
  },
  {
    name: 'BI & Visualisation',
    items: ['Power BI', 'Matplotlib', 'Seaborn'],
  },
]
