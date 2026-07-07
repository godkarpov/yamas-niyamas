type SectionHeadingProps = {
  index: string;
  title: string;
};

export default function SectionHeading({ index, title }: SectionHeadingProps) {
  return (
    <div className="mb-12 text-center md:mb-16">
      <p
        aria-hidden
        className="mb-3 text-xs uppercase tracking-[0.3em] text-muted"
      >
        {index}
      </p>
      <h2 className="font-display text-3xl font-semibold uppercase tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
