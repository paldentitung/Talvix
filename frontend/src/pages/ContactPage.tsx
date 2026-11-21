import { useState } from "react";
import { Mail, Send } from "lucide-react";
import toast from "react-hot-toast";
import { useSubmitContact } from "../features/contact/hooks/useSubmitContact";

const CONTACT_EMAIL = "hello@talvix.com"; // must be a mailbox you actually read

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus-visible:ring-2 focus-visible:ring-indigo-500/20 disabled:opacity-60";
const labelClass = "mb-1.5 block text-[12.5px] font-semibold text-slate-700";

export default function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const { mutate, isPending, isError, error, reset } = useSubmitContact();

  const set =
    (key: keyof typeof EMPTY) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (isError) reset();
      setForm((f) => ({ ...f, [key]: e.target.value }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPending) return;

    mutate(form, {
      onSuccess: () => {
        setForm(EMPTY);
        toast.success("Message sent. We'll reply by email.");
      },
    });
  };

  return (
    <>
      {/* Intro */}
      <header className="relative overflow-hidden bg-slate-50 py-20 font-inter">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(circle, #cbd5e1 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -right-[100px] -top-16 z-0 h-[480px] w-[480px] bg-[radial-gradient(circle_at_60%_40%,rgba(20,184,166,0.12)_0%,transparent_65%)]" />

        <div className="relative z-[1] mx-auto max-w-[640px] px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-[7px] rounded-full border border-indigo-600/15 bg-indigo-600/[0.07] px-[13px] py-[5px] text-xs font-semibold text-indigo-600">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
            Get in touch
          </div>

          <h1 className="mb-5 font-sora text-[clamp(32px,4.2vw,48px)] font-extrabold leading-[1.12] tracking-[-0.026em] text-slate-900">
            We'd like to hear from you.
          </h1>

          <p className="mx-auto max-w-[480px] text-base leading-[1.7] text-slate-600">
            Questions about a listing, a partnership, or just want to say hello?
            Send us a note and we'll get back to you.
          </p>
        </div>
      </header>

      {/* Details + Form */}
      <section className="bg-white py-20 font-inter">
        <div className="mx-auto grid max-w-[1000px] grid-cols-1 gap-12 px-6 md:grid-cols-[0.85fr_1.15fr]">
          {/* Contact details */}
          <div className="flex flex-col gap-5">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition-colors hover:border-indigo-200 hover:bg-indigo-50/50"
            >
              <div
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-indigo-600/10 text-indigo-600"
              >
                <Mail size={16} />
              </div>
              <div className="min-w-0">
                <div className="text-[11.5px] font-medium text-slate-400">
                  Email
                </div>
                <div className="break-words text-[14px] font-semibold text-slate-900">
                  {CONTACT_EMAIL}
                </div>
              </div>
            </a>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="relative rounded-2xl border border-slate-200 bg-slate-50 p-7"
          >
            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Jane Doe"
                  value={form.name}
                  onChange={set("name")}
                  disabled={isPending}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  maxLength={120}
                  autoComplete="email"
                  placeholder="jane@company.com"
                  value={form.email}
                  onChange={set("email")}
                  disabled={isPending}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="subject" className={labelClass}>
                Subject
              </label>
              <input
                id="subject"
                type="text"
                required
                maxLength={120}
                placeholder="How can we help?"
                value={form.subject}
                onChange={set("subject")}
                disabled={isPending}
                className={inputClass}
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className={labelClass}>
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                required
                minLength={10}
                maxLength={2000}
                placeholder="Tell us a bit more..."
                value={form.message}
                onChange={set("message")}
                disabled={isPending}
                className={`${inputClass} resize-none`}
              />
              <div className="mt-1 text-right text-[11.5px] text-slate-400">
                {form.message.length}/2000
              </div>
            </div>

            {/* Honeypot: invisible to people, bots tend to fill it in */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={set("website")}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <button
              type="submit"
              disabled={isPending}
              className="flex items-center justify-center gap-1.5 rounded-[11px] bg-indigo-600 px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_2px_8px_rgba(79,70,229,0.3)] transition-all hover:-translate-y-px hover:bg-indigo-700 hover:shadow-[0_4px_16px_rgba(79,70,229,0.4)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <Send size={13} />
              {isPending ? "Sending..." : "Send message"}
            </button>

            {isError && (
              <p role="alert" className="mt-4 text-sm font-medium text-red-600">
                {(error as Error)?.message ||
                  `Something went wrong. Please try again or email ${CONTACT_EMAIL}.`}
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
