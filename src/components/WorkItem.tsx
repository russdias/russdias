'use client';

import { Activity, Bell, Check, Database, KeyRound, Server, ShieldCheck, User } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

interface Props {
  company: string;
  title: string;
  context: string;
  contribution: string;
  considerations: string[];
  stack: string[];
  diagram: 'permissions' | 'events' | 'provisioning' | 'limits';
  idx: number;
}

const tones = [
  { accent: '#37c38f', rgb: '55, 195, 143' },
  { accent: '#55d6a5', rgb: '85, 214, 165' },
  { accent: '#2fb887', rgb: '47, 184, 135' },
  { accent: '#7ee2bc', rgb: '126, 226, 188' },
];

function VisualFrame({ label, stages, activeIndex, isInView, children }: { label: string; stages: string[]; activeIndex: number | null; isInView: boolean; children: ReactNode }) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - .5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
    event.currentTarget.style.setProperty('--visual-x', x.toFixed(3));
    event.currentTarget.style.setProperty('--visual-y', y.toFixed(3));
  };

  return (
    <div className={`system-visual technical-grid flex h-full min-h-[350px] flex-col overflow-hidden bg-[#0d090a] sm:min-h-[420px] ${isInView ? 'is-running' : ''}`} data-active={activeIndex ?? 'none'} onPointerMove={handlePointerMove} onPointerLeave={event => { event.currentTarget.style.setProperty('--visual-x', '0'); event.currentTarget.style.setProperty('--visual-y', '0'); }} aria-hidden="true">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-white/[.07] bg-[#110c0e]/90 px-4">
        <span className="h-1.5 w-1.5 rounded-full bg-[#4b5563]"/>
        <span className="h-1.5 w-1.5 rounded-full bg-[#4b5563]"/>
        <span className="h-1.5 w-1.5 rounded-full system-accent-bg"/>
        <span className="ml-2 mono text-[8px] uppercase tracking-[.1em] text-[#667181]">{label}</span>
        <span className="ml-auto inline-flex items-center gap-1.5 mono text-[8px] uppercase tracking-[.08em] text-[#7f8997]"><span className="status-pulse h-1.5 w-1.5 rounded-full system-accent-bg"/>{activeIndex === null ? 'Running' : `Inspecting 0${activeIndex + 1}`}</span>
      </div>
      <div className="relative flex-1 overflow-hidden">
        <span className="system-ambient pointer-events-none absolute inset-0"/>
        <div className="visual-depth relative h-full">{children}</div>
      </div>
      <div className="system-sequence shrink-0 border-t border-white/[.07] bg-[#110c0e]/90 px-4 py-3">
        <div className="relative h-px overflow-visible bg-white/[.07]"><span className="sequence-progress absolute inset-y-0 left-0 system-accent-bg"/><span className="sequence-head absolute -top-[3px] h-1.5 w-1.5 rounded-full system-accent-bg shadow-[0_0_12px_var(--system-accent)]"/></div>
        <div className="mt-2 grid grid-cols-4 gap-2">{stages.map((stage, stageIdx) => <span key={stage} className="sequence-stage mono text-[6px] uppercase tracking-[.08em] text-[#5f6875]" style={{ animationDelay: `${stageIdx * 1.25}s` }}>{stage}</span>)}</div>
      </div>
    </div>
  );
}

