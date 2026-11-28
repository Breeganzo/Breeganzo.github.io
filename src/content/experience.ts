import type { Role } from './types'

// Public bullets match the verified two-page resume and use no client names.

export const roles: Role[] = [
  {
    company: 'Kyndryl',
    title: 'AI Engineer / Data Scientist',
    location: 'Bangalore, India',
    start: 'Jan 2025',
    end: 'Present',
    bullets: [
      'Developed anomaly-detection models over 22 weeks of five-minute infrastructure KPI data, using PCA and STL decomposition to identify correlated shifts and seasonality, then forecast risk 2.5 to 3 hours before patch windows.',
      'Built a React and FastAPI patching dashboard for campaigns, waves and hosts, packaging the frontend and backend as separate two-stage Docker images.',
      'Created page-aware analytics and SOP-grounded RAG assistants that explain the active patching view and group hosts with matching procedures into consistent campaign waves.',
      'Built a sequential multi-party NDA drafting and redlining workflow on AWS Bedrock, using guardrails and PII controls before drafts move to the next signer; deployed on EC2 with source documents in S3.',
      'Built the rule engine and React review dashboard for a 12-node LangGraph and LLM-agent data-quality pipeline, using FastAPI and PostgreSQL as one of four core contributors.',
      'Raised source-data quality from 53% to 94% automatically across 54 SQL tests and six weighted dimensions, with reviewers approving the remaining fixes to reach 100%.',
      'Presented the data-quality solution and architecture to technical and non-technical stakeholders at two European organizations, translating evaluation results into implementation decisions.',
    ],
  },
  {
    company: 'Zero2AI',
    title: 'AI Engineer Intern',
    location: 'London, United Kingdom',
    start: 'Jan 2024',
    end: 'Mar 2024',
    bullets: [
      'Designed a RAG-based knowledge retrieval system using LangChain and FAISS, enabling natural-language querying of course content for an AI education platform.',
      'Built prototypes for automated content generation and evaluated their outputs with the product team.',
    ],
  },
  {
    company: 'Evertz',
    title: 'Software Engineer Intern',
    location: 'Bangalore, India',
    start: 'Oct 2022',
    end: 'Jul 2023',
    bullets: [
      'Built Python backend services for automated monitoring of OTT streaming platforms (NHL, NBA, MLB), processing real-time broadcast data and reducing manual error-detection effort by 20% across 10,000+ media assets.',
      'Developed REST APIs and data pipelines for media asset management, enabling automated content cataloguing and metadata extraction.',
    ],
  },
]
