export default function SectionHeading({ index, kicker, title, note }) {
  return (
    <header className="mb-12 max-w-3xl md:mb-16">
      <p className="hud-label mb-4 flex items-center gap-3">
        <span className="text-accent">// {index}</span>
        <span className="h-px w-10 bg-line" />
        {kicker}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-bone sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {note && <p className="mt-4 text-base leading-relaxed text-smoke md:text-lg">{note}</p>}
    </header>
  );
}