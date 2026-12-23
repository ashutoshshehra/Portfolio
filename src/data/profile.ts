import type { ProfileData } from '../types/portfolio';

const RESUME_URL = `${import.meta.env.BASE_URL}Ashutosh_Shehra_Resume.pdf`;
const PHOTO_URL = `${import.meta.env.BASE_URL}ashutosh-photo.jpg`;

/**
 * Authoritative verified personal profile data for Ashutosh Shehra.
 * Zero invented email, GitHub profile URL, LinkedIn URL, employers, or statistics.
 */
export const profileData: ProfileData = {
  fullName: 'Ashutosh Shehra',
  firstName: 'Ashutosh',
  lastName: 'Shehra',
  monogram: 'AS',
  roleTitle: 'Java Developer | Software Engineer',
  availabilityLabel: 'Java Developer · Indore, India',
  locationLabel: 'Indore, India',
  timezone: 'Asia/Kolkata',
  headlineThesis:
    'Building structured Java 21, Spring Boot, and microservices backend systems with clean REST APIs, MySQL data modeling, and modern React interfaces.',
  aboutParagraphs: [
    'Ashutosh Shehra is a Java Developer and B.Tech Computer Science student at Swami Vivekanand College of Engineering, Indore (2023–2027), maintaining a CGPA of 7.0 through the 3rd year.',
    'Trained as a Java Trainee and in Data Structures at Softwaves Technologies, his engineering work centers on Object-Oriented Programming, backend development with Spring Boot and REST APIs, and distributed microservices using Spring Cloud, Netflix Eureka, and OpenFeign.',
    'He has architected two seven-microservice platforms: VoltGrid (EV Charging Management Platform) and a Vehicle Rental & Booking System—each pairing seven independent backend services with customer and admin dashboards.',
  ],
  email: null,
  phone: '+91 78983 74572',
  resumeUrl: RESUME_URL,
  photoUrl: PHOTO_URL,
  coreStackRibbon: [
    'Java 21',
    'Spring Boot',
    'Spring Cloud',
    'Netflix Eureka',
    'OpenFeign',
    'REST APIs',
    'MySQL',
    'Microservices',
    'React',
    'TypeScript',
  ],
  metadata: [
    { label: 'Institution', value: 'Swami Vivekanand College of Engineering' },
    { label: 'Degree', value: 'B.Tech Computer Science (2023–2027)' },
    { label: 'Location', value: 'Indore, India' },
    { label: 'Phone', value: '+91 78983 74572', href: 'tel:+917898374572' },
  ],
  socials: [
    {
      id: 'phone',
      label: 'Phone',
      href: 'tel:+917898374572',
      handle: '+91 78983 74572',
      status: 'ready',
    },
    {
      id: 'resume',
      label: 'Resume PDF',
      href: RESUME_URL,
      handle: 'Download CV (PDF)',
      status: 'ready',
    },
    { id: 'email', label: 'Email', href: null, handle: 'Unavailable — pending', status: 'pending' },
    { id: 'github', label: 'GitHub', href: null, handle: 'Unavailable — pending', status: 'pending' },
    { id: 'linkedin', label: 'LinkedIn', href: null, handle: 'Unavailable — pending', status: 'pending' },
  ],
  softSkills: [
    'Problem-solving',
    'Analytical Thinking',
    'Self-motivated',
    'Quick Learner',
  ],
};
