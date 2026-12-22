import { Experience } from '../models/experience.models';

export const experiences: readonly Experience[] = [
  {
    id: 'shellsquare-halliburton',
    company: 'Shellsquare Technologies',
    role: 'Senior Software Engineer',
    period: 'August 2026 – Present',
    client: 'Halliburton',
    domain: 'Oil & Gas',
    project: 'DWP (Drilling Web Application)',
    responsibilities: [
      'Developed enterprise Angular features.',
      'Integrated REST APIs and OData services.',
      'Worked with microservices architecture.',
      'Contributed to event-driven integrations involving Apache Kafka and PostgreSQL.',
      'Supported application integration, debugging, and deployment activities.',
    ],
    technologies: ['Angular', 'TypeScript', 'Node.js', 'OData', 'PostgreSQL', 'Kafka', 'GitLab CI/CD'],
  },
  {
    id: 'zero-north',
    company: 'Zero North',
    role: 'Software Engineer',
    period: '2023 – July 2026',
    domain: 'Maritime Technology',
    project: 'SMARTShip',
    responsibilities: [
      'Developed full-stack features for a real-time vessel monitoring platform.',
      'Worked with Angular, Node.js, and NestJS.',
      'Implemented MQTT and EMQX communication.',
      'Integrated Kafka-based messaging.',
      'Worked with BullMQ and AWS SQS for asynchronous processing.',
      'Contributed to debugging and performance improvements.',
    ],
    technologies: ['Angular', 'TypeScript', 'Node.js', 'NestJS', 'Kafka', 'MQTT', 'EMQX', 'BullMQ', 'AWS SQS'],
  },
  {
    id: 'alpha-ori',
    company: 'Alpha Ori Technologies',
    role: 'Project Engineer',
    period: '2020 – 2023',
    domain: 'Marine IoT & Industrial Technology',
    responsibilities: [
      'Worked with real-time vessel sensor data.',
      'Supported cloud-based monitoring systems.',
      'Integrated ship system data.',
      'Developed Power BI dashboards and reports.',
      'Worked with industrial automation concepts including PLC, SCADA, and HMI.',
    ],
    technologies: ['Power BI', 'Industrial IoT', 'PLC', 'SCADA', 'HMI', 'Cloud-Based Monitoring'],
  },
];
