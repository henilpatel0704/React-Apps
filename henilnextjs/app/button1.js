"use client";

import { useState } from "react";
import App from "./App";

export default function Button() {
  const [showApp, setShowApp] = useState(false);

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={() => setShowApp(true)}
        className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
      >
        Run App.js
      </button>

      {showApp && <App />}
    </div>
  );
}
