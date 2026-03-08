import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Skill } from "@/lib/data";

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <Link
      href={`/skills/${skill.slug}`}
      className="group relative bg-white border border-slate-200 rounded-2xl p-6 hover:border-brand/30 hover:shadow-xl hover:shadow-brand/5 transition-all flex flex-col justify-between"
    >
      {/* Color accent bar */}
      <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-brand via-accent to-accent-warm rounded-b opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center flex-shrink-0">
            <span className="text-brand font-bold text-sm">{skill.name.charAt(0)}</span>
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-slate-900 group-hover:text-brand transition-colors">
              {skill.name}
            </h3>
            <p className="text-xs text-slate-400">{skill.providerSlug}</p>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-brand transition-colors flex-shrink-0 mt-1" />
        </div>
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-2">
          {skill.description}
        </p>
      </div>

      <div className="flex items-center gap-1.5 mt-4 flex-wrap">
        {skill.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="text-[10px] font-medium px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full uppercase tracking-wider"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
