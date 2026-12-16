'use client';

import { useEffect, useRef, useState } from 'react';
import { HiCheck, HiOutlineClipboardDocument } from 'react-icons/hi2';
import styles from './project3.module.css';

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-chrome
      data-copied={copied || undefined}
      className={styles.copy}
      aria-label={copied ? 'Copied' : 'Copy code'}
      title={copied ? 'Copied' : 'Copy'}
    >
      {copied ? <HiCheck aria-hidden /> : <HiOutlineClipboardDocument aria-hidden />}
    </button>
  );
}
