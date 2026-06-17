import Icon from "@/components/Icon";

export default function PlaceholderArt({
  label,
  icon = "Sparkles",
  className = "",
}: {
  label: string;
  icon?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-br from-navy to-navy-light text-white ${className}`}
    >
      <Icon name={icon} size={32} className="text-orange" />
      <span className="px-4 text-center text-sm font-medium text-white/80">{label}</span>
    </div>
  );
}
