import type { TimelineEntry } from '../types/portfolio';

/**
 * Verified education and training timeline strictly matching Ashutosh Shehra's uploaded resume PDF.
 * No invented training dates or employment history.
 */
export const timelineData: TimelineEntry[] = [
  {
    id: 'education-svce',
    index: '01',
    kind: 'education',
    periodLabel: '2023 – 2027',
    title: 'B.Tech Computer Science',
    organization: 'Swami Vivekanand College of Engineering · Indore, India',
    detail:
      'Bachelor of Technology in Computer Science with a CGPA of 7.0 through the 3rd year. Prior schooling: Mar Thoma Public School (12th, M.P. Board, 2023 — 63.0% · 10th, M.P. Board, 2021 — 73.0%).',
    badge: 'CGPA 7.0',
  },
  {
    id: 'training-java',
    index: '02',
    kind: 'training',
    periodLabel: 'Dates unprovided',
    title: 'Java Trainee',
    organization: 'Softwaves Technologies',
    detail:
      'Learned Java and object-oriented programming, practiced dynamic web pages with JSP and Servlets, connected Java applications to MySQL using JDBC, and practiced Java coding problems.',
  },
  {
    id: 'training-dsa',
    index: '03',
    kind: 'training',
    periodLabel: 'Dates unprovided',
    title: 'Data Structures',
    organization: 'Softwaves Technologies',
    detail:
      'Learned data structures and their implementation, practiced coding problems using data structures, and practiced sorting algorithms and binary search.',
  },
];
