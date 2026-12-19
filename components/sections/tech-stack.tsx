import { techCategories } from '@/lib/portfolio-data';
import { SectionHeader } from '@/components/sections/section-header';
import { Reveal } from '@/components/sections/reveal';

// Notes shown under a category label, where the label alone could mislead.
const categoryNotes: Record<string, string> = {
  'Claude Platform (Certified)': 'Certified knowledge — Anthropic CCDV-F, Dec 2026',
  'Familiar / Coursework': 'Used once, studied, or in progress',
};

export function TechStack() {
  const total = techCategories.reduce((n, c) => n + c.items.length, 0);

  return (
    <section id="stack" aria-labelledby="stack-title" className="py-28 sm:py-36">
      <div className="frame">
        <SectionHeader
          index="03"
          label="Toolchain"
          aside={`${total} entries`}
          title={<span id="stack-title">What I reach for, and where I used it.</span>}
          lede="Ordered from what I have shipped the most with to what I have only studied. Where it applies, each entry names the project it was used in."
        />

        <div className="mt-20">
          {techCategories.map((cat) => {
            const label = cat.label.replace(' (Certified)', '');
            const note = categoryNotes[cat.label];
            return (
              <Reveal key={cat.index}>
                <div className="grid gap-6 border-t border-rule py-9 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-3">
                    <p className="font-mono text-[11px] text-paper-faint">{cat.index.replace('#', '')}</p>
                    <h3 className="mt-1 text-xl font-bold tracking-[-0.02em] text-paper">{label}</h3>
                    {note && <p className="mt-2 max-w-[22ch] text-xs leading-relaxed text-signal">{note}</p>}
                  </div>
                  <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 md:col-span-9 lg:grid-cols-3">
                    {cat.items.map((item) => (
                      <li key={item.name}>
                        <p className="font-medium text-paper">{item.name}</p>
                        <p className="mt-0.5 text-sm leading-snug text-paper-faint">{item.blurb}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
