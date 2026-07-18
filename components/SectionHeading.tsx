type SectionHeadingProps = {
  title: string;
};

export default function SectionHeading({ title }: SectionHeadingProps) {
  return (
    <div className="mb-12 text-center md:mb-16">
      <h2 className="font-display text-3xl font-semibold uppercase tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
