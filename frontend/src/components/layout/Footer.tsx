import { Link } from "react-router-dom";
import Logo from "./Logo";

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Browse jobs", href: "/jobs" },
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Get started",
    links: [
      { label: "Create account", href: "/register" },
      { label: "Sign in", href: "/login" },
      { label: "Post a job", href: "/recruiter/jobs" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--card)] pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 pb-10 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-2.5 max-w-[260px] text-[13.5px] text-[var(--text-muted)]">
              Where ambitious careers take off. Built for job seekers and the
              teams trying to reach them.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4 className="mb-4 text-[13.5px] font-bold text-[var(--text-primary)]">
                {col.title}
              </h4>
              {col.links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="mb-2.5 block text-[13.5px] text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border)] py-6 text-[13px] text-[var(--text-muted)]">
          <span>© {new Date().getFullYear()} Talvix. All rights reserved.</span>
          <span>Made for people building real careers.</span>
        </div>
      </div>
    </footer>
  );
}
