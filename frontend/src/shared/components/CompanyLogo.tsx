import { assetUrl } from "../utils/assetUrl";

const COLORS = [
  "#4f46e5",
  "#0891b2",
  "#c026d3",
  "#ea580c",
  "#16a34a",
  "#dc2626",
  "#2563eb",
];

function colorForName(name: string) {
  const hash = name.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return COLORS[hash % COLORS.length];
}

interface CompanyLogoProps {
  name: string;
  logo?: string | null;
  size?: number;
  className?: string;
}

export default function CompanyLogo({
  name,
  logo,
  size = 46,
  className = "",
}: CompanyLogoProps) {
  const src = assetUrl(logo);
  const radius = Math.round(size * 0.22);

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        loading="lazy"
        width={size}
        height={size}
        style={{ borderRadius: radius }}
        className={`shrink-0 object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center font-sora font-bold text-white ${className}`}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: colorForName(name),
        fontSize: size * 0.36,
      }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
