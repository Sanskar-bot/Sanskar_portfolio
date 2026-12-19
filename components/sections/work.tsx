import { ArrowUpRight, Plus } from 'lucide-react';
import { projects, smallerProjects, type Project } from '@/lib/portfolio-data';
import { SectionHeader } from '@/components/sections/section-header';
import { Reveal } from '@/components/sections/reveal';
import { cn } from '@/lib/utils';

const pad = (n: number) => String(n).padStart(2, '0');

export function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" aria-labelledby="work-title" className="py-28 sm:py-36">
      <div className="frame">
        <SectionHeader
          index="01"
          label="Selected work"
          aside={`${projects.length + smallerProjects.length} things built`}
          title={
            <span id="work-title">
              Case files<span className="text-signal">.</span>
            </span>
          }
          lede="Four projects I would walk an interviewer through, then an index of the rest. Every number here comes from a test suite, a benchmark or a code review."
        />

        <div className="mt-20 space-y-28 sm:mt-24 sm:space-y-32">
          {featured.map((project, i) => (
            <CaseFile key={project.name} project={project} index={i + 1} />
          ))}
        </div>

        <ProjectIndex projects={rest} startAt={featured.length + 1} />
        <AlsoBuilt />
      </div>
    </section>
  );
}

// ── Case file: one featured project, given room to explain itself ─────────
function CaseFile({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal>
      <article aria-labelledby={`case-${index}`}>
        {/* File header */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-rule-strong pt-4">
          <span className="font-mono text-[11px] tracking-[0.14em] text-signal">CASE {pad(index)}</span>
          <span className="meta">{project.area}</span>
          <span className="meta ml-auto">{project.year}</span>
          {project.liveUrl && (
            <span className="meta flex items-center gap-1.5 !text-paper-dim">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
              Live
            </span>
          )}
        </div>

        <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Left: identity + actions (stays in view while the notes scroll on desktop) */}
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <h3
                id={`case-${index}`}
                className="font-extrabold tracking-[-0.045em] text-paper"
                style={{ fontSize: 'clamp(44px, 6.4vw, 88px)', lineHeight: 0.92 }}
              >
                {project.name}
              </h3>
              <p className="mt-5 max-w-sm text-pretty text-lg leading-snug text-paper-dim">
                {project.catchphrase}
              </p>
              <ProjectLinks project={project} className="mt-8" />
            </div>
          </div>

          {/* Right: what it is, the proof, how it works */}
          <div className="md:col-span-7">
            <p className="text-pretty text-lg leading-relaxed text-paper sm:text-xl">{project.description}</p>

            {project.facts && project.facts.length > 0 && (
              <dl
                className={cn(
                  'mt-10 grid border-y border-rule',
                  project.facts.length >= 3 ? 'grid-cols-3' : 'grid-cols-2'
                )}
              >
                {project.facts.map((fact, i) => (
                  <div key={fact.label} className={cn('py-5', i > 0 && 'border-l border-rule pl-4 sm:pl-6')}>
                    <dt className="sr-only">{fact.label}</dt>
                    <dd>
                      <span
                        className="block font-bold tabular-nums tracking-[-0.03em] text-paper"
                        style={{ fontSize: 'clamp(28px, 3.4vw, 44px)', lineHeight: 1 }}
                      >
                        {fact.value}
                      </span>
                      <span className="meta mt-2 block normal-case tracking-[0.04em]">{fact.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {project.notes && (
              <ol className="mt-10">
                {project.notes.map((note, i) => (
                  <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-2 border-t border-rule py-4 first:border-t-0 first:pt-0">
                    <span className="pt-[3px] font-mono text-[11px] text-paper-faint">{pad(i + 1)}</span>
                    <p className="text-pretty text-[15px] leading-relaxed text-paper-dim">{note}</p>
                  </li>
                ))}
              </ol>
            )}

            <p className="mt-8 font-mono text-xs leading-relaxed text-paper-faint">
              <span className="text-paper-dim">Stack — </span>
              {project.tags.join(' / ')}
            </p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

// ── Links: a filled button for the live site, a line button for source ────
function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  if (!project.liveUrl && !project.link) {
    return <p className={cn('meta', className)}>Source private</p>;
  }
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="group btn btn-signal">
          Visit live site
          <ArrowUpRight aria-hidden className="nudge h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {project.link && (
        <a href={project.link} target="_blank" rel="noreferrer" className="group btn btn-line">
          Source on GitHub
          <ArrowUpRight aria-hidden className="nudge h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

// ── Index: the remaining projects as a ledger; each row opens in place ────
function ProjectIndex({ projects: rows, startAt }: { projects: Project[]; startAt: number }) {
  return (
    <div className="mt-32 sm:mt-40">
      <Reveal>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-bold tracking-[-0.02em] text-paper sm:text-3xl">Project index</h3>
          <span className="meta">Select a row for details</span>
        </div>
        {/* Column labels (desktop) */}
        <div className="meta mt-8 hidden grid-cols-12 gap-6 pb-3 md:grid">
          <span className="col-span-1">No.</span>
          <span className="col-span-5">Project</span>
          <span className="col-span-4">Area</span>
          <span className="col-span-2 text-right">Year</span>
        </div>
        <ul className="border-b border-rule">
          {rows.map((project, i) => (
            <li key={project.name} className="tick-row border-t border-rule">
              <details className="group/row">
                <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-5 md:grid-cols-12 md:gap-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-[11px] text-paper-faint md:col-span-1">{pad(startAt + i)}</span>
                  <span className="md:col-span-5">
                    <span className="block text-lg font-semibold tracking-[-0.01em] text-paper transition-colors group-hover/row:text-white">
                      {project.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-paper-faint">{project.catchphrase}</span>
                  </span>
                  <span className="hidden font-mono text-xs text-paper-dim md:col-span-4 md:block">{project.area}</span>
                  <span className="flex items-center justify-end gap-3 md:col-span-2">
                    <span className="hidden font-mono text-xs text-paper-dim sm:inline">{project.year}</span>
                    <Plus
                      aria-hidden
                      className="h-4 w-4 text-paper-faint transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-open/row:rotate-45 group-open/row:text-signal"
                    />
                  </span>
                </summary>
                <div className="grid gap-6 pb-8 md:grid-cols-12 md:gap-6 details-reveal">
                  <div className="md:col-span-6 md:col-start-2">
                    <p className="text-pretty text-[15px] leading-relaxed text-paper-dim">{project.description}</p>
                    <p className="mt-4 font-mono text-xs text-paper-faint">
                      <span className="text-paper-dim">Stack — </span>
                      {project.tags.join(' / ')}
                    </p>
                  </div>
                  <div className="md:col-span-4 md:col-start-8 md:flex md:items-end md:justify-end">
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

// ── Smaller builds: one line each ─────────────────────────────────────────
function AlsoBuilt() {
  return (
    <Reveal className="mt-20">
      <h3 className="meta">Also built</h3>
      <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
        {smallerProjects.map((p) => (
          <li key={p.title} className="border-t border-rule py-4">
            {p.link ? (
              <a href={p.link} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 font-medium text-paper">
                <span className="link-draw">{p.title}</span>
                <ArrowUpRight aria-hidden className="nudge h-3.5 w-3.5 text-paper-faint" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ) : (
              <span className="font-medium text-paper">{p.title}</span>
            )}
            <p className="mt-1 text-sm leading-relaxed text-paper-faint">{p.description}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
