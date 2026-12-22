import { Project } from '../models/project.models';

export const projects: readonly Project[] = [
  {
    id: 'smartship',
    name: 'SMARTShip',
    category: 'Enterprise IoT / Distributed Systems',
    description:
      'A real-time maritime IoT platform supporting vessel monitoring, remote diagnostics, and ship-to-shore communication.',
    contribution:
      'Developed full-stack features using Angular, Node.js, and NestJS. Worked on MQTT/EMQX communication, Kafka messaging, asynchronous processing, and system integrations.',
    technologies: ['Angular', 'TypeScript', 'Node.js', 'NestJS', 'Kafka', 'MQTT', 'EMQX', 'BullMQ', 'AWS SQS'],
    featured: true,
  },
  {
    id: 'dwp',
    name: 'DWP',
    category: 'Enterprise Software / Microservices',
    description:
      'An enterprise drilling application supporting well planning and drilling execution workflows.',
    contribution:
      'Developed Angular features, integrated APIs and OData services, and contributed to microservices and event-driven integrations.',
    technologies: ['Angular', 'TypeScript', 'Node.js', 'OData', 'PostgreSQL', 'Kafka', 'GitLab CI/CD'],
    featured: true,
  },
  {
    id: 'csi-administration',
    name: 'CSI Administration Platform',
    category: 'Full-Stack Development / Architecture',
    description:
      'An administration platform for managing churches, institutions, personnel, committees, and organizational records.',
    contribution:
      'Participated in initial architecture design and developed Angular frontend and NestJS backend functionality for the platform.',
    technologies: ['Angular', 'TypeScript', 'NestJS', 'MongoDB', 'Angular Material', 'JWT'],
    period: 'Approximately 2022',
    featured: true,
    links: [{ label: 'View CSI Administration Platform repository', url: 'https://github.com/anandhuvijayank/client' }],
  },
  {
    id: 'askpaper',
    name: 'Askpaper',
    category: 'Generative AI / RAG',
    description:
      'A full-stack PDF question-answering application using retrieval-augmented generation to provide grounded responses from uploaded documents.',
    contribution:
      'Developed PDF ingestion, text chunking, semantic embeddings, pgvector similarity search, Groq LLM integration, streaming responses, and source citations.',
    technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'Groq', 'RAG'],
    featured: true,
  },
  {
    id: 'legasea-maritime',
    name: 'LegaSea Maritime',
    category: 'Independent Website Development',
    description:
      'A production website developed for a maritime consultancy company.',
    contribution:
      'Independently designed, developed, and deployed the complete website.',
    technologies: ['Web Development'],
    featured: false,
    links: [{ label: 'Visit LegaSea Maritime website', url: 'https://legaseamaritime.com/' }],
  },
  {
    id: 'delta-lights',
    name: 'Delta Lights',
    category: 'Early-Career Web Development',
    description:
      'A business website showcasing event lighting, audio systems, equipment rentals, and services.',
    contribution:
      'Developed the website as part of early-career web development work.',
    technologies: ['Web Development'],
    featured: false,
    links: [{ label: 'Visit Delta Lights website', url: 'https://www.deltalightskollam.com/' }],
  },
];
