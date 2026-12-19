'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Menu, X, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { profile } from '@/lib/portfolio-data';
import { dur, ease } from '@/lib/motion';

const navItems = [
  { label: 'Work', id: 'work', no: '01' },
  { label: 'Experience', id: 'experience', no: '02' },
  { label: 'Stack', id: 'stack', no: '03' },
  { label: 'About', id: 'about', no: '04' },
  { label: 'Record', id: 'record', no: '05' },
  { label: 'Contact', id: 'contact', no: '06' },
];

function Logo() {
  return (
    <svg viewBox="0 0 40 48" className="h-9 w-auto" aria-hidden>
      <defs>
        <linearGradient id="sp-logo-a" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ffb347" />
          <stop offset="1" stopColor="#ff7a18" />
        </linearGradient>
        <linearGradient id="sp-logo-b" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ff8a1f" />
          <stop offset="1" stopColor="#c2410c" />
        </linearGradient>
      </defs>
      <g transform="translate(4 0) skewX(-8)" fill="none" strokeWidth="8.5">
        <path d="M 29 9 A 11 9.5 0 0 0 9 14.5 A 11 9.5 0 0 0 19.7 24" stroke="url(#sp-logo-a)" />
        <path
          d="M 20.4 24.02 A 11 9.5 0 0 1 31 33.5 A 11 9.5 0 0 1 20 43 A 11 9.5 0 0 1 11 38.95"
          stroke="url(#sp-logo-b)"
        />
      </g>
    </svg>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const menuButton = useRef<HTMLButtonElement>(null);

  // Background appears once the page leaves the top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section: whichever section crosses the upper-middle band of the viewport
  useEffect(() => {
    const els = navItems
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    const clearAtTop = () => { if (window.scrollY < window.innerHeight) setActive(''); };
    window.addEventListener('scroll', clearAtTop, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', clearAtTop); };
  }, []);

  // Mobile menu: Escape closes (focus returns to the button); widening to desktop closes
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); menuButton.current?.focus(); }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => { if (mq.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open ? 'border-b border-rule bg-[#080808]/90 backdrop-blur-md' : 'border-b border-transparent'
      )}
    >
      <nav aria-label="Primary" className="flex h-16 w-full items-center justify-between px-4 sm:px-6">
        <a href="#top" aria-label="Sanskar Phougat — back to top" className="flex items-center gap-3">
          <Logo />
          <span className="hidden font-mono text-xs text-paper-dim sm:inline">Sanskar Phougat</span>
        </a>

        {/* Section links with a sliding active marker */}
        <ul className="hidden items-center lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative flex items-baseline gap-1.5 px-3.5 py-2 text-sm transition-colors',
                    isActive ? 'text-paper' : 'text-paper-faint hover:text-paper'
                  )}
                >
                  <span className={cn('font-mono text-[10px]', isActive ? 'text-signal' : 'text-paper-faint')}>
                    {item.no}
                  </span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-marker"
                      aria-hidden
                      className="absolute inset-x-3.5 -bottom-[13px] h-px bg-signal"
                      transition={{ duration: dur.state, ease }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-1 lg:flex">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub (opens in a new tab)"
            className="flex h-9 w-9 items-center justify-center rounded-md text-paper-faint transition-[color,border-color,transform] active:translate-y-px hover:text-paper"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
            className="flex h-9 w-9 items-center justify-center rounded-md text-paper-faint transition-[color,border-color,transform] active:translate-y-px hover:text-paper"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.links.resume}
            download={profile.resumeFilename}
            className="group ml-2 inline-flex h-9 items-center gap-1.5 rounded-md border border-rule-strong px-3.5 text-xs font-medium text-paper transition-[color,border-color,transform] active:translate-y-px hover:border-signal hover:text-signal"
          >
            Resume
            <ArrowDown aria-hidden className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>

        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-paper transition-[color,border-color,transform] active:translate-y-px lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: dur.state, ease }}
            className="border-t border-rule px-5 pb-8 pt-2 lg:hidden"
          >
            <ul>
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: dur.micro, ease, delay: i * 0.03 }}
                  className="border-b border-rule"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 py-4 text-2xl font-bold tracking-[-0.02em] text-paper"
                  >
                    <span className="font-mono text-xs font-normal text-signal">{item.no}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <a href={profile.links.resume} download={profile.resumeFilename} onClick={() => setOpen(false)} className="btn btn-signal flex-1 justify-center">
                Download resume
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)" className="btn btn-line w-11 justify-center px-0">
                <Github className="h-4 w-4" />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)" className="btn btn-line w-11 justify-center px-0">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
