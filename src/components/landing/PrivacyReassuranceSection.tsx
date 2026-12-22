import Link from "next/link";
import { PRIVACY_PROMISES, SITE_CONFIG } from "@/lib/site";

export function PrivacyReassuranceSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              Quiet by design
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.18] tracking-[-0.02em] text-charcoal sm:text-[2.35rem]">
              Built to be kept, not harvested.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
              A letter to your future self belongs only to you. We are keeping the
              service intentionally small, with no accounts, no analytics, and no
              unnecessary tracking.
            </p>
            <Link
              href={SITE_CONFIG.routes.privacy}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-sage underline decoration-sage/35 underline-offset-4 transition-colors hover:text-sage-deep hover:decoration-sage-deep"
            >
              Read our privacy notes
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="space-y-6">
            <ul className="grid gap-4 sm:grid-cols-2">
              {PRIVACY_PROMISES.map((item) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-line bg-paper/90 p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-deep"
                    >
                      <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3">
                        <path
                          d="M2.5 6.2 4.8 8.5 9.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <h3 className="text-sm font-semibold text-charcoal">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>

            <aside
              role="note"
              aria-label="Important warning about losing your private link"
              className="rounded-2xl border border-blush-border bg-blush-soft/85 p-6"
            >
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-blush-border bg-paper text-blush-ink"
                >
                  <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                    <path
                      d="M8 4.75v3.75M8 11.25h.01"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blush-ink">
                    Important
                  </p>
                  <p className="mt-1.5 font-serif text-[1.125rem] leading-relaxed text-charcoal">
                    {SITE_CONFIG.lostLinkWarning}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
