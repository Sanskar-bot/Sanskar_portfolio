import { education, journey, profile } from '@/lib/portfolio-data';
import { SectionHeader } from '@/components/sections/section-header';
import { Reveal } from '@/components/sections/reveal';

// Bio sentences: the first is set large as a lead, the rest as body copy.
const sentences = profile.bio.match(/[^.!?]+[.!?]+(\s|$)/g)?.map((s) => s.trim()) ?? [profile.bio];
const lead = sentences[0];
const body = sentences.slice(1);
const paragraphs = [body.slice(0, 2), body.slice(2, 4), body.slice(4)].filter((p) => p.length > 0);

const facts: { label: string; value: string }[] = [
  { label: 'Based in', value: profile.location },
  { label: 'Studying', value: `${education.degree}, JIIT Noida` },
  { label: 'Graduating', value: 'June 2027 (expected)' },
  { label: 'Looking for', value: 'Software engineering roles — backend, security, AI' },
  { label: 'Certified', value: 'Claude Certified Developer – Foundations, Anthropic' },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-28 sm:py-36">
      <div className="frame">
        <SectionHeader
          index="04"
          label="About"
          title={<span id="about-title">Build it. Then try to break it.</span>}
        />

        <div className="mt-16 grid gap-14 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-7">
            <p
              className="text-pretty font-semibold tracking-[-0.02em] text-paper"
              style={{ fontSize: 'clamp(22px, 2.3vw, 30px)', lineHeight: 1.25 }}
            >
              {lead}
            </p>
            {paragraphs.map((p, i) => (
              <p key={i} className="mt-6 max-w-[62ch] text-pretty text-base leading-relaxed text-paper-dim">
                {p.join(' ')}
              </p>
            ))}
          </Reveal>

          <Reveal className="md:col-span-4 md:col-start-9" delay={0.08}>
            <dl className="border-t border-rule-strong">
              {facts.map((f) => (
                <div key={f.label} className="border-b border-rule py-4">
                  <dt className="meta">{f.label}</dt>
                  <dd className="mt-1.5 text-[15px] leading-snug text-paper">{f.value}</dd>
                </div>
              ))}
              <div className="py-4">
                <dt className="meta">Coursework</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-paper-dim">{education.coursework.join(' · ')}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="mt-28">
          <Reveal>
            <h3 className="text-2xl font-bold tracking-[-0.02em] text-paper sm:text-3xl">Timeline</h3>
          </Reveal>
          <ol className="mt-8 border-b border-rule">
            {journey.map((item) => (
              <li
                key={`${item.title}-${item.date}`}
                className="grid gap-x-8 gap-y-2 border-t border-rule py-6 md:grid-cols-12"
              >
                <p className="font-mono text-xs text-paper-dim md:col-span-3 md:pt-1">{item.date}</p>
                <div className="md:col-span-4">
                  <p className="font-semibold text-paper">{item.title}</p>
                  <p className="mt-0.5 text-sm text-paper-faint">{item.org}</p>
                </div>
                <p className="text-pretty text-sm leading-relaxed text-paper-dim md:col-span-5">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
