import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="frame flex min-h-screen flex-col justify-center py-24">
      <div className="flex items-center gap-4 border-t border-rule pt-4">
        <span className="font-mono text-[11px] tracking-[0.14em] text-signal">404</span>
        <span className="meta">Not found</span>
      </div>
      <h1
        className="mt-12 max-w-4xl text-balance font-black tracking-[-0.05em] text-paper"
        style={{ fontSize: 'clamp(44px, 8vw, 120px)', lineHeight: 0.92 }}
      >
        This route returns nothing<span className="text-signal">.</span>
      </h1>
      <p className="mt-8 max-w-md text-lg leading-relaxed text-paper-dim">
        The page you asked for does not exist, and no amount of retrying will change that. The portfolio
        is one page away.
      </p>
      <div className="mt-10">
        <Link href="/" className="btn btn-signal">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
