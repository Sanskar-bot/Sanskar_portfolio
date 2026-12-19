'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { profile } from '@/lib/portfolio-data';
import { Reveal } from '@/components/sections/reveal';
import { dur, ease } from '@/lib/motion';

const elsewhere = [
  { label: 'GitHub', handle: 'github.com/Sanskar-bot', href: profile.links.github },
  { label: 'LinkedIn', handle: 'linkedin.com/in/sanskar-phougat', href: profile.links.linkedin },
  { label: 'TryHackMe', handle: 'Top 15% globally', href: profile.links.tryhackme },
  { label: 'LeetCode', handle: '107 problems solved', href: profile.links.leetcode },
  { label: 'Credly', handle: 'Claude Certified Developer', href: profile.links.credly },
];

export function ContactFooter() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-10 pt-28 sm:pt-36">
      <div className="frame">
        <Reveal>
          <div className="flex items-center gap-4 border-t border-rule pt-4">
            <span className="font-mono text-[11px] tracking-[0.14em] text-signal">06</span>
            <span className="meta">Contact</span>
          </div>
          <h2
            id="contact-title"
            className="mt-12 text-balance font-black tracking-[-0.05em] text-paper"
            style={{ fontSize: 'clamp(48px, 9vw, 132px)', lineHeight: 0.9 }}
          >
            Let’s build something <span className="text-signal">good</span>.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <p className="max-w-md text-pretty text-lg leading-relaxed text-paper-dim">
              Have an ambitious project, an engineering problem to solve, or just want to connect? My inbox is open.
            </p>
            <EmailBlock />
          </Reveal>

          <Reveal className="md:col-span-4 md:col-start-9" delay={0.08}>
            <h3 className="meta">Elsewhere</h3>
            <ul className="mt-4 border-b border-rule">
              {elsewhere.map((item) => (
                <li key={item.label} className="border-t border-rule">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="font-medium text-paper transition-colors group-hover:text-signal">{item.label}</span>
                    <span className="flex items-center gap-1.5 truncate font-mono text-xs text-paper-faint">
                      {item.handle}
                      <ArrowUpRight aria-hidden className="nudge h-3.5 w-3.5 shrink-0" />
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li className="border-t border-rule">
                <a
                  href={profile.links.resume}
                  download={profile.resumeFilename}
                  className="group flex items-baseline justify-between gap-4 py-3.5"
                >
                  <span className="font-medium text-paper transition-colors group-hover:text-signal">Resume</span>
                  <span className="font-mono text-xs text-paper-faint">PDF, one page ↓</span>
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>

      <footer className="frame mt-32">
        <div className="flex flex-col gap-4 border-t border-rule pt-6 font-mono text-xs text-paper-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name} · Noida, India</p>
          <p>Last updated December 2026</p>
          <a href="#top" className="group inline-flex items-center gap-1.5 text-paper-dim transition-colors hover:text-signal">
            Back to top
            <ArrowUp aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </footer>
    </section>
  );
}

// ── Email: shown in full, copyable, with a compose shortcut ───────────────
function EmailBlock() {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setFailed(false);
      setCopied(true);
    } catch {
      setFailed(true); // e.g. clipboard blocked: the address stays visible and selectable
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setCopied(false); setFailed(false); }, 2200);
  };

  return (
    <div className="mt-10">
      <p className="meta">Email</p>
      <a
        href={`mailto:${profile.email}`}
        className="link-draw mt-2 inline-block break-all font-semibold tracking-[-0.02em] text-paper hover:text-signal"
        style={{ fontSize: 'clamp(22px, 3vw, 38px)', lineHeight: 1.15 }}
      >
        {profile.email}
      </a>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={profile.links.email} target="_blank" rel="noreferrer" className="group btn btn-signal">
          Write in Gmail
          <ArrowUpRight aria-hidden className="nudge h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <button type="button" onClick={copy} className="btn btn-line min-w-[9.5rem] justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? 'check' : 'copy'}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: dur.micro, ease }}
              className="inline-flex"
            >
              {copied ? (
                <Check aria-hidden className="h-4 w-4 text-signal" />
              ) : (
                <Copy aria-hidden className="h-4 w-4" />
              )}
            </motion.span>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? 'copied' : failed ? 'blocked' : 'copy'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: dur.micro, ease }}
            >
              {copied ? 'Copied' : failed ? 'Copy blocked' : 'Copy address'}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        {copied ? 'Email address copied to clipboard' : failed ? 'Could not copy. The address is shown above.' : ''}
      </p>
    </div>
  );
}
