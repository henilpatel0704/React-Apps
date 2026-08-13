import Link from "next/link";

import TopNav from "../components/TopNav";

export default function About() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-zinc-100 to-slate-200 px-6 py-8 dark:from-slate-950 dark:via-zinc-950 dark:to-black">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <TopNav />
        <section className="rounded-3xl border border-white/80 bg-white/90 p-10 shadow-2xl shadow-zinc-300/30 backdrop-blur dark:border-zinc-700/70 dark:bg-zinc-950/85 dark:shadow-black/20">
          <div className="space-y-6 text-center">
            <p className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
              About Us
            </p>
            <h1 className="text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-6xl">
              We build thoughtful experiences.
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Learn more about our mission, values, and the team behind this project. We focus on clarity, polish, and strong collaboration so every release feels intentional.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50 p-6 shadow-sm shadow-zinc-200/50 dark:border-zinc-800/60 dark:bg-zinc-900/80 dark:shadow-black/20">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-100">Our Vision</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">
                Create digital products that feel modern, fast, and easy to use for every visitor.
              </p>
            </div>
            <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50 p-6 shadow-sm shadow-zinc-200/50 dark:border-zinc-800/60 dark:bg-zinc-900/80 dark:shadow-black/20">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-100">Our Values</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">
                Transparency, excellence, and design systems that help teams ship confidently.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
