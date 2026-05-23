export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-ao-border/60 bg-ao-bg">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-ao-red/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ao-red">
              <span className="font-heading text-[10px] font-black tracking-widest text-white">AO</span>
            </div>
            <div>
              <p className="font-heading text-[11px] font-bold tracking-[0.2em] text-ao-text uppercase">
                Alpha Omega Construction Group, Inc.
              </p>
              <p className="text-[9px] tracking-[0.15em] text-ao-muted uppercase mt-0.5">
                Amman Office — Internal Portal
              </p>
            </div>
          </div>
          <p className="text-[11px] text-ao-subtle">
            &copy; {year} Alpha Omega Construction Group, Inc. &mdash; Confidential &amp; Proprietary
          </p>
        </div>
      </div>
    </footer>
  );
}
