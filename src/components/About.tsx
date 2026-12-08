import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { site, values } from "@/data/site";
import { images } from "@/data/images";
import { DemoNotice } from "./ui";

export function About() {
  const e = site.engineer;
  const profile = [
    ["Name", e.name],
    ["Qualification", e.qualification],
    ["Professional Experience", e.experience],
    ["Professional Field", e.field],
    ["Location", e.location],
  ];
  return (
    <section className="section" aria-labelledby="about-title">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[5fr_7fr]">
        <div className="lg:sticky lg:top-28">
          <div className="relative overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={images.engineerPortrait}
              alt="Portrait placeholder for the consultancy's Civil Engineer"
              width={800}
              height={1000}
              className="h-auto w-full"
            />
            <span className="absolute bottom-4 left-4 right-4 rounded-md bg-navy/90 px-4 py-3 text-sm text-white">
              <strong className="block font-display text-base text-gold">{e.name}</strong>
              {e.qualification}
            </span>
          </div>

          <div className="card mt-6 p-6">
            <h3 className="text-lg font-bold">Professional Profile</h3>
            <dl className="mt-4 divide-y divide-slate-200 text-sm">
              {profile.map(([k, v]) => (
                <div key={k} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 py-2.5">
                  <dt className="font-semibold text-ink/70">{k}</dt>
                  <dd className="text-right font-semibold text-navy">{v}</dd>
                </div>
              ))}
            </dl>
            <DemoNotice className="mt-4 !text-xs">
              Name and unverified details are editable demonstration content. No registrations or memberships are claimed.
            </DemoNotice>
          </div>
        </div>

        <div>
          <p className="eyebrow">About Us</p>
          <h2 id="about-title" className="h2">About Our Consultancy</h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-ink/85">
            <p>
              Built on nearly four decades of construction industry experience, our consultancy is dedicated to
              providing reliable, practical, and professional engineering and building consultancy services.
            </p>
            <p>
              Led by a qualified Civil Engineer holding a Bachelor of Science (Honours) Degree in Civil Engineering, we
              combine academic knowledge with extensive practical construction experience.
            </p>
            <p>
              Our consultancy focuses on supporting clients through various stages of construction projects, including
              technical advice, project planning, design coordination, construction supervision, cost estimation, and
              infrastructure-related consultancy.
            </p>
            <p>
              We believe that successful construction requires careful planning, professional guidance, technical
              accuracy, and a strong commitment to quality.
            </p>
            <p>
              Our objective is to provide dependable engineering solutions that help clients make informed decisions and
              achieve their construction goals.
            </p>
          </div>

          <h3 className="mt-10 text-xl font-bold">Professional Values</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v} className="flex items-center gap-3 rounded-lg bg-sky px-4 py-3 font-semibold text-navy">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                {v}
              </li>
            ))}
          </ul>

          <Link href="/portfolio" className="btn-primary mt-10">
            View Professional Portfolio <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
