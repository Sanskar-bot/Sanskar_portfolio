import { Navbar } from '@/components/sections/navbar';
import { Hero } from '@/components/sections/hero';
import { StatementSection } from '@/components/sections/statement';
import { Work } from '@/components/sections/work';
import { Experience } from '@/components/sections/experience';
import { TechStack } from '@/components/sections/tech-stack';
import { About } from '@/components/sections/about';
import { Record } from '@/components/sections/record';
import { ContactFooter } from '@/components/sections/contact-footer';
import { MotionProvider } from '@/components/sections/motion-provider';

export default function Home() {
  return (
    <MotionProvider>
      <Navbar />

      {/* Layer 0 — hero, fixed in place */}
      <div className="fixed inset-0 z-0">
        <Hero />
      </div>

      {/* One viewport of space so the hero is seen before content arrives */}
      <div style={{ height: '100vh' }} aria-hidden />

      {/* Layer 1 — the white statement, pinned while the content slides over it */}
      <div className="sticky top-0 z-10">
        <StatementSection />
      </div>

      {/* Layer 2 — the case files */}
      <main id="main" className="relative z-20 bg-ink" style={{ borderRadius: '28px 28px 0 0' }}>
        <Work />
        <Experience />
        <TechStack />
        <About />
        <Record />
        <ContactFooter />
      </main>
    </MotionProvider>
  );
}
