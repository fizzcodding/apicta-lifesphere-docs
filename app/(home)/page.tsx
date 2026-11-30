import Link from 'next/link';

const cards = [
  {
    num: '01',
    title: 'Our Innovation',
    desc: 'Six engineered breakthroughs united under one offline-first Shared Care State.',
    href: '/docs/innovation',
  },
  {
    num: '02',
    title: 'Five Subsystems',
    desc: 'Vital32 3-layer PCB, SphereAI, HollowRover + CES, EntryGuard, and HollowCore.',
    href: '/docs/subsystems',
  },
  {
    num: '03',
    title: 'Business & Global Scale',
    desc: 'Modular Bangladesh-first packages, ethical safety rules, and Asia-Pacific rollout.',
    href: '/docs/business',
  },
  {
    num: '04',
    title: 'Case Study & Validation',
    desc: 'Deterministic CUSUM fever math, honest prototype boundaries, and test roadmap.',
    href: '/docs/case-study',
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-16">
      <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#2F7A96]">
        APICTA 2026 · Team Fälschen · Bangladesh
      </p>
      <h1 className="font-serif mb-4 max-w-2xl text-4xl font-normal tracking-tight text-[#1E2A5E] dark:text-white sm:text-6xl">
        Monitoring Is Not <span className="font-bold">Help.</span>
      </h1>
      <div className="mb-6 h-1 w-24 bg-[#2F7A96]" />
      <p className="mb-8 max-w-2xl text-base leading-relaxed text-[#4C5B7A] dark:text-slate-300 sm:text-lg">
        LifeSphere is a closed-loop, offline-first home-care ecosystem uniting wearable biosensing,
        contextual voice AI, local coordination, and physical robotic assistance.
      </p>
      <div className="mb-14 flex flex-wrap items-center gap-3">
        <Link
          href="/docs/innovation"
          className="rounded-md bg-[#1E2A5E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2B3A7A]"
        >
          Explore Our Innovation
        </Link>
        <Link
          href="/docs"
          className="rounded-md border border-[#2F7A96] bg-white/75 px-5 py-2.5 text-sm font-semibold text-[#1E2A5E] backdrop-blur transition hover:bg-[#E3F2F7] dark:bg-slate-900/60 dark:text-white"
        >
          Full Documentation
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group rounded-lg border border-[#D4E1F0] bg-white/85 p-6 backdrop-blur-sm transition hover:border-[#2F7A96] hover:shadow-sm dark:border-slate-700 dark:bg-slate-900/75"
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center bg-[#1E2A5E] text-sm font-bold text-white">
                {c.num}
              </span>
              <h2 className="font-serif text-xl font-bold text-[#1E2A5E] group-hover:text-[#2F7A96] dark:text-white">
                {c.title}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4C5B7A] dark:text-slate-300">{c.desc}</p>
          </Link>
        ))}
      </div>
      <p className="font-serif mt-12 text-center text-base font-bold italic text-[#1E2A5E] underline decoration-[#2F7A96] underline-offset-4 dark:text-sky-200">
        One ecosystem. Five specialized parts. A coordinated response.
      </p>
    </main>
  );
}
