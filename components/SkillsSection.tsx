import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const groups = [
  {
    title: 'QA & Testing',
    skills: [
      'Playwright',
      'Page Object Model (POM)',
      'Postman (API Automation)',
      'Manual Testing',
      'Functional & Regression Testing',
      'Test Case Design (BVA, Equivalence Partitioning)',
      'Requirements Traceability Matrix (RTM)',
      'Defect Tracking',
      'GitHub Actions CI/CD',
    ],
  },
  {
    title: 'Programming Languages',
    skills: ['Python', 'Java', 'JavaScript', 'C++', 'PHP', 'SQL', 'Bash'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'Node.js / Express', 'Spring Boot', 'Django', 'React Native', 'Tailwind CSS'],
  },
  {
    title: 'Databases & Cloud',
    skills: ['MySQL', 'MongoDB', 'Firebase / Firestore'],
  },
  {
    title: 'Tools & Practices',
    skills: ['Git & GitHub', 'Agile / Scrum', 'REST APIs', 'Chrome DevTools', 'Figma', 'VS Code', 'MySQL Workbench'],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-24 bg-ink-2">
      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading title="Technical" accent="skills" />

        <div className="grid md:grid-cols-2 gap-5">
          {groups.map((group, i) => (
            <div key={group.title} className={`card-soft rounded-3xl p-6 sm:p-7 ${i === 0 ? 'md:col-span-2' : ''}`}>
              <h3 className="font-display text-2xl text-cream mb-5">{group.title}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {group.skills.map((s) => (
                  <li
                    key={s}
                    className={`px-4 py-2 rounded-2xl text-sm ${
                      i === 0 ? 'bg-petal/15 text-blush' : 'bg-ink-4 text-cream/90'
                    }`}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
