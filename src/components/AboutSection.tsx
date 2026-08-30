import Image from "next/image";
import { Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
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
    <section className="bg-white py-20 md:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className={cn(reverse && "lg:order-2")}>
          <SectionHeading eyebrow={eyebrow} title={title} highlight={highlight} />
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-base leading-relaxed text-ink-500 md:text-lg">
              {paragraph}
            </p>
          ))}
          {bullets && (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm font-medium text-ink-800">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-sm bg-accent/10">
                    <Check size={13} className="text-accent" strokeWidth={3} />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          )}
          {children && <div className="mt-9">{children}</div>}
        </div>

        <div className={cn("relative", reverse && "lg:order-1")}>
          <div className="absolute -left-4 -top-4 hidden h-24 w-24 border-l-2 border-t-2 border-accent md:block" aria-hidden="true" />
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 border-b-2 border-r-2 border-accent md:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}