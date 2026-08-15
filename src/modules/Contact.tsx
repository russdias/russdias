import Image from 'next/image';
import Link from 'next/link';

export default function Contact() {
  return (
    <section id="contact" className="border-b">
      <div className="frame grid lg:grid-cols-12">
        <div className="pad flex flex-col items-start justify-center py-20 sm:py-28 lg:col-span-7">
          <h2 className="display max-w-[11ch] !text-[clamp(2.5rem,5.4vw,4.25rem)]">
            Building something that has to be right?
          </h2>
          <p className="mt-6 max-w-[30em] text-lg text-muted">
            Tell me what it is and what worries you about it. I’m always glad to
            talk about product infrastructure, growth engineering, and developer
            experience.
          </p>
          <Link
            href="mailto:russ.dias@icloud.com"
            className="btn btn-solid mt-8"
          >
            russ.dias@icloud.com
          </Link>
        </div>
        <div className="flex items-end justify-center overflow-hidden border-t bg-raised pt-12 lg:col-span-5 lg:border-l lg:border-t-0">
          <Image
            src="/russ.png"
            alt="Russell Dias"
            width={500}
            height={500}
            className="w-full max-w-[30rem] grayscale lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
