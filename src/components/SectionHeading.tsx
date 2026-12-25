/** Numbered section header: "01 / Experience" above a serif title. */
export default function SectionHeading({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="eyebrow mb-4 flex items-center gap-3">
        <span className="text-accent">{index}</span>
        <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
        {label}
      </p>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05]">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-base sm:text-lg text-fg-muted max-w-2xl leading-relaxed">{intro}</p>
      )}
    </div>
  );
}
