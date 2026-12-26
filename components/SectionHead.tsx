export default function SectionHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-8 flex items-center gap-4 md:gap-6">
      <span aria-hidden="true" className="bg-primary px-3 py-2 font-display text-xl text-primary-foreground">
        {n}
      </span>
      <h2 className="font-display text-4xl md:text-6xl">{title}</h2>
      <div className="h-0.5 flex-1 bg-foreground" />
    </div>
  );
}
