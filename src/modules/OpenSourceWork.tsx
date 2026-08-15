import OpenSourceWorkItem from '@/components/OpenSourceWorkItem';
import { openSourceWorkItemsData } from '@/lib/constants';

export default function OpenSourceWork() {
  return (
    <section className="site-width border-t hairline py-20 sm:py-24">
      <div className="mb-10 grid gap-4 md:grid-cols-[160px_1fr] md:gap-16">
        <p className="section-label">Repository index</p>
        <div>
          <h2 className="text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Projects built to learn and be useful.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#9aa3af]">From product prototypes to Android tooling, each repository captures a focused problem and a practical implementation.</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">{openSourceWorkItemsData.map((item, idx) => <OpenSourceWorkItem key={item.title} {...item} span="" gradientStyle={item.gradient} textStyle={item.text} idx={idx}/>)}</div>
    </section>
  );
}
