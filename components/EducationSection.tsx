import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const education = [
  {
    title: 'BSc (Hons) in Computer Science and Technology',
    detail: 'Uva Wellassa University, Sri Lanka',
    note: 'GPA: 3.38',
    period: '2023–2027',
  },
  { title: 'G.C.E. A/L', detail: 'Physical Science Stream', period: '2021' },
  { title: 'G.C.E. O/L', detail: '9 A’s', period: '2017' },
];

const certifications = [
  { title: 'SQL (Intermediate) & SQL (Basic)', issuer: 'HackerRank', year: '2026' },
  { title: 'Programming Foundations: Software Testing/QA', issuer: 'LinkedIn Learning', year: '2026' },
  { title: 'Test Automation Foundations', issuer: 'LinkedIn Learning', year: '2026' },
  { title: 'Testing Fundamentals', issuer: 'Master.dev', year: '2026' },
  { title: 'Introduction to Selenium', issuer: 'Simplilearn SkillUp', year: '2026' },
];

export default function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24 bg-ink">
      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading title="Education &" accent="certifications" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h3 className="font-display text-2xl text-cream mb-5">Education</h3>
            <ol className="border-l border-petal/40 space-y-8">
              {education.map((e) => (
                <li key={e.title} className="relative pl-7">
                  <span className="absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full bg-petal" />
                  <p className="text-sm text-petal mb-1">{e.period}</p>
                  <h4 className="text-lg font-semibold text-cream">{e.title}</h4>
                  <p className="text-mauve">{e.detail}</p>
                  {e.note && <p className="text-cream mt-1">{e.note}</p>}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-display text-2xl text-cream mb-5">Certifications</h3>
            <div className="card-soft rounded-3xl p-6 mb-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h4 className="font-semibold text-cream">
                  ISTQB Certified Tester Foundation Level (CTFL) v4.0
                </h4>
                <span className="px-3 py-1 rounded-full bg-peach text-ink text-xs font-semibold">In progress</span>
              </div>
              <p className="text-sm text-mauve mt-3">Planned registration: 04 January 2027</p>
              <p className="text-sm text-mauve">Planned exam: 24 January 2027</p>
            </div>
            <ul className="divide-y divide-blush/10">
              {certifications.map((c) => (
                <li key={c.title} className="flex items-baseline justify-between gap-4 py-3.5">
                  <div>
                    <p className="text-cream">{c.title}</p>
                    <p className="text-sm text-mauve">{c.issuer}</p>
                  </div>
                  <span className="text-sm text-mauve">{c.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
