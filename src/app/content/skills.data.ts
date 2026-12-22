import { SkillGroup } from '../models/skill.models';

export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Frontend Development',
    skills: ['Angular', 'React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend Development',
    skills: ['Node.js', 'NestJS', 'REST APIs', 'OData', 'Microservices'],
  },
  {
    title: 'Messaging & Distributed Systems',
    skills: ['Apache Kafka', 'MQTT', 'EMQX', 'Redis', 'BullMQ', 'AWS SQS', 'Event-Driven Architecture'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'Cassandra', 'pgvector'],
  },
  {
    title: 'Generative AI & RAG',
    skills: ['Retrieval-Augmented Generation (RAG)', 'LLM Integration', 'Vector Embeddings', 'Semantic Search', 'Groq API', 'AI-Powered Applications'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['Docker', 'Git', 'GitLab CI/CD', 'AWS', 'Firebase'],
  },
  {
    title: 'Additional Technologies',
    skills: ['Power BI', 'PLC', 'SCADA', 'HMI', 'Industrial IoT'],
  },
];
