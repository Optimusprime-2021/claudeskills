import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { providers, getProviderBySlug, getSkillsByProvider } from "@/lib/data";
import SkillCard from "@/components/SkillCard";

export function generateStaticParams() {
  return providers.map((p) => ({ slug: p.slug }));
}

export default async function ProviderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const provider = getProviderBySlug(slug);

  if (!provider) {
    notFound();
  }

  const providerSkills = getSkillsByProvider(slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/search"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-brand transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to registry
      </Link>

      <div className="flex items-center gap-5 mb-10">
        <div
          className="w-16 h-16 flex items-center justify-center rounded-2xl border border-slate-200"
          style={{ backgroundColor: `${provider.color}08` }}
        >
          <Image
            src={provider.icon}
            alt={provider.name}
            width={36}
            height={36}
            className="object-contain"
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{provider.name}</h1>
          <p className="text-sm text-slate-500">{provider.skillCount} skill{provider.skillCount !== 1 ? "s" : ""} available</p>
        </div>
      </div>

      {providerSkills.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {providerSkills.map((skill) => (
            <SkillCard key={skill.slug} skill={skill} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-lg font-medium text-slate-700">No skills yet</p>
          <p className="text-sm text-slate-400 mt-1">Check back soon for new additions.</p>
        </div>
      )}
    </div>
  );
}
