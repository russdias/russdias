import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="frame pad flex flex-col gap-3 py-8 text-[0.9375rem] text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Russell Dias, Amsterdam</p>
      <nav className="flex gap-6" aria-label="Footer navigation">
        <Link
          className="py-2 transition-colors hover:text-ink"
          href="https://github.com/russelldias98"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </Link>
        <Link
          className="py-2 transition-colors hover:text-ink"
          href="/open-source"
        >
          Open source
        </Link>
        <Link
          className="py-2 transition-colors hover:text-ink"
          href="mailto:russ.dias@icloud.com"
        >
          Email
        </Link>
      </nav>
    </footer>
  );
}
