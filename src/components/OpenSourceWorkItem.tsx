import { ArrowUpRight, Github } from 'lucide-react';
import Link from 'next/link';

interface Props { className?: string; span: string; gradientStyle: string; textStyle: string; title: string; skills: string[]; description: string; linkTo: string; idx?: number; }
export default function OpenSourceWorkItem({ title, skills, linkTo, description, idx = 0 }: Props) {
  return (
    <Link href={linkTo} target="_blank" rel="noreferrer" className="group relative flex min-h-[285px] flex-col overflow-hidden rounded-[1rem] border hairline bg-[#151012] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#2f7357] hover:bg-[#121d19] hover:shadow-[0_24px_65px_rgba(0,0,0,.28)]">
      <span className="pointer-events-none absolute -right-3 -top-6 mono text-[7.5rem] font-semibold leading-none tracking-[-.1em] text-white/[.018] transition-colors group-hover:text-[#a7f3d0]/[.035]" aria-hidden="true">{String(idx + 1).padStart(2, '0')}</span>
      <div className="relative flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-[10px] border border-[#65dda9]/10 bg-[#163126]"><Github className="h-4 w-4 text-[#65dda9]"/></span>
        <span className="mono text-[9px] text-[#697586]">Repository / {String(idx + 1).padStart(2, '0')}</span>
      </div>
      <h2 className="relative mt-9 text-xl font-semibold tracking-[-.035em] transition group-hover:text-[#a7f3d0]">{title}</h2>
      <p className="relative mt-3 flex-1 text-sm leading-6 text-[#929daa]">{description}</p>
      <div className="relative mt-6 flex items-end justify-between gap-4 border-t hairline pt-4">
        <div className="flex flex-wrap gap-1.5">{skills.slice(0,4).map(skill => <span key={skill} className="rounded-md border border-white/[.06] bg-white/[.025] px-2 py-1 mono text-[7px] text-[#7e8997]">{skill}</span>)}</div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#747f8e] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a7f3d0]"/>
      </div>
    </Link>
  );
}
