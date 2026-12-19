import { ArrowUpRight } from 'lucide-react';
import { certifications, learningInPublic, openSource } from '@/lib/portfolio-data';
import { SectionHeader } from '@/components/sections/section-header';
import { Reveal } from '@/components/sections/reveal';

type Row = { title: string; sub?: string; detail?: string; link?: string | null; linkLabel: string };

const credentials: Row[] = certifications.map((c) => ({
  title: c.title,
  sub: c.issuer,
  detail: c.detail,
  link: c.link,
  linkLabel: 'Verify',
}));

const inPublic: Row[] = [
  ...openSource.map((o) => ({ title: o.title, sub: 'Open source', detail: o.description, link: o.link, linkLabel: 'View' })),
  ...learningInPublic.map((l) => ({ title: l.title, sub: 'Practice', detail: l.description, link: l.link, linkLabel: 'View' })),
];

export function Record() {
  return (
    <section id="record" aria-labelledby="record-title" className="py-28 sm:py-36">
      <div className="frame">
        <SectionHeader
          index="05"
          label="Record"
          title={<span id="record-title">Credentials, and work done in public.</span>}
          lede="Everything with a link can be checked: badges on Credly and TryHackMe, solutions and daily notes on GitHub."
        />

        <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-12">
          <Ledger heading="Certifications & achievements" rows={credentials} />
          <Ledger heading="Open source & practice" rows={inPublic} delay={0.08} />
        </div>
      </div>
    </section>
  );
}

function Ledger({ heading, rows, delay = 0 }: { heading: string; rows: Row[]; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <h3 className="meta">{heading}</h3>
      <ul className="mt-5 border-b border-rule">
        {rows.map((row) => (
          <li key={row.title} className="tick-row border-t border-rule py-5">
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0">
                <p className="font-semibold leading-snug text-paper">{row.title}</p>
                {row.sub && <p className="mt-0.5 text-sm text-signal">{row.sub}</p>}
                {row.detail && <p className="mt-2 text-pretty text-sm leading-relaxed text-paper-faint">{row.detail}</p>}
              </div>
              {row.link && (
                <a
                  href={row.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-0.5 inline-flex shrink-0 items-center gap-1 font-mono text-xs text-paper-dim transition-colors hover:text-signal"
                >
                  {row.linkLabel}
                  <ArrowUpRight aria-hidden className="nudge h-3.5 w-3.5" />
                  <span className="sr-only">{row.title} (opens in a new tab)</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