function EventsVisual({ activeIndex, isInView }: { activeIndex: number | null; isInView: boolean }) {
  return (
    <VisualFrame label="Event delivery pipeline" stages={['Capture', 'Process', 'Deliver', 'Observe']} activeIndex={activeIndex} isInView={isInView}>
      <div className="flex h-full min-h-[342px] flex-col justify-center p-5">
        <div className="grid grid-cols-[86px_1fr_92px] items-center gap-3">
          <div className="visual-zone visual-zone-0 space-y-2">
            {['usage', 'project', 'billing'].map((event, idx) => <div key={event} className="event-source system-panel flex items-center gap-2 rounded-lg border px-2.5 py-2.5" style={{ animationDelay: `${idx * .5}s` }}><span className="h-1 w-1 rounded-full system-accent-bg"/><span className="mono text-[7px] text-[#a7b0bd]">{event}</span><span className="ml-auto mono text-[6px] text-[#525d6c]">0{idx + 1}</span></div>)}
          </div>
          <div className="relative h-px bg-[#3a2528]">
            {[0, 1, 2].map(idx => <span key={idx} className="data-packet absolute -top-[3px] h-1.5 w-1.5 rounded-full system-accent-bg" style={{ animationDelay: `${idx * .5}s` }}/>) }
          </div>
          <div className="delivery-node visual-zone visual-zone-2 system-panel relative rounded-xl border p-3 text-center">
            <Bell className="mx-auto h-4 w-4 system-accent"/>
            <p className="mt-2 text-[9px] font-semibold text-[#dce2ea]">Delivery</p>
            <p className="mt-1 mono text-[6px] text-[#667181]">3 channels</p>
          </div>
        </div>
        <div className="processor-node visual-zone visual-zone-1 mx-auto -mt-3 grid h-20 w-20 place-items-center rounded-2xl border system-accent-border system-accent-soft shadow-[0_0_40px_rgba(var(--system-rgb),.08)]">
          <Activity className="h-5 w-5 system-accent"/>
          <span className="mono text-[7px] text-[#a7b0bd]">PROCESS</span>
        </div>
        <div className="visual-zone visual-zone-2 mt-5 overflow-hidden rounded-lg border border-white/[.07] bg-[#100b0d]/90">
          {['event.accepted', 'template.resolved', 'delivery.queued'].map((event, idx) => <div key={event} className="log-row flex items-center gap-2 border-b border-white/[.05] px-3 py-2 last:border-0" style={{ animationDelay: `${idx * .35}s` }}><Check className="h-3 w-3 system-accent"/><span className="mono text-[7px] text-[#778291]">{event}</span><span className="ml-auto mono text-[6px] text-[#4f5967]">+{idx * 12 + 4}ms</span></div>)}
        </div>
      </div>
    </VisualFrame>
  );
}

function LimitsVisual({ activeIndex, isInView }: { activeIndex: number | null; isInView: boolean }) {
  return (
    <VisualFrame label="Usage control plane" stages={['Measure', 'Forecast', 'Arm', 'Enforce']} activeIndex={activeIndex} isInView={isInView}>
      <div className="flex h-full min-h-[342px] flex-col justify-center p-5">
        <div className="grid grid-cols-[132px_1fr] items-center gap-5">
          <div className="visual-zone visual-zone-0 relative mx-auto h-32 w-32 rounded-full p-[10px] system-gauge">
            <div className="grid h-full w-full place-items-center rounded-full border border-white/[.07] bg-[#0d1219] text-center">
              <div><span className="block text-2xl font-semibold tracking-[-.05em] text-white">72%</span><span className="mono text-[7px] uppercase text-[#697586]">monthly usage</span></div>
            </div>
            <span className="gauge-orbit pointer-events-none absolute inset-[5px] rounded-full"><span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full system-accent-bg shadow-[0_0_16px_var(--system-accent)]"/></span>
          </div>
          <div className="visual-zone visual-zone-2 space-y-2.5">
            {[['Limit', '€ 1,000'], ['Current', '€ 720'], ['Forecast', '€ 864']].map(([label, value], idx) => <div key={label} className="limit-stat system-panel rounded-lg border px-3 py-2.5" style={{ animationDelay: `${idx * .35}s` }}><div className="flex items-center justify-between"><span className="mono text-[7px] uppercase text-[#77666a]">{label}</span><span className="text-[10px] font-semibold text-[#e5dfe1]">{value}</span></div><div className="mt-2 h-1 overflow-hidden rounded-full bg-[#342326]"><span className="bar-grow block h-full rounded-full system-accent-bg" style={{ width: `${[100,72,86][idx]}%`, animationDelay: `${idx * .35}s` }}/></div></div>)}
          </div>
        </div>
        <div className="threshold-card visual-zone visual-zone-1 relative mt-6 overflow-hidden rounded-xl border system-accent-border system-accent-soft p-4">
          <span className="scan-line absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-white/[.08] to-transparent"/>
          <div className="relative flex items-center gap-3"><Bell className="h-4 w-4 system-accent"/><div><p className="text-[10px] font-semibold text-[#dce2ea]">Warning threshold armed</p><p className="mt-0.5 mono text-[7px] text-[#778291]">Notify at 80% · reset monthly</p></div><span className="ml-auto rounded-md border system-accent-border px-2 py-1 mono text-[7px] system-accent">ACTIVE</span></div>
        </div>
      </div>
    </VisualFrame>
  );
}

