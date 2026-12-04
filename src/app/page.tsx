import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { branches } from "@/lib/data";
import { assumptaCathedral, caseStudyHref } from "@/lib/case-studies";
import { cloudinaryImage, cloudinaryVideo } from "@/lib/cloudinary";
import { companyServices } from "@/lib/company";
import { homeSelectedWork } from "@/lib/selected-work";
import { siteUrl } from "@/lib/site";
import { WHATSAPP_DISPLAY, WHATSAPP_MESSAGES, whatsappHref } from "@/lib/whatsapp";
import CompanyHero from "@/components/company-hero";
import NigeriaMap from "@/components/nigeria-map";
import OlavicMediaGallery from "@/components/olavic-media-gallery";
import QuoteButton from "@/components/quote-button";
import ServiceGalleryCarousel from "@/components/service-gallery-carousel";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Phone,
  WhatsApp,
} from "@/components/icons";

export const metadata: Metadata = {
  title: "Ephtech International: Design, Construction, Interiors & Materials",
  description:
    "Ephtech International Limited is a multi-disciplinary construction, interiors, property and materials company operating across Lagos, Owerri and Aba.",
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Ephtech International Ltd",
      url: siteUrl,
      slogan: "Success through Excellence",
      email: "ephtechinternational@yahoo.com",
      telephone: "+2348032519288",
      identifier: "RC 1216055",
      description:
        "A multi-disciplinary construction, building materials and interior finishing company operating from Lagos, Owerri and Aba.",
      areaServed: ["Lagos", "Owerri", "Aba", "Nigeria"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Km 36, Lekki-Epe Expressway, Kajola Bus Stop",
        addressLocality: "Ibeju-Lekki",
        addressRegion: "Lagos",
        addressCountry: "NG",
      },
      department: branches.map((branch) => ({
        "@type": "LocalBusiness",
        name: `Ephtech ${branch.city}`,
        telephone: "+2348032519288",
        address: {
          "@type": "PostalAddress",
          streetAddress: branch.address.slice(0, -1).join(", "),
          addressLocality: branch.city,
          addressRegion: branch.state,
          addressCountry: "NG",
        },
      })),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Ephtech International services",
        itemListElement: companyServices.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.summary,
            url: `${siteUrl}/services/${service.slug}`,
          },
        })),
      },
    },
    {
      "@type": "Product",
      name: "Olavic Dry Wall and Ceiling System",
      brand: { "@type": "Brand", name: "Olavic" },
      category: "Dry wall and ceiling system",
      description:
        "A dry wall and ceiling system with a factory finish and moisture resistance, made as an alternative to POP, plasterboard and gypsum for ceilings and walls.",
      url: `${siteUrl}/board`,
    },
  ],
};

const boardAdvantages = [
  {
    lead: "Weatherproof.",
    body: "It can sit out in the rain and be washed down without swelling or staining.",
  },
  {
    lead: "Fire retardant.",
    body: "Made to resist flame spread and keep heat under control.",
  },
  {
    lead: "High strength.",
    body: "It resists cracking, sagging and chipped edges when the building settles or the surface takes a hit.",
  },
  {
    lead: "Dry install.",
    body: "Cut, fix, joint and paint. There is no curing time and no wet work on site.",
  },
];

const boardUses = [
  "Suspended ceilings",
  "Wall linings and partitions",
  "Wet areas and humid rooms",
  "Joinery and feature walls",
  "Renovation over existing ceilings",
];

const olavicInstallation = [
  {
    image: cloudinaryImage("ephtech/videos/olavic-install-01-poster", "jpg", 600),
    video: cloudinaryVideo("ephtech/videos/olavic/install-01"),
    alt: "Olavic ceiling board fixed to a metal frame on site.",
    label: "Ceiling grid and board",
  },
  {
    image: cloudinaryImage("ephtech/videos/olavic-install-02-poster", "jpg", 600),
    video: cloudinaryVideo("ephtech/videos/olavic/install-02"),
    alt: "Olavic board being fixed to ceiling tracks on site.",
    label: "Board fixing on site",
  },
  {
    image: cloudinaryImage("ephtech/videos/olavic-install-03-poster", "jpg", 600),
    video: cloudinaryVideo("ephtech/videos/olavic/install-03"),
    alt: "Installer fixing the Olavic ceiling grid to the roof structure.",
    label: "Suspended ceiling build",
  },
  {
    image: cloudinaryImage("ephtech/videos/olavic-install-04-poster", "jpg", 600),
    video: cloudinaryVideo("ephtech/videos/olavic/install-04"),
    alt: "Olavic ceiling boards fixed in a stepped layout on site.",
    label: "Stepped ceiling boards",
  },
  {
    image: cloudinaryImage("ephtech/videos/olavic-install-05-poster", "jpg", 600),
    video: cloudinaryVideo("ephtech/videos/olavic/install-05"),
    alt: "Olavic wall board fixed against an exposed roof structure.",
    label: "Wall board fixing",
  },
  {
    image: cloudinaryImage("ephtech/videos/olavic-install-06", "jpg", 600),
    alt: "Olavic metal ceiling grid fixed and ready for boards.",
    label: "Ceiling grid set-out",
  },
];

