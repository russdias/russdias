import React from 'react';
interface Props { skill: { title: string; icon: React.ReactNode }; idx: number; }
export default function SkillItem({ skill: { icon, title } }: Props) {
  return <div className="flex items-center gap-1.5 border ink-line bg-[#f8f5ed] px-3 py-2 text-[11px] font-extrabold uppercase tracking-[.04em] transition hover:border-[#1647ff] hover:text-[#1647ff]"><span className="[&>svg]:mr-0">{icon}</span>{title}</div>;
}
