import Link from 'next/link';

export default function Footer() {
  return <footer className="border-t hairline py-7"><div className="site-width flex flex-col gap-4 text-xs text-[#747f8e] sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Russell Dias</p><div className="flex gap-5"><Link className="hover:text-white" href="https://github.com/russelldias98" target="_blank">GitHub</Link><Link className="hover:text-white" href="/open-source">Open source</Link><Link className="hover:text-white" href="mailto:russ.dias@icloud.com">Email</Link></div></div></footer>;
}