const workSteps = [
  {
    title: "Brief and site review",
    body: "We visit the site, read the drawings and agree what the space needs to do. Budget, programme and site constraints are put on the table before anything is priced.",
  },
  {
    title: "Scope and materials",
    body: "You receive a scope that states what is included, what is not, and the materials and quantities involved. The programme is agreed before the team mobilises.",
  },
  {
    title: "Build and finish",
    body: "Construction, ceilings, partitions, joinery and finishes are carried in sequence by the same team, with site coordination and progress reporting.",
  },
  {
    title: "Handover and aftercare",
    body: "We complete snagging, hand over the documents and stay available after completion. The people who built the work are the people you call.",
  },
];

export default function Home() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <CompanyHero />

      {/* ---------------- services ---------------- */}
      <section id="services" className="section scroll-mt-24">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <span className="eyebrow text-muted">What we do</span>
              <h2 className="h2 mt-5">The services we deliver.</h2>
            </div>
            <p className="body-lg lg:col-span-5" data-reveal>
              Ephtech works across construction, interiors, materials and property. Whether you
              need one service or the whole project, the same team carries the scope from first
              brief to handover.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" data-reveal-group>
            {companyServices.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`group relative block overflow-hidden bg-forest ${
                  index === companyServices.length - 1
                    ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)] lg:col-span-1 lg:col-start-2 lg:mx-0 lg:w-auto"
                    : ""
                }`}
              >
                <div className="media relative aspect-[4/3] lg:aspect-[16/11]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="photo-grade object-cover"
                  />
                  <div className="service-card__scrim absolute inset-0" aria-hidden="true" />
                  <span className="mono absolute top-3 left-3 z-10 bg-paper/92 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-ink">
                    {service.imageNote}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                    <div className="flex items-end justify-between gap-5">
                      <div>
                        <h3 className="font-display text-[clamp(1.4rem,2.4vw,2.1rem)] leading-[1.02] font-medium tracking-[-0.03em] text-paper">
                          {service.title}
                        </h3>
                        <p className="mt-2 max-w-[38ch] text-[13px] leading-relaxed text-paper/75">
                          {service.cardSummary}
                        </p>
                      </div>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-paper/35 text-paper transition-colors duration-300 group-hover:border-amber group-hover:bg-amber group-hover:text-forest">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5" data-reveal>
            <Link href="/services" className="btn btn-ghost">
              Explore all services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <QuoteButton className="link-underline text-[14px] font-medium">
              Start a project
              <WhatsApp className="h-3.5 w-3.5" />
            </QuoteButton>
          </div>
        </div>
      </section>

      {/* ---------------- selected work ---------------- */}
      <section className="section bg-paper-2">
        <div className="shell">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div data-reveal>
              <span className="eyebrow text-muted">Selected work</span>
              <h2 className="h2 mt-4">The work, up close.</h2>
            </div>
            <p className="body-lg max-w-sm md:text-right" data-reveal>
              Finished interiors, completed exteriors and the details that carry a project through
              to handover.
            </p>
          </div>
        </div>

        <div className="mt-10" data-reveal>
          <ServiceGalleryCarousel items={homeSelectedWork} serviceTitle="Selected work" speed={0.55} />
        </div>

        <div
          className="shell mt-8 flex flex-wrap items-center justify-between gap-4"
          data-reveal
        >
          <Link
            href={caseStudyHref(assumptaCathedral)}
            className="link-underline text-[14px] font-medium"
          >
            Featured case study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/projects" className="link-underline text-[14px] font-medium">
            See the work
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* ---------------- products ---------------- */}
      <section id="products" className="section scroll-mt-24">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <span className="eyebrow text-muted">Products & materials</span>
              <h2 className="h2 mt-4">Olavic replaces POP.</h2>
            </div>
            <p className="body-lg lg:col-span-5 lg:col-start-8" data-reveal>
              We supply and install Olavic, a dry wall and ceiling system that replaces POP,
              plasterboard and gypsum. It is weatherproof, fire retardant and strong enough to
              take a knock, and it fixes to a metal frame instead of timber.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14" data-reveal>
            <div className="order-2 flex flex-col lg:order-1 lg:col-span-7">
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <span className="mono text-[10px] tracking-[0.16em] uppercase text-forest">
                  Flagship product
                </span>
                <span className="mono text-[10px] tracking-[0.14em] uppercase text-muted">
                  01 / System
                </span>
              </div>

              <h3 className="mt-6 font-display text-[clamp(2rem,3vw,2.75rem)] leading-none font-medium tracking-[-0.035em]">
                Olavic
              </h3>
              <p className="mono mt-2 text-[10px] tracking-[0.16em] uppercase text-muted">
                Dry wall and ceiling system
              </p>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted">
                A dry board with a factory finish for suspended ceilings, partitions and wall
                linings. It replaces POP, plasterboard and gypsum, resists moisture and impact,
                and arrives ready for paint. No wet trades, no curing time.
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-line pt-7 sm:grid-cols-2">
                {boardAdvantages.map((advantage) => (
                  <div
                    key={advantage.lead}
                    className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5"
                  >
                    <Check className="row-span-2 mt-1 h-3.5 w-3.5 shrink-0 text-green" />
                    <dt className="font-display text-[16px] font-medium tracking-[-0.01em]">
                      {advantage.lead}
                    </dt>
                    <dd className="text-[13px] leading-relaxed text-muted">
                      {advantage.body}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mono mt-8 text-[9px] leading-relaxed tracking-[0.12em] uppercase text-muted">
                {boardUses.join(" · ")}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
                <Link href="/board" className="btn btn-primary">
                  Explore Olavic
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/board#specification" className="link-underline text-[14px] font-medium">
                  Full specification
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <figure className="order-1 lg:order-2 lg:col-span-5">
              <div className="relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden border border-line bg-forest sm:max-w-[420px] lg:mr-0 lg:ml-auto">
                <video controlsList="nodownload"
                  controls
                  playsInline
                  preload="none"
                  poster={cloudinaryImage("ephtech/videos/ephtech-board-owner-poster", "jpg", 640)}
                  className="h-full w-full object-cover"
                  aria-label="Olavic walkthrough"
                >
                  <source
                    src={cloudinaryVideo("ephtech/videos/ephtech-board-owner")}
                    type="video/mp4"
                  />
                </video>
                <span className="mono pointer-events-none absolute top-3 left-3 bg-forest/70 px-2 py-1 text-[8px] tracking-[0.14em] whitespace-nowrap uppercase text-paper backdrop-blur-sm sm:text-[9px]">
                  Walkthrough · 05:01
                </span>
              </div>
              <figcaption className="mono mx-auto mt-3 flex max-w-[320px] items-center justify-between gap-4 text-[9px] tracking-[0.14em] uppercase text-muted sm:max-w-[420px] lg:mr-0 lg:ml-auto">
                <span>Suspended ceiling installation</span>
              </figcaption>
            </figure>
          </div>

          <div id="olavic-media" className="mt-16 scroll-mt-24 border-t border-line pt-10" data-reveal>
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="eyebrow text-muted">Installation</span>
                <h3 className="mt-4 font-display text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">
                  Olavic on site.
                </h3>
              </div>
              <p className="max-w-sm text-[14px] leading-relaxed text-muted lg:col-span-5">
                Five clips and an on-site still: the metal frame, board fixing and suspended
                ceiling build.
              </p>
            </div>
            <div className="mt-8">
              <OlavicMediaGallery installation={olavicInstallation} />
            </div>
          </div>

          <div
            className="mt-10 flex flex-col gap-4 border border-line bg-paper px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            data-reveal
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="mono text-[10px] tracking-[0.14em] uppercase text-muted">
                Also supplied
              </span>
              {[
                { label: "Ceiling systems", href: "/board" },
                { label: "Building materials", href: "/services/building-materials-supply" },
                { label: "Imported finishes", href: "/services/building-materials-importation" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="link-underline text-[13px] font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link href="/services" className="link-underline text-[14px] font-medium">
              All services
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- how we work ---------------- */}
      <section className="section border-y border-line bg-paper-2">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <span className="eyebrow text-muted">How we work</span>
              <h2 className="h2 mt-5">The same team, from first brief to handover.</h2>
            </div>
            <p className="body-lg lg:col-span-5" data-reveal>
              A project runs better when one team owns the scope, the programme and the finish. We
              agree the work first, build it in a clear sequence, and stay available after handover.
            </p>
          </div>

          <div
            className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4"
            data-reveal-group
          >
            {workSteps.map((step, index) => (
              <div key={step.title} className="border-t border-line pt-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="mono text-[10px] tracking-[0.14em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-display text-xl font-medium tracking-[-0.025em]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            ))}
          </div>

          <div
            className="mt-12 grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:items-end"
            data-reveal
          >
            <div className="lg:col-span-8">
              <span className="eyebrow text-muted">One accountable team</span>
              <p className="mt-4 max-w-3xl font-display text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.05] tracking-[-0.03em]">
                The same people carry the brief, the build, the finish and the supply. You are not
                passed between trades or left to coordinate the gaps.
              </p>
              <div className="mono mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[10px] tracking-[0.14em] uppercase text-muted">
                <span>One accountable team</span>
                <span>Lagos, Owerri and Aba</span>
                <span>Seven service divisions</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <QuoteButton className="btn btn-primary w-full">
                Start a project
                <WhatsApp className="h-4 w-4" />
              </QuoteButton>
              <Link href="/about" className="btn btn-ghost w-full">
                About Ephtech
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- branches ---------------- */}
      <section id="contact" className="section scroll-mt-24">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <span className="eyebrow text-muted">Where we are</span>
              <h2 className="h2 mt-5">Three branches. One standard.</h2>
            </div>
            <p className="body-lg lg:col-span-5" data-reveal>
              Coordination and support from Lagos, Owerri and Aba, with project delivery across
              Nigeria.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4" data-reveal>
              <div className="flex h-full flex-col bg-forest p-3 text-paper sm:p-4">
                <div className="flex items-center justify-between border-b border-paper/12 pb-2.5">
                  <span className="mono text-[10px] tracking-[0.14em] uppercase text-paper/60">
                    Nigeria / 03 branches
                  </span>
                  <span className="mono text-[10px] tracking-[0.14em] uppercase text-paper/60">
                    Supply route
                  </span>
                </div>
                <div className="min-h-[240px] flex-1 py-2">
                  <NigeriaMap />
                </div>
                <div className="flex items-center gap-5 border-t border-paper/12 pt-2.5">
                  <span className="mono flex items-center gap-2 text-[9px] tracking-[0.12em] uppercase text-paper/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                    Active branch
                  </span>
                  <span className="mono flex items-center gap-2 text-[9px] tracking-[0.12em] uppercase text-paper/60">
                    <span className="w-5 border-t border-dashed border-amber/60" />
                    Supply route
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8" data-reveal-group>
              {branches.map((branch, index) => (
                <div
                  key={branch.city}
                  className="grid grid-cols-[auto_1fr_auto] items-start gap-4 border-t border-line py-5 last:border-b"
                >
                  <span className="mono pt-1 text-[10px] tracking-[0.14em] text-muted">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-medium tracking-[-0.03em]">
                      {branch.city}
                    </h3>
                    <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-muted">
                      {branch.address.join(", ")}
                    </p>
                    <p className="mono mt-2 text-[10px] tracking-[0.12em] uppercase text-muted">
                      {branch.region} Nigeria
                    </p>
                  </div>
                  <a
                    href={`tel:${branch.phone.replace(/\s/g, "")}`}
                    className="mono flex items-center gap-2 border-b border-line pb-0.5 text-[10px] tracking-[0.12em] uppercase text-muted transition-colors hover:text-forest"
                  >
                    <Phone className="h-3 w-3" />
                    Call
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" data-reveal>
            <a
              href={whatsappHref(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <WhatsApp className="h-4 w-4" />
              WhatsApp the team
            </a>
            <a href="tel:+2348032519288" className="btn btn-ghost">
              <Phone className="h-4 w-4" />
              {WHATSAPP_DISPLAY}
            </a>
            <Link href="/contact" className="link-underline text-[14px] font-medium sm:ml-2">
              Full contact details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- closing ---------------- */}
      <section id="quote" aria-label="Start a project" className="section pt-0">
        <div className="shell">
          <div className="grid gap-8 bg-amber p-6 text-forest sm:p-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8" data-reveal>
              <span className="eyebrow text-forest/55">Next step</span>
              <h2 className="h2 mt-4" aria-label="Tell us what you're building.">
                Tell us what
                <br />
                you&apos;re building.
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-forest/70">
                A room, a building, a road or a property. We will confirm the scope and the right
                team to lead it.
              </p>
              <p className="mono mt-5 text-[10px] leading-relaxed tracking-[0.12em] uppercase text-forest/55">
                Brief · Scope · Programme · One accountable team
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4" data-reveal>
              <QuoteButton className="btn btn-dark w-full" message={WHATSAPP_MESSAGES.general}>
                Start a project
                <WhatsApp className="h-4 w-4" />
              </QuoteButton>
              <a
                href="/ephtech-company-profile.pdf"
                download
                className="btn btn-ghost w-full border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-paper"
              >
                Download company profile
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
