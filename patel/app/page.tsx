import Footer from "@/component/Footer";
import Header from "@/component/Header";
import Profile from "@/component/Profile";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <Header />

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Welcome to Patel Studio
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          
        </p>
        <Profile />
      </main>

      <Footer />
    </div>
  );
}
