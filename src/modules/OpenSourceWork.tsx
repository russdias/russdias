import OpenSourceWorkItem from '@/components/OpenSourceWorkItem';
import { openSourceWorkItemsData } from '@/lib/constants';

export default function OpenSourceWork() {
  return (
    <section className="border-b">
      <div className="frame">
        <h2 className="statement pad max-w-[28em] py-16 sm:py-20">
          <strong>Seven repositories.</strong> From product prototypes to
          Android tooling, each one tackles a single focused problem.
        </h2>
        <ul>
          {openSourceWorkItemsData.map((item) => (
            <OpenSourceWorkItem
              key={item.title}
              title={item.title}
              description={item.description}
              skills={item.skills}
              linkTo={item.linkTo}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
