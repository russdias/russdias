import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

interface Props {
  title: string;
  skills: string[];
  description: string;
  linkTo: string;
}

export default function OpenSourceWorkItem({
  title,
  skills,
  linkTo,
  description,
}: Props) {
  return (
    <li className="border-t">
      <Link
        href={linkTo}
        target="_blank"
        rel="noreferrer"
        className="pad group grid gap-3 py-8 -outline-offset-2 transition-colors hover:bg-raised lg:grid-cols-2 lg:gap-0"
      >
        <h3 className="title flex items-start gap-2">
          {title}
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-green"
          />
        </h3>
        <div className="lg:pl-12">
          <p>{description}</p>
          <p className="mt-1 text-[0.9375rem] text-muted">
            {skills.join(', ')}
          </p>
        </div>
      </Link>
    </li>
  );
}
