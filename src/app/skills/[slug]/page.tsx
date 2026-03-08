import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Terminal } from "lucide-react";
import { skills, getSkillBySlug, getSkillsByProvider, getProviderBySlug } from "@/lib/data";
import CopyButton from "@/components/CopyButton";

export function generateStaticParams() {
  return skills.map((skill) => ({ slug: skill.slug }));
}

export default async function SkillDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);

  if (!skill) {
    notFound();
  }

  const provider = getProviderBySlug(skill.providerSlug);
  const moreFromProvider = getSkillsByProvider(skill.providerSlug)
    .filter((s) => s.slug !== skill.slug)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back link */}
      <Link
        href="/search"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-brand transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to registry
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Header */}
          <div className="flex items-start gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center flex-shrink-0">
              <span className="text-brand font-bold text-xl">{skill.name.charAt(0)}</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{skill.name}</h1>
              <p className="text-slate-500 mt-1">{skill.description}</p>
            </div>
          </div>

          {/* Install Command — terminal style */}
          <div className="terminal-box mb-8">
            <div className="px-5 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-emerald-400 text-sm font-mono flex-shrink-0">$</span>
                <code className="text-sm text-slate-200 font-mono truncate">
                  {skill.installCommand}
                </code>
              </div>
              <CopyButton text={skill.installCommand} />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mb-10">
            <a
              href={skill.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-brand-dark transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              View on GitHub
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={skill.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              Download ZIP
            </a>
          </div>

          {/* Long Description */}
          {skill.longDescription && (
            <div className="border-t border-slate-200 pt-8">
              <h2 className="text-lg font-semibold text-slate-900 mb-5">About this skill</h2>
              <div className="space-y-4">
                {skill.longDescription.split("\n\n").map((paragraph, i) => {
                  if (paragraph.startsWith("## ")) {
                    return (
                      <h3 key={i} className="text-base font-semibold text-slate-800 mt-6 mb-2">
                        {paragraph.replace("## ", "")}
                      </h3>
                    );
                  }
                  if (paragraph.startsWith("- **") || paragraph.startsWith("- ")) {
                    const items = paragraph.split("\n");
                    return (
                      <ul key={i} className="space-y-1.5">
                        {items.map((item, j) => (
                          <li key={j} className="text-sm text-slate-500 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand mt-1.5 flex-shrink-0" />
                            {item.replace(/^- /, "")}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={i} className="text-sm text-slate-500 leading-relaxed">
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="mt-8 flex items-center gap-2 flex-wrap">
            {skill.tags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${tag}`}
                className="text-xs font-medium px-3 py-1 bg-slate-100 text-slate-500 rounded-full hover:bg-brand-light hover:text-brand transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Quick info card */}
          <div className="bg-surface rounded-2xl p-6 border border-slate-200">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Details</h3>
            <dl className="space-y-3">
              <div className="flex justify-between">
                <dt className="text-sm text-slate-400">Provider</dt>
                <dd className="text-sm font-medium text-slate-700">{provider?.name || skill.providerSlug}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-slate-400">Tags</dt>
                <dd className="text-sm font-medium text-slate-700">{skill.tags.length}</dd>
              </div>
            </dl>
          </div>

          {/* Install sidebar */}
          <div className="bg-slate-900 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Quick Install</h3>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Run in your project directory:
            </p>
            <div className="bg-slate-800 rounded-lg p-3">
              <code className="text-xs text-emerald-300 font-mono break-all">
                {skill.installCommand}
              </code>
            </div>
          </div>

          {/* More from provider */}
          {provider && moreFromProvider.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                More from {provider.name}
              </h3>
              <div className="space-y-2">
                {moreFromProvider.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/skills/${s.slug}`}
                    className="group block bg-white border border-slate-200 rounded-xl p-4 hover:border-brand/30 hover:shadow-sm transition-all"
                  >
                    <h4 className="font-medium text-sm text-slate-900 group-hover:text-brand transition-colors">{s.name}</h4>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {s.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
