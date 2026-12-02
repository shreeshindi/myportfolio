// data/profile.ts
// Single source of truth for the Neon Terminal portfolio.

export const profile = {
  name: 'Shreenidhi',
  fullName: 'Shreenidhi MC',
  title: 'Senior Software Engineer - Backend',
  availability: 'Bengaluru · Open to relocate',
  focus: 'Backend development & system architecture',
  years: '6.5+',
  website: 'https://mc-shreenidhi.in',
  websiteLabel: 'mc-shreenidhi.in',
  summary:
    'Senior backend engineer with about 6.5 years in Java and Spring Boot across aviation operations, hospitality, farm IoT, and bulk payments. I design service boundaries, shared identity, and the APIs those products run on.',
  description:
    'Senior Software Engineer (Backend) in Bengaluru, open to relocate. Java and Spring Boot. I design service boundaries, shared identity, and the APIs those products run on.',
  resumePath: '/image/shreenidhi.pdf',
  heroImage: '/image/Capture1.png',
  logo: '/image/12.png',
  contact: {
    email: 'shreenidhi.mc.vernekar@gmail.com',
    phone: '7760428021',
    phoneHref: 'tel:+917760428021',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/shreenidhi-mc-vernekar-29a050259/',
    github: 'https://github.com/shreeshindi',
  },
  highlights: [
    {
      title: 'Shared identity',
      desc: 'Built AuthCore so AlphaStar’s 15 to 20 microservices share one OAuth2, JWT, 2FA, refresh-token cookie, and session flow. Invoicing, Medivac, Medgate, and the rest each got their own use case. About 1,000 users on each service.',
    },
    {
      title: 'Faster under load',
      desc: 'Farm and sensor calls on SmartFarm and SmartRoot had slowed under load. Query tuning, indexes, and caching cut API time by about 20%. Tuned SQL and caching on MFS bulk payments the same way.',
    },
    {
      title: 'Less manual work',
      desc: 'Built Jukebox, Activity Scheduler, and Toristry booking so staff at 50 to 300 properties could stop running activity, restaurant, and order work by hand.',
    },
  ],
  skillGroups: [
    {
      label: 'Languages',
      items: ['Java', 'Python'],
    },
    {
      label: 'Backend',
      items: [
        'Spring Boot',
        'Spring MVC',
        'Spring Security',
        'FastAPI',
        'Flask',
        'Django',
        'REST APIs',
        'Microservices',
        'Event-driven systems',
      ],
    },
    {
      label: 'Data',
      items: ['MySQL', 'PostgreSQL', 'Redis', 'MongoDB (basic)'],
    },
    {
      label: 'Infra & Auth',
      items: [
        'Docker',
        'CI/CD',
        'Nginx',
        'RabbitMQ',
        'Kafka (working knowledge)',
        'OAuth2',
        'JWT',
        'SSO',
        'RBAC',
      ],
    },
    {
      label: 'Frontend & AI',
      items: ['React.js', 'Next.js', 'Cursor', 'Claude', 'Antigravity'],
    },
  ],
  certifications: [
    {
      name: 'Generative AI with Large Language Models (DeepLearning.AI, Coursera)',
      url: 'https://www.coursera.org/account/accomplishments/verify/N1VO5U4TDYGD',
    },
  ],
  experience: [
    {
      role: 'Senior Software Engineer',
      company: 'Flycatch Tech',
      period: 'Aug 2024 – Present',
      stack: ['Java', 'Spring Boot', 'Redis', 'RabbitMQ'],
      bullets: [
        'Lead backend for AlphaStar and AwayTogether. AlphaStar is aviation operations software with 15 to 20 microservices and about 1,000 users on each. AwayTogether is a hotel and guest platform. Both use one shared PDF template service.',
        'Led an AlphaStar team of about 4 across front end and back end, and an AwayTogether team of 5 to 6 (1 QA, 2 front end, 2 back end).',
        'Cover operations with the DevOps team for the client environment and for Flycatch’s own.',
        'Built Jukebox, Activity Scheduler, Toristry booking, and the AwayTogether APIs on Redis and RabbitMQ, with other activity-booking partners and Strapi. That cut manual activity, restaurant, and order work for 50 to 300 properties.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Hanriver',
      period: 'May 2023 – Jul 2024',
      stack: ['Java', 'Spring Boot', 'Spring Security'],
      bullets: [
        'Built SmartFarm, a custom farm ERP for Android phones and smartwatches, and SmartRoot, which monitors crops from IoT sensors.',
        'Built the custom IoT ERP from vague requirements so the phone and watch apps matched the client’s own calculations.',
        'Added SSO with Spring Security so several apps share one login.',
        'Fixed sensor ingestion and validation so temperature, humidity, water, and crop-health alerts stay trustworthy.',
        'Cut API response time by about 20% by tuning queries, adding indexes, and caching once farm and sensor calls slowed under load.',
      ],
    },
    {
      role: 'Backend Developer',
      company: 'Kingston Info Solution Services',
      period: 'Apr 2020 – Apr 2023',
      stack: ['Java', 'Spring Boot', 'MySQL', 'Log4J'],
      bullets: [
        'Built MFS Bulk Payment in Java, Spring Boot, and MySQL for high-volume financial transfers, and carried it through release and QA.',
        'Added Log4J and Spring AOP so support can trace payment failures faster.',
        'Built validated REST APIs with clear errors for those bulk transfers.',
        'Tuned SQL and caching so payment runs finish sooner under load.',
      ],
    },
  ],
  projects: [
    {
      name: 'AlphaStar',
      context: 'Flycatch Tech',
      desc: 'Aviation operations software with 15 to 20 microservices and about 1,000 users on each, including invoicing, Medivac, and Medgate. AuthCore puts them on one OAuth2, JWT, 2FA, refresh-token cookie, and session flow. Shares a PDF template service with AwayTogether.',
      stack: ['Java', 'Spring Boot', 'OAuth2', 'JWT'],
    },
    {
      name: 'AwayTogether',
      context: 'Flycatch Tech',
      desc: 'Hotel and guest platform. Jukebox, Activity Scheduler, and Toristry booking, plus APIs on Redis and RabbitMQ, run alongside other activity-booking partners and Strapi. That replaced manual activity, restaurant, and order work for 50 to 300 properties.',
      stack: ['Spring Boot', 'Redis', 'RabbitMQ'],
    },
    {
      name: 'SmartFarm + SmartRoot',
      context: 'Hanriver',
      desc: 'Custom farm ERP on Android phones and smartwatches, plus IoT crop monitoring. Query tuning cut API time by about 20%. One SSO login, and alerts for temperature, humidity, water, and crop health.',
      stack: ['Java', 'Spring Boot', 'Spring Security'],
    },
    {
      name: 'MFS Bulk Payment',
      context: 'Kingston Info Solution Services',
      desc: 'High-volume financial transfers in Java, Spring Boot, and MySQL. Validated REST APIs, Log4J and Spring AOP tracing, and SQL tuning with caching so bulk runs finish sooner under load.',
      stack: ['Java', 'Spring Boot', 'MySQL', 'Log4J'],
    },
  ],
  additionalWork: '',
  education: [
    {
      school: 'RNSIT',
      degree: 'Bachelor of Engineering (Information Science)',
      year: '2020',
    },
    {
      school: 'PES University',
      degree: 'Diploma in Computer Science',
      year: '2016',
    },
  ],
} as const;

export type Profile = typeof profile;
