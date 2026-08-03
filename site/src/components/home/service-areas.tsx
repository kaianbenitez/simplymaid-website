const AREAS = [
  "Tulsa",
  "Bartlesville",
  "Owasso",
  "Skiatook",
  "Collinsville",
  "Barnsdall",
  "Copan",
  "Dewey",
  "Nowata",
  "Ochelata",
  "Oologah",
  "Ramona",
];

export function ServiceAreas() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 text-center lg:py-20">
      <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
        Our Cleaning Service Areas
      </p>
      <h2 className="mt-3 font-display text-3xl text-ink">
        Proudly serving Metro Tulsa &amp; Bartlesville
      </h2>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {AREAS.map((area) => (
          <span
            key={area}
            className="rounded-full border border-slate/25 bg-white px-4 py-2 text-sm font-medium text-ink/80"
          >
            {area}
          </span>
        ))}
      </div>
    </section>
  );
}
