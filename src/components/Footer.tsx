"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

const EMAIL = "miruolin1@gmail.com";
const EMAIL_HREF = `mailto:${EMAIL}`;

const CONTACT_LINKS = [
  { label: "Email", href: EMAIL_HREF },
  { label: "GitHub", href: "https://github.com/miruomoo", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/miruo-lin/", external: true },
];

export function Footer() {
  const [copied, setCopied] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  async function copyEmail(event: MouseEvent<HTMLAnchorElement>) {
    if (!navigator.clipboard || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      window.location.href = EMAIL_HREF;
      return;
    }

    setCopied(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <footer className="mx-auto w-full max-w-4xl px-6 py-12">
      <nav aria-label="Contact">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          {CONTACT_LINKS.map(({ label, href, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                onClick={href === EMAIL_HREF ? copyEmail : undefined}
                className="group inline-flex min-h-11 min-w-11 items-center type-label text-fg/80 transition-colors hover:text-fg focus-visible:text-fg"
              >
                <span className="relative">
                  {label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 inset-x-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100 motion-reduce:transition-none"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p role="status" className="sr-only">
        {copied ? "Email copied!" : ""}
      </p>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-border bg-surface px-4 py-1.5 type-caption text-fg shadow-md transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${
          copied ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        Email copied!
      </div>
    </footer>
  );
}
