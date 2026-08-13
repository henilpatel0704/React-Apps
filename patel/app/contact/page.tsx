import Link from "next/link";

import TopNav from "../components/TopNav";

export default function Contact() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-zinc-100 via-white to-slate-100 px-6 py-8 dark:from-zinc-950 dark:via-zinc-900 dark:to-black">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <TopNav />
        <section className="rounded-[2rem] border border-white/80 bg-white/95 p-10 shadow-2xl shadow-zinc-300/25 backdrop-blur dark:border-zinc-700/80 dark:bg-zinc-950/85 dark:shadow-black/20">
          <div className="space-y-4 text-center">
            <p className="inline-flex rounded-full bg-sky-100 px-4 py-1 text-sm font-semibold uppercase tracking-[0.28em] text-sky-800 dark:bg-sky-900/25 dark:text-sky-300">
              Send a message
            </p>
            <h1 className="text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-6xl">
              Let’s connect.
            </h1>
            <p className="mx-auto max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Get in touch for support, feedback, or collaboration. We’re here to help and respond quickly with thoughtful guidance.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-[1.75rem] bg-slate-50 p-6 shadow-sm shadow-zinc-200/40 dark:bg-zinc-900 dark:shadow-black/20">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-100">Email</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">hello@example.com</p>
            </div>
            <div className="rounded-[1.75rem] bg-slate-50 p-6 shadow-sm shadow-zinc-200/40 dark:bg-zinc-900 dark:shadow-black/20">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-100">Office</h2>
              <p className="mt-3 text-zinc-600 dark:text-zinc-400">Remote-first team with global availability.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
