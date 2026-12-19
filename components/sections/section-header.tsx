import type { ReactNode } from 'react';
import { Reveal } from '@/components/sections/reveal';

// The site's recurring signature: a full-width hairline carrying the section's
// index and name, then a large headline with an optional lede on a 12-column grid.
// Sections vary their content layouts freely; this header is what ties them together.
export function SectionHeader({
  index,
  label,
  title,
  lede,
  aside,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex items-center gap-4 border-t border-rule pt-4">
        <span className="font-mono text-[11px] tracking-[0.14em] text-signal">{index}</span>
        <span className="meta">{label}</span>
        {aside && <span className="meta ml-auto hidden sm:block">{aside}</span>}
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-12 md:gap-8">
        <h2
          className="text-balance font-extrabold tracking-[-0.035em] text-paper md:col-span-8"
          style={{ fontSize: 'clamp(34px, 5.2vw, 68px)', lineHeight: 0.98 }}
        >
          {title}
        </h2>
        {lede && (
          <p className="text-pretty text-[15px] leading-relaxed text-paper-dim md:col-span-4 md:self-end md:pb-1.5">
            {lede}
          </p>
        )}
      </div>
    </Reveal>
  );
}
