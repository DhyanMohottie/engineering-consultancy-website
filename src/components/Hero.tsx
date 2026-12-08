import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { images } from "@/data/images";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy text-white">
      {/* Client-supplied hero photograph */}
      <Image
        src={images.hero}
        alt="Tower cranes and a building under construction at golden hour"
        fill
        priority
        sizes="100vw"
        quality={75}
        className="-z-20 object-cover object-center"
      />
      {/* Navy overlay for text readability (hero.webp is pre-mirrored so the crane sits right of the text) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/95 via-navy/70 to-navy/5 sm:via-navy/55"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy/70 to-transparent" />

      <div className="container-x flex min-h-[640px] flex-col lg:min-h-[720px] justify-center py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold backdrop-blur">
            <GraduationCap className="h-4 w-4 text-gold" aria-hidden />
            Qualified Civil Engineer <span className="text-white/50">|</span> BSc (Hons) Civil Engineering
          </p>

          <h1 id="hero-title" className="text-4xl font-extrabold leading-[1.08] !text-white sm:text-5xl lg:text-6xl">
            Engineering Excellence.
            <span className="block text-gold">Building Confidence.</span>
          </h1>
          <p className="mt-5 text-lg font-semibold text-white sm:text-xl">
            Professional Engineering &amp; Building Consultancy Services in Sri Lanka.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
            With approximately 40 years of construction industry experience, we provide reliable engineering
            consultancy, construction supervision, project estimation, water supply and drainage consultancy, and
            professional design services.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className="btn-gold">
              Explore Our Services <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/inquiry" className="btn-outline-light">
              Make an Inquiry
            </Link>
          </div>
        </div>

        {/* Experience indicator */}
        <div className="mt-12 flex w-fit items-center gap-4 rounded-xl border border-gold/60 bg-navy/70 px-5 py-4 backdrop-blur sm:absolute sm:bottom-10 sm:right-8 sm:mt-0 lg:right-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <span className="font-display text-5xl font-extrabold leading-none text-gold">40+</span>
          <span className="text-sm font-semibold leading-snug text-white">
            Years of
            <br />
            Construction Experience
          </span>
        </div>
      </div>
    </section>
  );
}
