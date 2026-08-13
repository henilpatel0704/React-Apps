import Link from "next/link";

import TopNav from "../components/TopNav";

export default function Services() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-zinc-100 to-slate-200 px-6 py-8 dark:from-slate-950 dark:via-zinc-950 dark:to-black">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <TopNav />
        <section className="rounded-[2rem] border border-white/80 bg-white/95 p-10 shadow-2xl shadow-zinc-300/25 backdrop-blur dark:border-zinc-700/80 dark:bg-zinc-950/85 dark:shadow-black/20">
          <div className="space-y-4 text-center">
            <p className="inline-flex rounded-full bg-violet-100 px-4 py-1 text-sm font-semibold uppercase tracking-[0.28em] text-violet-800 dark:bg-violet-900/25 dark:text-violet-300">
              Services
            </p>
            <h1 className="text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-6xl">
              Services designed for impact.
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Discover how we help teams ship better products with thoughtful design, clean code, and scalable strategy.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <article className="rounded-[1.75rem] border border-zinc-200/80 bg-zinc-50 p-6 shadow-sm shadow-zinc-200/40 dark:border-zinc-800/60 dark:bg-zinc-900/80 dark:shadow-black/20">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-100">Design Systems</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">Build consistent UI libraries that scale with your product.</p>
            </article>
            <article className="rounded-[1.75rem] border border-zinc-200/80 bg-zinc-50 p-6 shadow-sm shadow-zinc-200/40 dark:border-zinc-800/60 dark:bg-zinc-900/80 dark:shadow-black/20">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-100">Web Development</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">Create fast, modern experiences with React and Next.js.</p>
            </article>
            <article className="rounded-[1.75rem] border border-zinc-200/80 bg-zinc-50 p-6 shadow-sm shadow-zinc-200/40 dark:border-zinc-800/60 dark:bg-zinc-900/80 dark:shadow-black/20">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-100">Consulting</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">Align product goals, tech choices, and launch strategy with clarity.</p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
