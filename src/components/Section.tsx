export function SectionHeading({
  index,
  title,
  lead,
}: {
  index: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-baseline gap-4">
        <span
          aria-hidden="true"
          className="text-sm font-bold text-terracotta"
        >
          {index}
        </span>
        <h2 className="text-3xl font-extrabold md:text-5xl">{title}</h2>
      </div>
      {lead ? (
        <p className="mt-4 max-w-xl text-base text-ink-soft md:text-lg">{lead}</p>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className = '',
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${className}`}>
      <div className="container-grid grid-12">{children}</div>
    </section>
  );
}
