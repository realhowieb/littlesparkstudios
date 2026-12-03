type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: React.ReactNode;
  tone?: "cream" | "ivory";
  children: React.ReactNode;
};

export default function Section({ id, eyebrow, title, intro, tone = "cream", children }: Props) {
  return (
    <section id={id} className={tone === "ivory" ? "bg-ivory" : "bg-cream"}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        {(eyebrow || title) && (
          <div className="mb-10 max-w-2xl">
            {eyebrow && (
              <p className="font-display text-sm font-semibold uppercase tracking-widest text-sunflower-dark">
                {eyebrow}
              </p>
            )}
            {title && <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>}
            {intro && <div className="mt-3 text-lg text-muted">{intro}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
