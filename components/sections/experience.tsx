import { experience, leadership } from '@/lib/portfolio-data';
import { SectionHeader } from '@/components/sections/section-header';
import { Reveal } from '@/components/sections/reveal';

type Entry = { kind: string; title: string; org: string; date: string; bullets: string[] };

const entries: Entry[] = [
  ...experience.map((e) => ({ ...e, kind: 'Internship' })),
  ...leadership.map((e) => ({ ...e, kind: 'Leadership' })),
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-28 sm:py-36">
      <div className="frame">
        <SectionHeader
          index="02"
          label="Experience & leadership"
          title={<span id="experience-title">Where the work happened.</span>}
          lede="Research and shipping at CyberPeace Foundation, and teaching workshops and helping run clubs at JIIT since 2023."
        />

        <ol className="mt-20">
          {entries.map((entry) => (
            <li key={`${entry.title}-${entry.org}`} className="border-t border-rule py-10 sm:py-12">
              <Reveal className="grid gap-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <p className="font-mono text-sm text-paper">{entry.date}</p>
                  <p className="meta mt-2">{entry.kind}</p>
                </div>
                <div className="md:col-span-8">
                  <h3 className="text-2xl font-bold tracking-[-0.02em] text-paper sm:text-[28px]">{entry.title}</h3>
                  <p className="mt-1 text-[15px] text-signal">{entry.org}</p>
                  <ul className="mt-6 space-y-3">
                    {entry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="grid grid-cols-[1.25rem_1fr] text-pretty text-[15px] leading-relaxed text-paper-dim"
                      >
                        <span aria-hidden className="mt-[11px] h-px w-2.5 bg-paper-faint" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
