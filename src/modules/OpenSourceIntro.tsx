import Link from 'next/link';

export default function OpenSourceIntro() {
  return (
    <section className="border-b">
      <div className="frame pad py-16 sm:py-24">
        <h1 className="display max-w-[14ch]">
          <span className="whitespace-nowrap">Open-source</span> tools,
          utilities, and experiments.
        </h1>
        <p className="mt-7 max-w-[36em] text-lg text-muted">
          Side projects I built to explore an idea, solve a practical problem,
          or make a workflow easier. Most are small on purpose.
        </p>
        <Link
          href="https://github.com/russelldias98"
          target="_blank"
          rel="noreferrer"
          className="btn btn-solid mt-8"
        >
          View GitHub profile
        </Link>
      </div>
    </section>
  );
}
