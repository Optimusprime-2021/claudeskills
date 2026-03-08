import Link from "next/link";
import Image from "next/image";
import { Provider } from "@/lib/data";

export default function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <Link
      href={`/provider/${provider.slug}`}
      className="group flex flex-col items-center gap-2 bg-white border border-slate-200 rounded-xl py-5 px-3 hover:border-brand/30 hover:shadow-md transition-all text-center"
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${provider.color}10` }}
      >
        <Image
          src={provider.icon}
          alt={provider.name}
          width={24}
          height={24}
          className="w-6 h-6 object-contain"
        />
      </div>
      <span className="text-xs font-semibold text-slate-700 group-hover:text-brand transition-colors">
        {provider.name}
      </span>
      <span className="text-[10px] text-slate-400">{provider.skillCount} skills</span>
    </Link>
  );
}
