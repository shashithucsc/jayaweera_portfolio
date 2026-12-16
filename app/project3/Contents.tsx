'use client';

import { useEffect, useRef, useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';
import type { Part } from './content';
import styles from './project3.module.css';

export default function Contents({ parts }: { parts: Part[] }) {
  const nav = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = parts.flatMap((part) => [part.id, ...part.sections.map((s) => s.id)]);
    let frame = 0;

    const update = () => {
      frame = 0;
      const { scrollHeight, clientHeight } = document.documentElement;
      const range = scrollHeight - clientHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      nav.current?.style.setProperty('--progress', String(progress));

      // The current section is the last heading that has passed the upper third of the screen.
      const line = window.innerHeight * 0.33;
      const current = ids.findLast((id) => {
        const heading = document.getElementById(id);
        return heading !== null && heading.getBoundingClientRect().top <= line;
      });
      setActiveId(current ?? '');
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [parts]);

  const activePart = parts.find(
    (part) => part.id === activeId || part.sections.some((s) => s.id === activeId)
  );

  return (
    <nav
      ref={nav}
      data-chrome
      data-open={open || undefined}
      className={styles.contents}
      aria-label="Contents"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <button
        type="button"
        className={styles.contentsToggle}
        aria-expanded={open}
        aria-controls="contents-list"
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.contentsToggleText}>
          {activePart ? `${activePart.label} ${activePart.title}` : 'Contents'}
        </span>
        <HiChevronDown aria-hidden />
      </button>

      <div id="contents-list" className={styles.contentsPanel}>
        <p className={styles.contentsTitle}>Contents</p>
        <ol className={styles.contentsList}>
          {parts.map((part) => (
            <li key={part.id} data-active={part === activePart || undefined}>
              <a
                href={`#${part.id}`}
                className={styles.contentsPart}
                aria-current={part.id === activeId ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{part.label}</span> {part.title}
              </a>
              {part.sections.length > 0 && (
                <ol className={styles.contentsSections}>
                  {part.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        aria-current={section.id === activeId ? 'location' : undefined}
                        onClick={() => setOpen(false)}
                      >
                        {section.label} {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              )}
            </li>
          ))}
        </ol>
      </div>

      <span className={styles.ribbon} aria-hidden />
    </nav>
  );
}
