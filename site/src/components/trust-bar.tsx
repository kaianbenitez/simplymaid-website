const TRUST_POINTS = [
  "Trusted by Bartlesville and Metro Tulsa homeowners",
  "Known for punctual, reliable service",
  "Praised for eco-friendly, family-safe products",
  "Recognized for outstanding customer satisfaction",
];

export function TrustBar() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {TRUST_POINTS.map((point) => (
        <li key={point} className="flex items-start gap-3">
          <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-fresh" />
          <span className="text-sm text-ink/80">{point}</span>
        </li>
      ))}
    </ul>
  );
}
