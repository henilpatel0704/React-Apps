import Link from "next/link";

const navLinkClass =
  "inline-flex items-center justify-center rounded-full border border-transparent bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 transition duration-200 hover:border-zinc-300 hover:bg-zinc-200 hover:text-zinc-950 active:scale-95 active:bg-zinc-300 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:active:bg-zinc-700";

export default function TopNav() {
  return (
    <nav className="mb-8 flex flex-wrap items-center justify-center gap-3 rounded-full bg-white/90 px-4 py-3 shadow-sm shadow-zinc-300/30 backdrop-blur dark:bg-zinc-950/80 dark:shadow-black/20">
      <Link href="/" className={navLinkClass}>
        Home
      </Link>
      <Link href="/about" className={navLinkClass}>
        About
      </Link>
      <Link href="/services" className={navLinkClass}>
        Services
      </Link>
      <Link href="/blog" className={navLinkClass}>
        Blog
      </Link>
      <Link href="/my-blog" className={navLinkClass}>
        Calculator
      </Link>
      <Link href="/contact" className={navLinkClass}>
        Contact
      </Link>
    </nav>
  );
}
