export default function Profile() {
  return (
    <section className="mt-10 w-full max-w-3xl rounded-3xl border border-zinc-200 bg-white/90 p-8 shadow-sm shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <img
          src="https://react.dev/images/docs/scientists/MK3eW3Am.jpg"
          alt="Profile photo"
          className="h-40 w-40 rounded-full object-cover ring-2 ring-zinc-200 dark:ring-zinc-700"
        />
        <div className="text-left">
          <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">Profile</h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            This profile section uses the photo from the current component folder and appears on the home page.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>• UI designer & developer</li>
            <li>• Building responsive React experiences</li>
            <li>• Passionate about clean layouts and accessible interfaces</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
