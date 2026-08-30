import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/company";
import { cn } from "@/lib/utils";

type LogoProps = {
  onLight?: boolean;
  className?: string;
};

export default function Logo({ onLight = false, className }: LogoProps) {
  return (
    <Link href="/" className={cn("group flex items-center gap-3", className)}>
      <Image
        src="/images/logo.png"
        alt={`Logo ${company.name}`}
        width={40}
        height={40}
        className="size-10 shrink-0 object-contain"
        priority
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-semibold uppercase tracking-[0.14em] text-sm",
            onLight ? "text-white" : "text-ink-950",
          )}
        >
          {company.shortName}
        </span>
        <span
          className={cn(
            "font-mono text-[10px] uppercase tracking-[0.28em] mt-1",
            onLight ? "text-ink-300" : "text-ink-500",
          )}
        >
          {company.sector}
        </span>
      </span>
    </Link>
  );
}