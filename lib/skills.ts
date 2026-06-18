export interface Skill {
  name: string;
  level?: number;
  projectIds: string[]; // Projects where this skill was utilized
}

export interface SkillGroup {
  category: string;
  skills: Skill[];
}

export const skillsData: SkillGroup[] = [
  {
    category: 'AI / ML',
    skills: [
      { name: 'Machine Learning', projectIds: ['kolam-recreation', 'healthbridge-ai'] },
      { name: 'NLP', projectIds: ['inferen-geo', 'healthbridge-ai'] },
      { name: 'Computer Vision', projectIds: ['kolam-recreation'] },
      { name: 'RAG', projectIds: ['healthbridge-ai'] },
      { name: 'Embeddings', projectIds: ['healthbridge-ai'] },
      { name: 'Generative AI', projectIds: ['kolam-recreation', 'agentic-loan-system'] },
      { name: 'AI Agents', projectIds: ['agentic-loan-system'] },
      { name: 'PyTorch', projectIds: ['kolam-recreation'] }
    ]
  },
  {
    category: 'Systems / Core CS',
    skills: [
      { name: 'C', projectIds: ['pylite-compiler'] },
      { name: 'Compiler Design', projectIds: ['pylite-compiler'] },
      { name: 'Lexical Analysis', projectIds: ['pylite-compiler'] },
      { name: 'Parsing', projectIds: ['pylite-compiler'] },
      { name: 'Data Structures', projectIds: ['pylite-compiler', 'dots-boxes'] },
      { name: 'Algorithms', projectIds: ['pylite-compiler', 'picman-arcade', 'dots-boxes'] },
      { name: 'Operating Systems', projectIds: ['pylite-compiler'] }
    ]
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Python', projectIds: ['inferen-geo', 'kolam-recreation', 'healthbridge-ai', 'agentic-loan-system'] },
      { name: 'FastAPI', projectIds: ['inferen-geo'] },
      { name: 'Flask', projectIds: ['healthbridge-ai'] },
      { name: 'SQLite', projectIds: ['healthbridge-ai'] },
      { name: 'SQLAlchemy', projectIds: ['healthbridge-ai'] },
      { name: 'API Design', projectIds: ['inferen-geo', 'agentic-loan-system'] },
      { name: 'Crawlers', projectIds: ['inferen-geo'] },
      { name: 'Report Generation', projectIds: ['inferen-geo'] }
    ]
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'React', projectIds: ['pylite-compiler', 'inferen-geo'] }, // Visualizers
      { name: 'Next.js', projectIds: ['pylite-compiler', 'inferen-geo'] },
      { name: 'JavaScript', projectIds: ['picman-arcade', 'dots-boxes'] },
      { name: 'Tailwind CSS', projectIds: ['pylite-compiler', 'inferen-geo'] },
      { name: 'shadcn/ui', projectIds: ['pylite-compiler', 'inferen-geo'] },
      { name: 'HTML Canvas', projectIds: ['picman-arcade', 'dots-boxes'] },
      { name: 'Responsive UI', projectIds: ['picman-arcade', 'dots-boxes'] }
    ]
  },
  {
    category: 'Research',
    skills: [
      { name: 'Computational Reasoning', projectIds: ['kolam-recreation'] },
      { name: 'Ethical AI Frameworks', projectIds: [] },
      { name: 'Cognitive Modelling', projectIds: [] },
      { name: 'Human-Machine Cognition', projectIds: [] },
      { name: 'Traditional Art Digitization', projectIds: ['kolam-recreation'] }
    ]
  }
];