function PermissionsVisual({ activeIndex, isInView }: { activeIndex: number | null; isInView: boolean }) {
  const rows = [
    ['Admin', true, true, true],
    ['Editor', true, true, false],
    ['Viewer', true, false, false],
  ];
  return (
    <VisualFrame label="Authorization decision" stages={['Request', 'Resolve', 'Evaluate', 'Grant']} activeIndex={activeIndex} isInView={isInView}>
      <div className="flex h-full min-h-[342px] flex-col justify-center p-5">
        <div className="permission-request visual-zone visual-zone-1 flex items-center gap-3 rounded-xl border system-accent-border system-accent-soft p-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#1a1113]"><User className="h-4 w-4 system-accent"/></span>
          <div><p className="text-[10px] font-semibold text-[#dce2ea]">Project request</p><p className="mono text-[7px] text-[#697586]">actor_08 → production</p></div>
          <span className="auth-route relative ml-auto h-px w-12 overflow-visible bg-[#4a3035]"><span className="auth-packet absolute -top-[3px] h-1.5 w-1.5 rounded-full system-accent-bg shadow-[0_0_10px_var(--system-accent)]"/></span>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#1a1113]"><ShieldCheck className="h-4 w-4 system-accent"/></span>
        </div>
        <div className="visual-zone visual-zone-0 mt-5 overflow-hidden rounded-xl border border-white/[.07] bg-[#100b0d]/90">
          <div className="grid grid-cols-[1.2fr_repeat(3,.7fr)] border-b border-white/[.06] px-3 py-2.5 mono text-[7px] uppercase text-[#566171]"><span>Role</span><span className="text-center">Read</span><span className="text-center">Write</span><span className="text-center">Admin</span></div>
          {rows.map(([role, ...permissions], rowIdx) => <div key={String(role)} className="grid grid-cols-[1.2fr_repeat(3,.7fr)] items-center border-b border-white/[.05] px-3 py-3 last:border-0"><span className="text-[9px] font-medium text-[#c8d0da]">{role}</span>{permissions.map((allowed, colIdx) => <span key={colIdx} className={`permission-cell mx-auto grid h-5 w-5 place-items-center rounded-md border ${allowed ? 'system-accent-border system-accent-soft' : 'border-white/[.05] bg-white/[.02]'}`} style={{ animationDelay: `${(rowIdx * 3 + colIdx) * .18}s` }}>{allowed && <Check className="h-3 w-3 system-accent"/>}</span>)}</div>)}
        </div>
        <div className="permission-result visual-zone visual-zone-2 mt-5 flex items-center gap-2"><span className="status-pulse h-1.5 w-1.5 rounded-full system-accent-bg"/><span className="mono text-[7px] uppercase tracking-[.08em] text-[#6f7a89]">Policy evaluated · access granted</span><span className="ml-auto mono text-[7px] system-accent">12 ms</span></div>
      </div>
    </VisualFrame>
  );
}

