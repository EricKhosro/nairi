const links = [
  { label: "Heritage", href: "#heritage" },
  { label: "The Wine", href: "#wine" },
  { label: "Vineyard", href: "#vineyard" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          className="display text-lg tracking-tight text-fg"
          aria-label="NAIRÍ — home"
        >
          NAIRÍ
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-muted transition-colors hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#reserve"
          className="rounded-full border border-line px-4 py-2 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
        >
          Reserve
        </a>
      </nav>
    </header>
  );
}
