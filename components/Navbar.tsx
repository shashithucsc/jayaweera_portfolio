'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiBars3, HiXMark } from 'react-icons/hi2';

const navLinks = [
  { name: 'Home', href: '/#home', sectionId: 'home' },
  { name: 'About', href: '/#about', sectionId: 'about' },
  { name: 'Projects', href: '/#projects', sectionId: 'projects' },
  { name: 'Skills', href: '/#skills', sectionId: 'skills' },
  { name: 'Education', href: '/#education', sectionId: 'education' },
  { name: 'Contact', href: '/#contact', sectionId: 'contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isTryPage = pathname === '/try' || pathname === '/try1';
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      if (isTryPage) return;
      const current = navLinks.find(({ sectionId }) => {
        const r = document.getElementById(sectionId)?.getBoundingClientRect();
        return r && r.top <= 160 && r.bottom >= 160;
      });
      if (current) setActive(current.sectionId);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isTryPage]);

  const linkCls = (sectionId: string) => {
    if (isTryPage) return 'text-neutral-300 hover:text-white';
    return sectionId === active ? 'bg-blush text-ink font-semibold' : 'text-mauve hover:text-cream';
  };

  return (
    <>
      <header className="fixed top-4 inset-x-0 z-50 px-4">
        <nav
          aria-label="Main"
          className={`max-w-6xl mx-auto flex items-center justify-between rounded-full pl-5 pr-2 py-2 border transition-colors duration-300 ${
            isTryPage
              ? 'bg-black border-neutral-800 shadow-lg'
              : scrolled
                ? 'bg-ink-2/90 backdrop-blur-xl border-blush/10 shadow-xl shadow-black/40'
                : 'bg-transparent border-transparent'
          }`}
        >
          <Link href="/#home" className="font-display italic text-2xl font-semibold text-cream">
            Devindi<span className={`${isTryPage ? 'text-white' : 'text-petal'} not-italic`}>.</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm transition-colors ${linkCls(link.sectionId)}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden w-11 h-11 rounded-full bg-ink-3 border border-blush/10 flex items-center justify-center text-cream"
          >
            <HiBars3 className="w-6 h-6" />
          </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-ink-2 flex flex-col lg:hidden">
          <div className="flex items-center justify-between p-6">
            <span className="font-display italic text-2xl font-semibold text-cream">
              Devindi<span className="text-petal not-italic">.</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="w-11 h-11 rounded-full bg-petal flex items-center justify-center text-ink"
            >
              <HiXMark className="w-6 h-6" />
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-center px-8 gap-3 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl text-cream hover:text-petal transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
