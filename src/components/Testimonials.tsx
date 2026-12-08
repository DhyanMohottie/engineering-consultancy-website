import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { DemoNotice, SectionHeading } from "./ui";

export function Testimonials() {
  return (
    <section className="section bg-sky/60" aria-label="Client testimonials">
      <div className="container-x">
        <SectionHeading eyebrow="Testimonials" title="Client Experiences & Feedback" center />
        <DemoNotice className="mx-auto mt-6 max-w-3xl">
          <strong>Demonstration testimonials:</strong> these are fictional sample comments, not verified reviews. They
          will be replaced with genuine customer feedback before the website goes live.
        </DemoNotice>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="card relative flex flex-col p-7">
              <Quote className="h-8 w-8 text-gold" aria-hidden />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/90">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy font-display text-sm font-bold text-white"
                >
                  {t.name
                    .replace(/^(Mr|Ms)\.\s/, "")
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span className="text-sm">
                  <span className="block font-bold text-navy">{t.name}</span>
                  <span className="block text-ink/70">
                    {t.location} · {t.service}
                  </span>
                </span>
              </figcaption>
              <span className="absolute right-4 top-4 rounded bg-gold/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-navy">
                Demo
              </span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
