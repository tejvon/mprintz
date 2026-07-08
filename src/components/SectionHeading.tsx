export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  titleColors,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  titleColors?: { text: string; color: string }[];
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-orange">
          {eyebrow}
        </div>
      )}
      <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
        {titleColors ? (
          titleColors.map((segment, idx) => (
            <span key={idx} className={segment.color}>
              {segment.text}
            </span>
          ))
        ) : (
          title
        )}
      </h2>
      {subtitle && <p className="mt-3 text-muted">{subtitle}</p>}
    </div>
  );
}
