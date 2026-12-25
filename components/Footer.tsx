import type { IconType } from 'react-icons';
import { HiArrowDownTray, HiArrowUp, HiEnvelope, HiMapPin, HiPhone } from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { profile } from '@/lib/profile';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const contacts: { icon: IconType; label: string; text: string; href: string; external?: boolean }[] = [
  { icon: HiEnvelope, label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
  { icon: HiPhone, label: 'Phone', text: profile.phone, href: profile.phoneHref },
  { icon: FaLinkedinIn, label: 'LinkedIn', text: 'Devindi Jayaweera', href: profile.linkedin, external: true },
  { icon: FaGithub, label: 'GitHub', text: 'Devijaya', href: profile.github, external: true },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-20 sm:pt-24 pb-10 bg-ink-2">
      <Reveal className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading title="Get in" accent="touch" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {contacts.map(({ icon: Icon, label, text, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="flex items-center gap-4 card-soft rounded-3xl p-5 hover:border-petal/50 transition-colors"
            >
              <span className="w-12 h-12 rounded-2xl bg-petal/15 text-petal flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-mauve">{label}</span>
                <span className="block text-sm sm:text-base text-cream wrap-anywhere">{text}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={profile.cv}
            download={profile.cvFileName}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-petal text-ink font-semibold hover:bg-blush transition-colors"
          >
            <HiArrowDownTray className="w-4 h-4" />
            Download CV
          </a>
          <p className="inline-flex items-center gap-2 text-mauve">
            <HiMapPin className="w-5 h-5 text-petal" />
            {profile.location}
          </p>
        </div>
      </Reveal>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-16">
        <div className="pt-8 border-t border-blush/10 flex items-center justify-between gap-6">
          <p className="text-sm text-mauve">© 2026 Devindi Jayaweera</p>
          <a
            href="#home"
            aria-label="Back to top"
            className="w-11 h-11 rounded-full border border-blush/25 flex items-center justify-center text-cream hover:border-petal hover:text-petal transition-colors"
          >
            <HiArrowUp className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
