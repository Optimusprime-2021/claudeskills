import Link from "next/link";
import { ArrowRight, Zap, Search } from "lucide-react";
import { providers, getFeaturedSkills, skills } from "@/lib/data";
import ProviderCard from "@/components/ProviderCard";
import SkillCard from "@/components/SkillCard";

export default function Home() {
  const featured = getFeaturedSkills();

  return (
    <div>
      {/* Hero Section — compact */}
      <section className="hero-mesh">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-brand-light text-brand text-xs font-medium px-3 py-1 rounded-full mb-4">
              <Zap className="w-3 h-3" />
              {skills.length} skills available
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Supercharge your
              <span className="text-brand"> AI coding agents</span>
            </h1>
            <p className="mt-3 text-base text-slate-500 leading-relaxed max-w-xl mx-auto">
              Install pre-built skills into Claude Code, Copilot, and other agents with a single command.
            </p>
            <div className="mt-6 max-w-md mx-auto">
              <Link
                href="/search"
                className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm hover:shadow-md hover:border-slate-300 transition-all"
              >
                <Search className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-400">Search skills by name, tag, or provider...</span>
                <span className="ml-auto text-xs font-medium text-white bg-[#0b5cab] px-3 py-1 rounded-lg">Go</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Providers */}
      <section className="bg-surface py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-slate-900">Most Used Skils</h2>
            <Link href="/search" className="text-xs text-brand font-medium hover:underline">
              View all &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {providers.map((provider) => (
              <ProviderCard key={provider.slug} provider={provider} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Skills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-900">Featured Skills</h2>
          <Link href="/search" className="text-xs text-brand font-medium hover:underline">
            See all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {featured.map((skill) => (
            <SkillCard key={skill.slug} skill={skill} />
          ))}
        </div>
      </section>

      {/* All Skills */}
      <section className="bg-surface py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-slate-900 mb-5">All Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {skills.map((skill) => (
              <Link
                key={skill.slug}
                href={`/skills/${skill.slug}`}
                className="group flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3 hover:border-brand/30 hover:shadow-sm transition-all"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center flex-shrink-0">
                  <span className="text-brand font-bold text-xs">{skill.name.charAt(0)}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-900 group-hover:text-brand transition-colors truncate">{skill.name}</h3>
                  <p className="text-xs text-slate-400 truncate">{skill.description}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-brand transition-colors flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — compact */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative bg-slate-900 rounded-2xl px-8 py-10 overflow-hidden text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-brand/20 via-transparent to-accent/10 pointer-events-none" />
          <div className="relative max-w-md mx-auto">
            <h2 className="text-xl font-bold text-white mb-2">Build &amp; share your own skills</h2>
            <p className="text-sm text-slate-400 mb-5">
              Package your expertise as reusable agent skills and publish to the OPT registry.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white text-slate-900 px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-100 transition-colors"
            >
              Submit a skill
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
