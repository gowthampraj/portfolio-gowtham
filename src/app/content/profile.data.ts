export interface NavigationItem {
  label: string;
  href?: string;
}

export interface GenerativeAiProfile {
  positioning: string;
  about: string;
}

export interface AboutProfile {
  label: string;
  heading: string;
  paragraphs: readonly string[];
  highlights: readonly string[];
}

export interface PlannedProject {
  name: string;
  category: string;
  summary: string;
  technologies: readonly string[];
  details: readonly string[];
}

export const navigationItems: readonly NavigationItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const aboutProfile: AboutProfile = {
  label: 'About',
  heading: 'Engineering experience with a growing AI perspective.',
  paragraphs: [
    "I'm a Senior Software Engineer with 6+ years of experience building full-stack applications, distributed systems, and real-time IoT platforms.",
    'My expertise includes Angular, TypeScript, Node.js, NestJS, microservices, and event-driven architecture, with professional experience across maritime technology and oil & gas.',
    "I'm also expanding my expertise in Generative AI through hands-on development of RAG applications, semantic search, vector databases, and LLM integration.",
  ],
  highlights: [
    'Enterprise application development',
    'Full-stack engineering',
    'Event-driven and distributed systems',
    'Maritime IoT and industrial technology',
    'Exploring Generative AI and RAG',
  ],
};

export const generativeAiProfile: GenerativeAiProfile = {
  positioning: 'Exploring Generative AI & RAG Applications',
  about:
    "I'm a Senior Software Engineer with 6+ years of experience building full-stack applications, distributed systems, and real-time IoT platforms. My expertise includes Angular, Node.js, NestJS, microservices, and event-driven architecture. I'm also expanding my expertise in Generative AI, exploring retrieval-augmented generation (RAG), semantic search, vector databases, and LLM integration through hands-on projects like Askpaper.",
};

export const plannedProjects: readonly PlannedProject[] = [
  {
    name: 'Askpaper',
    category: 'Generative AI / Full-Stack Application',
    summary:
      'A full-stack PDF question-answering application that extracts PDF content, generates embeddings, retrieves relevant passages, and produces grounded AI responses with source citations.',
    technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'Groq', 'RAG', 'Vector Embeddings'],
    details: [
      'Next.js 16 and React 19 TypeScript full-stack application',
      'Local semantic embeddings with PostgreSQL and pgvector retrieval',
      'Groq LLM integration with streaming responses and source citations',
    ],
  },
];

export const profile = {
  name: 'Gowtham P Raj',
  role: 'Senior Software Engineer',
  headline: 'Building Scalable Applications, Distributed Systems & AI-Powered Solutions',
  description:
    'Senior Software Engineer with 6+ years of experience in full-stack development, enterprise applications, and event-driven systems. Currently exploring Generative AI, RAG, and LLM integration through hands-on projects.',
  technologies: ['Angular', 'TypeScript', 'Node.js', 'NestJS', 'Kafka', 'Microservices'],
  portrait: {
    src: 'images/gowtham-portrait.webp',
    alt: 'Portrait of Gowtham P Raj',
    width: 900,
    height: 1093,
  },
} as const;