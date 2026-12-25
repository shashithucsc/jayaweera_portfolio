import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const softSkills = [
  {
    title: 'Attention to Detail & Analytical Thinking',
    text: 'Identifying subtle edge cases, UI inconsistencies, and root causes during manual and automated testing.',
  },
  {
    title: 'Clear Communication & Documentation',
    text: 'Writing concise, reproducible bug reports, structured test plans, and clear technical documentation.',
  },
  {
    title: 'Agile Collaboration & Adaptability',
    text: 'Collaborating effectively with developers and stakeholders in Scrum teams to verify fixes and meet sprint goals.',
  },
];

const activities = [
  { role: 'Design Team Member', group: 'IEEE Women in Engineering (WIE)' },
  { role: 'Member', group: 'IEEE Student Branch' },
  { role: 'Member', group: 'Chess Club' },
  { role: 'Member', group: 'Leo Club' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 sm:py-24 bg-ink-2">
      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading title="About" accent="me" />

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 mb-14">
          <p className="text-lg sm:text-xl text-cream/90 leading-relaxed">
            I have hands-on experience in manual test design, REST API validation with Postman, and
            cross-browser UI automation using Playwright and JavaScript. That is backed by full-stack
            development experience (React, Node.js, Django, SQL) in Agile Scrum teams, enabling strong
            root-cause analysis and defect prevention.
          </p>

          <div>
            <h3 className="font-display text-2xl text-cream mb-1">Extracurricular activities</h3>
            <p className="text-sm text-mauve mb-4">Uva Wellassa University</p>
            <ul className="divide-y divide-blush/10">
              {activities.map((a) => (
                <li key={a.group} className="flex flex-wrap justify-between gap-x-4 py-2.5 text-sm">
                  <span className="text-cream">{a.group}</span>
                  <span className="text-mauve">{a.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="font-display text-2xl text-cream mb-5">Soft skills</h3>
        <div className="grid md:grid-cols-3 gap-5">
          {softSkills.map((s) => (
            <div key={s.title} className="card-soft rounded-3xl p-6">
              <h4 className="font-semibold text-cream mb-2">{s.title}</h4>
              <p className="text-sm text-mauve leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