function ProvisioningVisual({ activeIndex, isInView }: { activeIndex: number | null; isInView: boolean }) {
  const stages = [
    { label: 'Identity verified', icon: KeyRound },
    { label: 'Plan synchronized', icon: Server },
    { label: 'Resource created', icon: Database },
  ];
  return (
    <VisualFrame label="Provisioning workflow" stages={['Identify', 'Sync', 'Create', 'Verify']} activeIndex={activeIndex} isInView={isInView}>
      <div className="flex h-full min-h-[342px] flex-col justify-center p-5">
        <div className="visual-zone visual-zone-0 visual-zone-1 relative space-y-3 pl-2">
          <div className="flow-rail absolute bottom-6 left-[29px] top-6 w-px bg-[#3a2528]"/>
          {stages.map(({ label, icon: Icon }, idx) => <div key={label} className="provision-stage relative flex items-center gap-3" style={{ animationDelay: `${idx * .65}s` }}><span className="provision-icon z-10 grid h-11 w-11 shrink-0 place-items-center rounded-xl border system-accent-border bg-[#211316]"><Icon className="h-4 w-4 system-accent"/></span><div className="system-panel flex flex-1 items-center rounded-xl border px-4 py-3"><div><p className="text-[10px] font-semibold text-[#e5dfe1]">{label}</p><p className="mt-0.5 mono text-[7px] text-[#77666a]">step_0{idx + 1} · idempotent</p></div><span className="provision-check ml-auto grid h-5 w-5 place-items-center rounded-full system-accent-soft"><Check className="h-3 w-3 system-accent"/></span></div></div>)}
        </div>
        <div className="provision-result visual-zone visual-zone-2 mt-6 rounded-xl border border-white/[.07] bg-[#100b0d]/90 p-4">
          <div className="flex items-center justify-between"><span className="mono text-[7px] uppercase text-[#657080]">Operation status</span><span className="mono text-[7px] system-accent">COMPLETED</span></div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-[#342326]"><span className="provision-progress block h-full rounded-full system-accent-bg"/></div>
          <div className="mt-3 flex items-center gap-2 mono text-[7px] text-[#697586]"><Database className="h-3 w-3"/> resource_db_742 <span className="ml-auto">healthy</span></div>
        </div>
      </div>
    </VisualFrame>
  );
}

function Diagram({ type, activeIndex, isInView }: { type: Props['diagram']; activeIndex: number | null; isInView: boolean }) {
  if (type === 'events') return <EventsVisual activeIndex={activeIndex} isInView={isInView}/>;
  if (type === 'limits') return <LimitsVisual activeIndex={activeIndex} isInView={isInView}/>;
  if (type === 'permissions') return <PermissionsVisual activeIndex={activeIndex} isInView={isInView}/>;
  return <ProvisioningVisual activeIndex={activeIndex} isInView={isInView}/>;
}

export default function WorkItem({ company, title, context, contribution, considerations, stack, diagram, idx }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isInView, setIsInView] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const tone = tones[idx % tones.length];
  const style = { '--system-accent': tone.accent, '--system-rgb': tone.rgb } as CSSProperties;

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: .2 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article ref={cardRef} style={style} className="system-card group overflow-hidden rounded-[1.25rem] border border-white/[.08] bg-[#130d0f] shadow-[0_18px_55px_rgba(0,0,0,.16)] transition duration-500 hover:border-white/[.14] hover:shadow-[0_30px_90px_rgba(0,0,0,.35)]">
      <div className="flex items-center justify-between border-b border-white/[.07] px-6 py-4 sm:px-8">
        <span className="mono text-[9px] uppercase tracking-[.1em] text-[#667181]">Case study / {String(idx + 1).padStart(2, '0')}</span>
        <span className="inline-flex items-center gap-2 mono text-[9px] uppercase tracking-[.08em] text-[#929daa]">{company === 'Neon' ? <span className="grid h-6 w-6 place-items-center rounded-md border border-white/[.08] bg-white/[.04]"><Image src="/neon-mark.svg" alt="" width={13} height={13} className="h-[13px] w-[13px]"/></span> : <span className="h-1.5 w-1.5 rounded-full system-accent-bg shadow-[0_0_12px_var(--system-accent)]"/>}{company}</span>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_430px]">
        <div className="p-6 sm:p-9 lg:p-10">
          <h3 className="max-w-xl text-2xl font-semibold leading-tight tracking-[-.035em] text-white transition group-hover:system-accent sm:text-[2.15rem]">{title}</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div><p className="mono text-[9px] uppercase tracking-[.1em] text-[#667181]">The system</p><p className="mt-2 text-[15px] leading-7 text-[#a4adb9]">{context}</p></div>
            <div><p className="mono text-[9px] uppercase tracking-[.1em] text-[#667181]">My contribution</p><p className="mt-2 text-[15px] leading-7 text-[#a4adb9]">{contribution}</p></div>
          </div>
          <div className="mt-8 border-t border-white/[.07] pt-6">
            <p className="mono text-[9px] uppercase tracking-[.1em] text-[#667181]">Engineering considerations</p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-3">{considerations.map((item, itemIdx) => <li key={item}><button type="button" aria-pressed={activeIndex === itemIdx} onMouseEnter={() => setActiveIndex(itemIdx)} onMouseLeave={() => setActiveIndex(null)} onFocus={() => setActiveIndex(itemIdx)} onBlur={() => setActiveIndex(null)} onClick={() => setActiveIndex(activeIndex === itemIdx ? null : itemIdx)} className={`flex h-full w-full gap-2.5 rounded-lg border px-2.5 py-2.5 text-left text-[12px] leading-5 transition ${activeIndex === itemIdx ? 'border-white/[.14] bg-white/[.05] text-white' : 'border-transparent text-[#929daa] hover:bg-white/[.025]'}`}><span className="mono system-accent">0{itemIdx + 1}</span><span>{item}</span></button></li>)}</ul>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">{stack.map(item => <span key={item} className="mono text-[9px] text-[#667181]">{item}</span>)}</div>
        </div>
        <div className="overflow-hidden border-t border-white/[.07] lg:border-l lg:border-t-0"><Diagram type={diagram} activeIndex={activeIndex} isInView={isInView}/></div>
      </div>
    </article>
  );
}
