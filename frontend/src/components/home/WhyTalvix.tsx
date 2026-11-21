import {
  MousePointerClick,
  ListChecks,
  Building2,
  type LucideIcon,
} from "lucide-react";
import SectionHead from "../ui/SectionHead";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  body: string;
  color: string;
}

function FeatureCard({ icon: Icon, title, body, color }: FeatureCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg)] p-5 shadow-[var(--shadow-sm)] transition-all hover:border-[#d8dcf0] hover:shadow-[var(--shadow-md)] sm:p-7">
      <div
        aria-hidden
        className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
        style={{ backgroundColor: color }}
      >
        <Icon size={20} />
      </div>
      <div>
        <h3 className="text-[16.5px] font-bold text-[var(--text-primary)]">
          {title}
        </h3>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
          {body}
        </p>
      </div>
    </article>
  );
}

const FEATURES: FeatureCardProps[] = [
  {
    icon: MousePointerClick,
    title: "Apply in a few clicks",
    body: "Keep your profile in one place and apply to roles without retyping the same details every time.",
    color: "#4f46e5",
  },
  {
    icon: ListChecks,
    title: "Track every application",
    body: "See where each application stands instead of waiting in silence.",
    color: "#14b8a6",
  },
  {
    icon: Building2,
    title: "Hear from real hiring teams",
    body: "Roles are posted directly by recruiters, so you know who is on the other side.",
    color: "#d97706",
  },
];

export default function WhyTalvix() {
  return (
    <section className="bg-[var(--card)] py-12 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead
          kicker="Why Talvix"
          title="Built to make job hunting less of a black hole"
          align="center"
        />

        <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {FEATURES.map((f) => (
            <li
              key={f.title}
              className="w-[85%] shrink-0 snap-center sm:w-[60%] lg:w-auto lg:shrink"
            >
              <FeatureCard {...f} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
