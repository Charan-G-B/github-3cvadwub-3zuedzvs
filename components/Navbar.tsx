"use client";

import Link from "next/link";
import { useTheme } from "next-themes";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-gray-100 dark:bg-gray-800 shadow">
      {/* Centered navigation links */}
      <div className="flex-1 flex justify-center space-x-8">
        <Link href="/" className="text-lg font-medium hover:text-blue-600 dark:hover:text-blue-400">
          Home
        </Link>
        <Link href="/projects" className="text-lg font-medium hover:text-blue-600 dark:hover:text-blue-400">
          Projects
        </Link>
        <Link href="/about" className="text-lg font-medium hover:text-blue-600 dark:hover:text-blue-400">
          About
        </Link>
      </div>

      {/* Dark mode toggle on right */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="ml-auto px-3 py-1 border rounded hover:bg-gray-200 dark:hover:bg-gray-700"
      >
        {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
      </button>
    </nav>
  );
}
