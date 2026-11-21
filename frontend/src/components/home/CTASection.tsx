import Button from "../ui/Button";

export default function CTASection() {
  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative flex flex-col gap-6 overflow-hidden rounded-[var(--radius-xl)] bg-[var(--text-primary)] px-5 py-8 sm:px-8 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:p-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-[240px] w-[240px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.25),transparent_70%)] sm:-right-20 sm:-top-28 sm:h-[340px] sm:w-[340px]" />

          <div className="relative z-10">
            <h2 className="max-w-[420px] text-balance font-display text-[22px] font-extrabold leading-snug text-white sm:text-[26px] lg:text-[28px]">
              Ready to find your next role — or your next hire?
            </h2>
            <p className="mt-2 max-w-[460px] text-sm text-[#cbd5e1] sm:text-[14.5px]">
              Create a free account to start applying, or post your first job in
              minutes.
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-3 sm:flex-row [&>*]:w-full [&>*]:justify-center sm:[&>*]:w-auto">
            <Button href="/register" variant="accent">
              Create free account
            </Button>
            <Button href="/recruiter/jobs" variant="white">
              Post a job
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
