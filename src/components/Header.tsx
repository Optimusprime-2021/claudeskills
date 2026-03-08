"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0b5cab] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3.5">
            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center">
              <span className="text-[#0b5cab] font-bold text-lg">O</span>
            </div>
            <span className="font-semibold text-2xl text-white">
              OPT Agent Skills
            </span>
          </Link>

          <form onSubmit={handleSearch} className="hidden sm:flex items-center flex-1 max-w-lg mx-10">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skills..."
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-base text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-colors"
              />
            </div>
          </form>

          <nav className="flex items-center gap-7">
            <Link
              href="/"
              className="text-base text-white/90 hover:text-white transition-colors"
            >
              Home Page
            </Link>
            <Link
              href="/search"
              className="text-base text-white/90 hover:text-white transition-colors"
            >
              Available Services
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-white/90 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://docs.anthropic.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-white/90 hover:text-white border border-white/30 px-5 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
            >
              Help & Support
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
