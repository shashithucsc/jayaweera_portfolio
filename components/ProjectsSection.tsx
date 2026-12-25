'use client';

import { useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';
import ProjectIllustration, { type IllustrationName } from './ProjectIllustration';

interface Project {
  title: string;
  subtitle: string;
  group: 'QA & Testing' | 'Full Stack';
  illustration: IllustrationName;
  description: string;
  tags: string[];
  /** Only list repositories that are public; the CV links some that currently return 404. */
  repo?: string;
}

const projects: Project[] = [
  {
    title: 'PrintSphere',
    subtitle: 'Real-Time 3D T-Shirt Customization & E-Commerce Platform',
    group: 'Full Stack',
    illustration: 'printsphere',
    description:
      'Built User Account Management and Employee Dashboard modules (RBAC, order workflows, REST APIs) and executed functional, integration, and defect retesting in an Agile Scrum team.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Three.js', 'RESTful APIs', 'PayHere Sandbox', 'Postman', 'Git'],
    repo: 'https://github.com/Devijaya/PrintSphere',
  },
  {
    title: 'E-Commerce UI Test Automation Framework',
    subtitle: 'Cross-Browser End-to-End Automation',
    group: 'QA & Testing',
    illustration: 'ui-automation',
    description:
      'Built a Page Object Model (POM) Playwright suite automating authentication, sorting, cart, and checkout flows across Chromium, Firefox, and WebKit with GitHub Actions CI/CD HTML reporting.',
    tags: ['Playwright', 'JavaScript', 'Page Object Model (POM)', 'GitHub Actions CI/CD', 'HTML Reporting', 'Git'],
  },
  {
    title: 'Restful-Booker API Testing Suite',
    subtitle: 'Automated REST API & Security Validation',
    group: 'QA & Testing',
    illustration: 'api-testing',
    description:
      'Developed an 8-request Postman collection testing auth and full CRUD workflows via variable chaining, passing 14/14 JS assertions for status codes, latency (< 3000ms), and 403/404 checks.',
    tags: ['Postman', 'REST API', 'JavaScript', 'JSON', 'Collection Runner', 'Git'],
    repo: 'https://github.com/Devijaya/restful-booker-api-testing',
  },
  {
    title: 'Web E-Commerce Manual QA Portfolio',
    subtitle: 'Manual Testing, RTM & Defect Management',
    group: 'QA & Testing',
    illustration: 'manual-qa',
    description:
      'Authored an IEEE 829 Test Plan, 24 BVA/negative test cases, and a bidirectional RTM; executed multi-persona testing and logged 7 reproducible defects with severity/priority ratings and visual evidence.',
    tags: ['Manual Testing', 'Test Case Design (BVA)', 'RTM', 'Defect Reporting', 'Google Sheets / Excel', 'Chrome DevTools'],
  },
  {
    title: 'LankaTransit',
    subtitle: 'Bus Reservation and Management System',
    group: 'Full Stack',
    illustration: 'lankatransit',
    description:
      'Developed a PHP/MySQL Admin Dashboard to manage buses, users, reservations, and incident reports with server-side form validation and duplicate prevention.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL', 'Git'],
    repo: 'https://github.com/ruvini730402/Lanka-Transit',
  },
  {
    title: 'Course Feedback System (CFS)',
    subtitle: 'Backend | Frontend',
    group: 'Full Stack',
    illustration: 'course-feedback',
    description:
      'Engineered Django REST Framework CRUD endpoints, serializers, and data validation for degree management, integrated with a React.js frontend and MySQL database.',
    tags: ['React.js', 'Python', 'Django', 'Django REST Framework', 'MySQL', 'RESTful APIs', 'Git'],
    repo: 'https://github.com/Devijaya/CFS',
  },
];

const filters = ['All', 'QA & Testing', 'Full Stack'] as const;

export default function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  const visible = filter === 'All' ? projects : projects.filter((p) => p.group === filter);

  return (
    <section id="projects" className="relative py-20 sm:py-24 bg-ink">
      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading title="My" accent="projects" />

        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-full text-sm border transition-colors ${
                f === filter
                  ? 'bg-petal border-petal text-ink font-semibold'
                  : 'bg-ink-3 border-blush/10 text-mauve hover:text-cream'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((project) => (
            <article
              key={project.title}
              className="flex flex-col card-soft rounded-3xl overflow-hidden hover:border-petal/40 transition-colors"
            >
              <div className="h-48 sm:h-56 border-b border-blush/10 bg-ink-2">
                <ProjectIllustration name={project.illustration} />
              </div>

              <div className="flex-1 flex flex-col p-6 sm:p-7">
                <h3 className="font-display text-2xl text-cream">{project.title}</h3>
                <p className="text-sm text-petal mt-1 mb-4">{project.subtitle}</p>
                <p className="text-sm sm:text-base text-mauve leading-relaxed mb-5">{project.description}</p>

                <ul aria-label="Tech stack" className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((t) => (
                    <li key={t} className="px-3 py-1 rounded-full bg-ink-4 text-xs text-blush">
                      {t}
                    </li>
                  ))}
                </ul>

                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="self-start inline-flex items-center gap-2 mt-6 text-sm font-medium text-cream hover:text-petal transition-colors"
                  >
                    <FaGithub className="w-4 h-4" />
                    View on GitHub
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
