import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent",
            align === "center" && "justify-center",
          )}
        >
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-4 text-3xl font-bold uppercase leading-[1.06] tracking-tight md:text-4xl lg:text-5xl",
          dark ? "text-white" : "text-ink-950",
        )}
      >
        {title}
        {highlight && (
          <span className={dark ? "text-accent-200" : "text-accent"}>
            {highlight}
          </span>
        )}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed md:text-lg",
            dark ? "text-ink-200" : "text-ink-500",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}