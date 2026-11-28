export const profile = {
  name: 'Anthony Breeganzo Thomas',
  title: 'AI Engineer',
  company: 'Kyndryl',
  location: 'Bangalore, India',
  email: 'anthonybreeganzo02@gmail.com',
  links: {
    github: 'https://github.com/Breeganzo',
    linkedin: 'https://www.linkedin.com/in/breeganzo/',
  },
  /** Hero portrait. Both formats live in public/; the webp is preferred. */
  photo: { webp: '/profile.webp', jpg: '/profile.jpg', alt: 'Anthony Breeganzo Thomas' },
  /** Shown as a pill on the portrait. Set to null to hide it. */
  availability: 'Open to opportunities',
  /** Resume files are scanned by `npm run audit:content` before deployment. */
  resumes: [
    { label: 'AI Engineer Resume', file: '/Anthony_Breeganzo_Thomas_Resume.pdf' },
  ] as { label: string; file: string }[],
  /** Hero. Kept short — the projects carry the argument. */
  headline: 'I build production generative-AI systems, and I measure whether they work.',
  summary: [
    'AI Engineer at Kyndryl, building production retrieval-augmented generation, multi-agent and machine-learning systems on AWS and Azure. I work across retrieval and agent design, Python services, PostgreSQL, containerized delivery and React interfaces.',
    'Evaluation and monitoring are part of the build, not a final check. I hold an MSc Artificial Intelligence with Distinction from Queen Mary University of London and was a fully funded Commonwealth Scholar.',
  ],
  /** Independent projects and research outside client work. */
  personalWorkIntro: [
    'Independent projects are where I test ideas beyond client delivery: quantitative research, retrieval evaluation and product experiments built to be inspected and re-run.',
    'Results are reported as they occur, including null findings. This work is personal research, not investment advice, client work or a claim of deployed trading performance.',
  ],
} as const
