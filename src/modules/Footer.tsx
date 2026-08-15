import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const links = [
  { label: 'GitHub', href: 'https://github.com/russelldias98', external: true },
  { label: 'Open source', href: '/open-source', external: false },
  { label: 'Email', href: 'mailto:russ.dias@icloud.com', external: true },
];

export default function Footer() {
  return (
    <footer className="border-t hairline py-8 sm:py-10">
      <div className="site-width grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 text-sm font-semibold text-white">
            <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-white text-[8px] font-bold text-[#0b0d11]">RD</span>
            Russell Dias
          </Link>
          <p className="mt-3 max-w-sm text-xs leading-5 text-[#6f7a88]">Product engineering across growth, infrastructure, and developer experience.</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Footer navigation">
          {links.map(link => <Link key={link.label} className="group inline-flex items-center gap-1.5 text-xs text-[#7f8997] transition hover:text-white" href={link.href} target={link.external && link.href.startsWith('http') ? '_blank' : undefined} rel={link.external && link.href.startsWith('http') ? 'noreferrer' : undefined}>{link.label}{link.external && <ArrowUpRight className="h-3 w-3 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>}</Link>)}
        </nav>
      </div>
      <div className="site-width mt-8 flex flex-col gap-2 border-t border-white/[.06] pt-5 mono text-[8px] uppercase tracking-[.08em] text-[#584f53] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Russell Dias</p>
        <p>Amsterdam · Netherlands</p>
      </div>
    </footer>
  );
}
