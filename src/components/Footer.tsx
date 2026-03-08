import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 bg-black rounded flex items-center justify-center">
              <span className="text-white font-bold text-[9px]">O</span>
            </div>
            <span className="font-medium text-[11px] text-gray-700">OPT Agent Skills</span>
          </div>
          <div className="flex gap-8">
            <div className="flex gap-4">
              <Link href="/search" className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors">Browse</Link>
              <Link href="/search?q=featured" className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors">Featured</Link>
              <a href="https://docs.anthropic.com" className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors">Docs</a>
              <a href="#" className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors">API</a>
              <a href="https://github.com" className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors">GitHub</a>
              <a href="#" className="text-[11px] text-gray-400 hover:text-gray-700 transition-colors">Bitbucket</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-4 pt-3 text-[10px] text-gray-300">
          &copy; {new Date().getFullYear()} OPT Agent Skills Library. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
