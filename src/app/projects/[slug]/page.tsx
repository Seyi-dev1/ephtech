import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, caseStudyHref, getCaseStudy } from "@/lib/case-studies";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";
import MediaCarousel from "@/components/media-carousel";
import QuoteButton from "@/components/quote-button";
import { ArrowRight, ArrowUpRight, Check, WhatsApp } from "@/components/icons";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: `${study.title} — Case study`,
    description: study.summary,
    alternates: { canonical: caseStudyHref(study) },
    openGraph: {
      title: `${study.title} — Case study`,
      description: study.summary,
      images: [{ url: study.walkthrough.image, alt: study.walkthrough.alt }],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const facts = [
    { label: "Client", value: study.client },
    { label: "Location", value: study.location },
    { label: "Product", value: study.product },
    { label: "Status", value: study.status },
    ...(study.completed ? [{ label: "Completed", value: study.completed }] : []),
    ...(study.duration ? [{ label: "Programme", value: study.duration }] : []),
  ];

  return (
    <main id="main" className="bg-paper text-ink">
      {/* ---------------- hero ---------------- */}
      <section className="border-b border-line bg-paper-2">
        <div className="shell pt-[clamp(112px,15vh,168px)] pb-[clamp(48px,6vw,88px)]">
          <nav
            aria-label="Breadcrumb"
            className="mono flex flex-wrap items-center gap-2 border-b border-line pb-4 text-[10px] tracking-[0.16em] uppercase text-muted"
          >
            <Link href="/" className="transition-colors hover:text-forest">
              Ephtech
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects" className="transition-colors hover:text-forest">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink" aria-current="page">
              {study.client}
            </span>
          </nav>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7" data-reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow text-muted">Featured project</span>
                <span className="mono border border-line px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-muted">
                  {study.status}
                </span>
              </div>
              <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[0.95] font-medium tracking-[-0.045em] text-balance">
                {study.title}
              </h1>
              <p className="body-lg mt-6 max-w-2xl">{study.lede}</p>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
                <QuoteButton className="btn btn-primary" message={WHATSAPP_MESSAGES.general}>
                  Discuss a similar project
                  <WhatsApp className="h-3.5 w-3.5" />
                </QuoteButton>
                <Link href="/projects" className="btn btn-ghost">
                  All projects
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <figure className="lg:col-span-5" data-reveal>
              <div className="relative mx-auto aspect-[9/16] w-full max-w-[380px] overflow-hidden border border-line bg-forest lg:mr-0 lg:ml-auto">
                <video
                  controlsList="nodownload"
                  controls
                  playsInline
                  preload="metadata"
                  poster={study.walkthrough.image}
                  className="h-full w-full object-cover"
                  aria-label={study.walkthrough.alt}
                >
                  <source src={study.walkthrough.video} type="video/mp4" />
                </video>
                <span className="mono pointer-events-none absolute top-3 left-3 bg-forest/70 px-2 py-1 text-[9px] tracking-[0.14em] whitespace-nowrap uppercase text-paper backdrop-blur-sm">
                  Walkthrough
                  {study.walkthrough.duration ? ` · ${study.walkthrough.duration}` : ""}
                </span>
              </div>
              <figcaption className="mono mx-auto mt-3 flex max-w-[380px] items-center justify-between gap-4 text-[9px] tracking-[0.14em] uppercase text-muted lg:mr-0 lg:ml-auto">
                <span>{study.walkthrough.label}</span>
                <span>{study.location}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------------- project facts ---------------- */}
      <section className="border-b border-line bg-paper" aria-label="Project facts">
        <div className="shell py-8">
          <div className="flex items-end justify-between border-b border-line pb-3">
            <span className="mono text-[10px] tracking-[0.14em] uppercase text-muted">
              Project facts
            </span>
            <span className="mono text-[9px] tracking-[0.12em] uppercase text-muted">
              From the project record
            </span>
          </div>

          <dl className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-paper p-4">
                <dt className="mono text-[9px] tracking-[0.14em] uppercase text-muted">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-[13px] leading-relaxed text-ink">{fact.value}</dd>
              </div>
            ))}
            <div className="bg-paper p-4 sm:col-span-2 lg:col-span-4">
              <dt className="mono text-[9px] tracking-[0.14em] uppercase text-muted">Scope</dt>
              <dd className="mt-2 text-[13px] leading-relaxed text-ink">{study.scope}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------------- overview ---------------- */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28" data-reveal>
                <span className="eyebrow text-muted">01 / The project</span>
                <h2 className="h2 mt-4">{study.overviewTitle}</h2>
                <p className="body-lg mt-5 max-w-sm">{study.summary}</p>
                <Link
                  href="/services/interior-finishing"
                  className="link-underline mt-6 inline-flex text-[14px] font-medium"
                >
                  Interior finishing
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8" data-reveal>
              <div className="space-y-5 border-t border-line pt-6">
                {study.overview.map((paragraph, index) => (
                  <p
                    key={index}
                    className="max-w-2xl text-[15px] leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <ul className="mt-8 grid gap-3 border-t border-line pt-5 sm:grid-cols-2">
                {study.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green" />
                    <span className="text-[13px] leading-relaxed text-muted">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- approach ---------------- */}
      <section className="section bg-forest text-paper">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <span className="eyebrow text-amber/80">02 / How it was built</span>
              <h2 className="h2 mt-4 text-paper">{study.approachTitle}</h2>
            </div>
            <p className="body-lg lg:col-span-5 text-paper/55" data-reveal>
              {study.approachLede}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2" data-reveal-group>
            {study.approach.map((paragraph, index) => (
              <div key={index} className="border-t border-paper/15 pt-4">
                <span className="mono text-[10px] tracking-[0.14em] text-amber/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[14px] leading-relaxed text-paper/65">{paragraph}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- on site ---------------- */}
      <section className="section border-y border-line bg-paper-2">
        <div className="shell">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div data-reveal>
              <span className="eyebrow text-muted">03 / On site</span>
              <h2 className="h2 mt-4">During the fit-out.</h2>
            </div>
            <p className="body-lg max-w-sm md:text-right" data-reveal>
              {study.walkthroughNote}
            </p>
          </div>
        </div>

        <div className="mt-10" data-reveal>
          <MediaCarousel
            items={study.during}
            ariaLabel={`${study.client} on-site media`}
            countLabel="On site"
            aspect="4/5"
            showKind
            loopVideos
          />
        </div>
      </section>

      {/* ---------------- result ---------------- */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <span className="eyebrow text-muted">04 / The result</span>
              <h2 className="h2 mt-4">Completed and in use.</h2>
            </div>
            <div className="lg:col-span-7" data-reveal>
              <div className="space-y-5 border-t border-line pt-6">
                {study.result.map((paragraph, index) => (
                  <p
                    key={index}
                    className="max-w-2xl text-[15px] leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {study.quote ? (
                <figure className="mt-8 border-l-2 border-amber pl-4">
                  <blockquote className="text-[15px] leading-relaxed text-ink">
                    {study.quote.text}
                  </blockquote>
                  <figcaption className="mono mt-2 text-[9px] tracking-[0.14em] uppercase text-muted">
                    {study.quote.attribution}
                  </figcaption>
                </figure>
              ) : null}

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
                <Link href="/board" className="link-underline text-[14px] font-medium">
                  The Olavic system
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services/interior-finishing"
                  className="link-underline text-[14px] font-medium"
                >
                  Interior finishing
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- closing cta ---------------- */}
      <section className="section pt-0">
        <div className="shell">
          <div className="grid gap-8 bg-amber p-6 text-forest sm:p-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8" data-reveal>
              <span className="eyebrow text-forest/55">Next step</span>
              <h2 className="h2 mt-4">
                A similar
                <br />
                fit-out?
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-forest/70">
                Send the room, the drawings or the site address. We will confirm the scope and
                the right team.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4" data-reveal>
              <QuoteButton className="btn btn-dark w-full" message={WHATSAPP_MESSAGES.general}>
                Discuss a project
                <WhatsApp className="h-4 w-4" />
              </QuoteButton>
              <Link
                href="/contact"
                className="btn btn-ghost w-full border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-paper"
              >
                Contact the team
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
