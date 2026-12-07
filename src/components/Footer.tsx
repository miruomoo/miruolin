const CONTACT_LINKS = [
  { label: "Email", href: "mailto:miruolin1@gmail.com" },
  { label: "GitHub", href: "https://github.com/miruomoo", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/miruo-lin/", external: true },
];

export function Footer() {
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
                className="inline-flex min-h-11 min-w-11 items-center type-label text-fg/80 underline decoration-fg/35 underline-offset-4 transition-colors hover:text-fg hover:decoration-current focus-visible:decoration-current"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
