import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, whatsappUrl } from "@/data/site";
import { services } from "@/data/services";
import { Logo } from "./Navbar";
import { FacebookIcon, LinkedInIcon, WhatsAppIcon, YouTubeIcon } from "./BrandIcons";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Design & Consultation", href: "/design" },
  { label: "Make an Inquiry", href: "/inquiry" },
  { label: "Contact Us", href: "/contact" },
];

const socialIcons = { Facebook: FacebookIcon, LinkedIn: LinkedInIcon, YouTube: YouTubeIcon } as const;

export function Footer() {
  const c = site.contact;
  const linkCls = "text-white/75 transition-colors hover:text-gold";
  return (
    <footer className="bg-navy text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label="Home">
            <Logo plate />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-white/75">{site.description}</p>
          <div className="mt-5 flex gap-3">
            {site.social.map((s) => {
              const Ico = socialIcons[s.label as keyof typeof socialIcons];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={`${s.label} (placeholder link)`}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-gold hover:text-navy"
                >
                  <Ico className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] !text-gold">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] !text-gold">Our Services</h3>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={linkCls}>
                  {s.title.replace("&", "and")}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/design" className={linkCls}>
                Design and Plan Drawing
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.14em] !text-gold">Contact Information</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <a href={c.phoneHref} className={linkCls}>
                {c.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkCls}>
                {c.whatsappDisplay} (WhatsApp)
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <a href={`mailto:${c.email}`} className={linkCls}>
                {c.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span className="text-white/75">{c.city}</span>
            </li>
          </ul>
          <p className="mt-4 text-xs text-white/50">Demonstration contact details – to be replaced.</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-center text-sm text-white/70 sm:flex-row sm:text-left">
          <p>
            © {site.year} {site.name}. All Rights Reserved.
          </p>
          <p className="font-medium text-gold">{site.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
