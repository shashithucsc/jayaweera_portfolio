import Image from 'next/image';
import { HiArrowDownTray } from 'react-icons/hi2';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { profile } from '@/lib/profile';
import HeroParticles from './HeroParticles';

const socials = [
  { label: 'LinkedIn', href: profile.linkedin, icon: FaLinkedinIn },
  { label: 'GitHub', href: profile.github, icon: FaGithub },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative lg:min-h-screen flex items-center overflow-hidden bg-ink pt-28 pb-16 lg:pb-12"
    >
      <div className="absolute inset-0 dot-grid opacity-60" />
      <HeroParticles />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-12 items-center">
        {/* Portrait: first on mobile, right-hand column on desktop */}
        <div className="relative lg:order-last justify-self-center w-[200px] sm:w-60 lg:w-80">
          <div className="absolute -inset-6 rounded-full bg-petal/15 blur-3xl" />
          <div className="relative rounded-full bg-gradient-to-br from-petal to-lilac p-[3px]">
            <div className="rounded-full bg-ink p-2">
              <div className="relative aspect-square rounded-full overflow-hidden bg-ink-3">
                <Image
                  src="/images/profile.png"
                  alt="Portrait of Devindi Jayaweera"
                  fill
                  preload
                  sizes="(min-width: 1024px) 400px, 300px"
                  className="object-cover object-top origin-[52%_0%] scale-[1.2]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hero-copy text-center lg:text-left">
          <p className="text-sm sm:text-base text-blush mb-4">
            Computer Science Undergraduate | QA &amp; Test Automation
          </p>

          <h1 className="font-display font-semibold text-5xl sm:text-6xl xl:text-[5rem] leading-[1.05] text-cream tracking-tight">
            Devindi <span className="block italic text-petal">Jayaweera</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-mauve max-w-xl mx-auto lg:mx-0 leading-relaxed">
            I test web apps and APIs, both manually and with Playwright and Postman, backed by
            full-stack development experience.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3.5 rounded-full bg-petal text-ink font-semibold text-sm sm:text-base hover:bg-blush transition-colors"
            >
              Contact me
            </a>
            <a
              href={profile.cv}
              download={profile.cvFileName}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-blush/25 text-cream text-sm sm:text-base font-medium hover:border-petal hover:text-petal transition-colors"
            >
              <HiArrowDownTray className="w-4 h-4" />
              Download CV
            </a>
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-12 h-12 rounded-full border border-blush/25 flex items-center justify-center text-cream hover:border-petal hover:text-petal transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
