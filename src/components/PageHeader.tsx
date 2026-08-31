import Image from "next/image";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  image?: string;
};

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  image = "/images/hero-2.jpg",
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink-950 pt-32 pb-20 md:pt-40 md:pb-28">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        priority
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/40" />

      <div className="container-site relative">
        <p
          className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-accent-200"
          style={{ animation: "fade-up 700ms ease-out both" }}
        >
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1
          className="mt-5 max-w-3xl text-4xl font-bold uppercase leading-[1.03] tracking-tight text-white md:text-5xl lg:text-6xl"
          style={{ animation: "fade-up 700ms 120ms ease-out both" }}
        >
          {title}
          {highlight && <span className="text-accent-200">{highlight}</span>}
        </h1>
        {description && (
          <p
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 md:text-lg"
            style={{ animation: "fade-up 700ms 240ms ease-out both" }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}