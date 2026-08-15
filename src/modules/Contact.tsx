import Image from 'next/image';
import Link from 'next/link';

export default function Contact() {
  return (
    <section id="contact" className="border-b">
      <div className="frame grid lg:grid-cols-2">
        <div className="pad flex flex-col items-start justify-center py-20 sm:py-28">
          <h2 className="text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl sm:leading-none">
            Let’s make a difficult system feel simple.
          </h2>
          <p className="mt-6 max-w-[30em] text-lg text-muted">
            I’m always glad to talk about growth engineering, product
            infrastructure, and developer experience.
          </p>
          <Link
            href="mailto:russ.dias@icloud.com"
            className="btn btn-solid mt-8"
          >
            russ.dias@icloud.com
          </Link>
        </div>
        <div className="flex items-end justify-end overflow-hidden bg-green pt-12">
          <Image
            src="/russ.png"
            alt="Russell Dias"
            width={500}
            height={500}
            className="w-full max-w-[34rem]"
          />
        </div>
      </div>
    </section>
  );
}
