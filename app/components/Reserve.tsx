// RESERVE — footer / CTA. Static; no animation needed (great place for SEO copy).

export default function Reserve() {
  return (
    <footer
      id="reserve"
      className="border-t border-line bg-bg px-6 py-24 md:px-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="eyebrow">Limited release · 6,000 bottles</p>
          <h2 className="display max-w-3xl text-5xl text-fg md:text-7xl">
            Reserve the
            <br />
            2021 vintage<span className="text-accent">.</span>
          </h2>
          <a
            href="mailto:cellar@nairi.wine"
            className="mt-2 w-fit rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            cellar@nairi.wine
          </a>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center">
          <span>© 2026 NAIRÍ Wine — Vayots Dzor · Yerevan</span>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-fg">
              Instagram
            </a>
            <a href="#" className="transition-colors hover:text-fg">
              Stockists
            </a>
            <a href="#" className="transition-colors hover:text-fg">
              Press
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
