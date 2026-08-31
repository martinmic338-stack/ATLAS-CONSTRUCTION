import Image from "next/image";
import { Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { company } from "@/lib/company";
import { cn } from "@/lib/utils";

type AboutSectionProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  bullets?: string[];
  children?: React.ReactNode;
  reverse?: boolean;
};

export default function AboutSection({
  eyebrow,
  title,
  highlight,
  paragraphs,
  image,
  imageAlt,
  bullets,
  children,
  reverse = false,
}: AboutSectionProps) {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={cn(reverse && "lg:order-2")}>
          <SectionHeading eyebrow={eyebrow} title={title} highlight={highlight} />
          {paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-6 text-base leading-relaxed text-ink-500 first-of-type:mt-5 md:text-lg"
            >
              {paragraph}
            </p>
          ))}
          {bullets && (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm font-medium text-ink-800"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center bg-accent/12">
                    <Check size={13} className="text-accent" strokeWidth={3} />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          )}
          {children && <div className="mt-10">{children}</div>}
        </div>

        <div className={cn("relative", reverse && "lg:order-1")}>
          <div
            className="absolute -top-5 left-0 h-px w-24 bg-accent"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div
            className="absolute -bottom-6 left-6 flex items-center gap-x-5 border border-ink-100 bg-white px-6 py-4 shadow-xl shadow-ink-950/5"
          >
            <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink-950">
              {company.city}
            </span>
            <span className="h-8 w-px bg-ink-100" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-ink-500">
              {company.province}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
