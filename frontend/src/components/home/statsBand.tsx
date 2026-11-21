import { usePublicStats } from "../../features/stats/hooks/usePublicStats";
import { MIN_TO_SHOW, MIN_STATS } from "../../features/stats/constants";

const formatCount = (n: number) =>
  n >= 10_000
    ? new Intl.NumberFormat("en", { notation: "compact" }).format(n)
    : n.toLocaleString("en");

export default function StatsBand() {
  const { data, isLoading, isError } = usePublicStats();
  console.log("Stats data:", data);
  console.log({ data, isLoading, isError });
  if (isError) return null; // never fall back to fake numbers

  const stats = data
    ? [
        { n: data.openJobs, l: "Open jobs" },
        { n: data.companies, l: "Companies hiring" },
        { n: data.candidates, l: "Job seekers" },
        { n: data.applications, l: "Applications sent" },
      ].filter((s) => s.n >= MIN_TO_SHOW)
    : [];

  // Hide the whole band until there are enough real numbers to show
  if (!isLoading && stats.length < MIN_STATS) return null;

  const cols =
    stats.length === 2
      ? "lg:grid-cols-2"
      : stats.length === 3
        ? "lg:grid-cols-3"
        : "lg:grid-cols-4";

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-gradient-to-br from-[var(--primary)] to-[#6e63f0] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.14),transparent_55%)]" />

          <dl
            className={`relative z-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-10 lg:gap-8 ${cols}`}
          >
            {isLoading
              ? [0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex flex-col-reverse items-center gap-2"
                  >
                    <dt className="h-3 w-20 animate-pulse rounded bg-white/30" />
                    <dd className="h-8 w-16 animate-pulse rounded bg-white/30" />
                  </div>
                ))
              : stats.map((s) => (
                  <div
                    key={s.l}
                    className="flex flex-col-reverse items-center text-center text-white"
                  >
                    <dt className="mt-1 max-w-[16ch] text-balance text-xs leading-snug opacity-85 sm:max-w-none sm:text-sm">
                      {s.l}
                    </dt>
                    <dd className="font-display text-[28px] font-extrabold leading-tight tabular-nums sm:text-[34px] lg:text-[38px]">
                      {formatCount(s.n)}
                    </dd>
                  </div>
                ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
