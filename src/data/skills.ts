import type { SkillCategory } from '../types/portfolio';

/**
 * Verified technical capabilities strictly matching Ashutosh Shehra's uploaded resume PDF.
 * Zero invented proficiency percentages or unsupported technologies.
 */
export const skillCategories: SkillCategory[] = [
  {
    index: '01',
    id: 'java',
    title: 'Java Development',
    subtitle: 'Core runtime & Java APIs',
    accent: 'cobalt',
    items: ['Java', 'Java 21', 'Collections Framework', 'Multithreading', 'Stream API', 'JDBC'],
    note: 'Java Trainee — Softwaves Technologies',
  },
  {
    index: '02',
    id: 'oop',
    title: 'Object-Oriented Programming',
    subtitle: 'Core languages & design concepts',
    accent: 'violet',
    items: ['Object-Oriented Programming', 'C', 'C++', 'MVC', 'DAO', 'Service Layer'],
  },
  {
    index: '03',
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    subtitle: 'Sorting, search & problem-solving',
    accent: 'cyan',
    items: ['Data Structures and Algorithms', 'Sorting Algorithms', 'Binary Search', 'Problem-solving'],
    note: 'Data Structures — Softwaves Technologies',
  },
  {
    index: '04',
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Spring ecosystem & Java web',
    accent: 'cobalt',
    items: ['Spring', 'Spring Boot', 'REST APIs', 'JSP', 'Servlets'],
  },
  {
    index: '05',
    id: 'database',
    title: 'Database Development',
    subtitle: 'Relational persistence',
    accent: 'violet',
    items: ['MySQL', 'JDBC Integration', 'Service-level Data Handling'],
  },
  {
    index: '06',
    id: 'web',
    title: 'Web Technologies',
    subtitle: 'Frontend & dashboards',
    accent: 'cyan',
    items: ['React', 'Vite', 'TypeScript', 'JSP & Servlets'],
  },
  {
    index: '07',
    id: 'microservices',
    title: 'Microservices & Architecture',
    subtitle: 'Distributed multi-service systems',
    accent: 'cobalt',
    items: ['Microservices Architecture', 'Spring Cloud', 'Netflix Eureka', 'OpenFeign'],
  },
  {
    index: '08',
    id: 'tools',
    title: 'Development Tools',
    subtitle: 'Containers, IDEs & servers',
    accent: 'violet',
    items: ['Docker', 'Kubernetes', 'Postman', 'NetBeans', 'Eclipse', 'Apache Tomcat', 'GlassFish Server'],
  },
];
