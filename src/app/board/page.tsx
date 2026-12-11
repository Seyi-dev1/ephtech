import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cloudinaryImage } from "@/lib/cloudinary";

const boardProduct = cloudinaryImage("ephtech/assets/images/board-product");
import { applications, sectors } from "@/lib/applications";
import { assumptaCathedral, caseStudyHref } from "@/lib/case-studies";
import { cloudinaryVideo } from "@/lib/cloudinary";
import { faqs } from "@/lib/faqs";
import { confirmedSpecs, formatSpec, pillars, product } from "@/lib/product";
import {
  WHATSAPP_MESSAGES,
  whatsappHref,
} from "@/lib/whatsapp";
import BoardMediaCarousel from "@/components/board-media-carousel";
import MediaCarousel, { type MediaCarouselItem } from "@/components/media-carousel";
import PageIntro from "@/components/page-intro";
import QuoteButton from "@/components/quote-button";
import SystemComponents from "@/components/system-components";
import WalkthroughPlayer, {
  type WalkthroughItem,
} from "@/components/walkthrough-player";
import { ArrowUpRight, Download, Plus, WhatsApp } from "@/components/icons";

export const metadata: Metadata = {
  title: "Olavic Dry Wall and Ceiling System",
  description:
    "The dry, factory finished alternative to POP and gypsum. Explore the Olavic dry wall and ceiling system, its components, applications and specification.",
  alternates: { canonical: "/board" },
};

const finishedCeilings: MediaCarouselItem[] = [
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143065/ephtech/media/finish-interiors/video-04.jpg",
    video: cloudinaryVideo("ephtech/videos/finish-interiors/04"),
    alt: "Completed cathedral ceiling with a feature cross and concealed lighting.",
    label: "Cathedral ceiling",
    kind: "Video",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143062/ephtech/media/finish-interiors/video-03.jpg",
    video: cloudinaryVideo("ephtech/videos/finish-interiors/03"),
    alt: "Completed feature ceiling with a cross detail and concealed lighting.",
    label: "Feature cross ceiling",
    kind: "Video",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143043/ephtech/media/finish-interiors/43.jpg",
    alt: "Circular coffered ceiling medallion with concealed lighting.",
    label: "Coffered ceiling",
    kind: "Photo",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143046/ephtech/media/finish-interiors/45.jpg",
    alt: "Ceiling with a gold star feature and a crystal chandelier.",
    label: "Star feature ceiling",
    kind: "Photo",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143051/ephtech/media/finish-interiors/47.jpg",
    alt: "Double-height reception hall with a chandelier and feature ceiling.",
    label: "Double-height hall",
    kind: "Photo",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142996/ephtech/media/finish-interiors/20.jpg",
    alt: "Ceiling with concealed LED lighting and a central pendant.",
    label: "LED cove ceiling",
    kind: "Photo",
  },
];

const finishedRooms = [
  {
    image: cloudinaryImage(
      "ephtech/assets/images/finishings/olavic-ceilings/living-room-media-wall",
      "jpg",
      900,
    ),
    alt: "Completed living room with a layered cove ceiling, concealed lighting and a feature media wall.",
    label: "Layered cove ceiling",
  },
  {
    image: cloudinaryImage(
      "ephtech/assets/images/finishings/olavic-ceilings/living-room-tray-cove",
      "jpg",
      900,
    ),
    alt: "Completed living room with a rectangular tray ceiling, cove lighting and timber wall panels.",
    label: "Tray cove ceiling",
  },
  {
    image: cloudinaryImage(
      "ephtech/assets/images/finishings/olavic-ceilings/living-room-oval-cove",
      "jpg",
      900,
    ),
    alt: "Completed living room with a stepped ceiling, an oval cove and concealed LED lighting.",
    label: "Oval cove ceiling",
  },
  {
    image: cloudinaryImage(
      "ephtech/assets/images/finishings/olavic-ceilings/living-room-stepped-led",
      "jpg",
      900,
    ),
    alt: "Completed living room with a geometric stepped ceiling and linear LED lighting.",
    label: "Stepped LED ceiling",
  },
  {
    image: cloudinaryImage(
      "ephtech/assets/images/finishings/olavic-ceilings/hotel-lobby-chandelier",
      "jpg",
      900,
    ),
    alt: "Completed hotel lobby with a double-height ceiling, oval chandelier and concealed cove lighting.",
    label: "Lobby ceiling",
  },
  {
    image: cloudinaryImage(
      "ephtech/assets/images/finishings/olavic-ceilings/hotel-atrium",
      "jpg",
      900,
    ),
    alt: "Completed hotel atrium with a sculpted circular ceiling and a tiered chandelier.",
    label: "Atrium ceiling",
  },
];

const boardWalkthroughs: WalkthroughItem[] = [
  {
    image: cloudinaryImage("ephtech/videos/ephtech-board-owner-poster"),
    video: cloudinaryVideo("ephtech/videos/ephtech-board-owner"),
    alt: "Olavic product owner explaining the dry wall and ceiling system on site.",
    label: "Product owner",
    duration: "05:01",
    kind: "Video",
  },
  {
    image: cloudinaryImage(
      "ephtech/assets/images/olavic/installation-walkthrough-poster",
      "jpg",
      700,
    ),
    video: cloudinaryVideo(
      "ephtech/videos/olavic/installation-walkthrough",
      "so_5,eo_40,q_auto,f_auto",
    ),
    alt: "Engr. Ephraim Ibe walking through an Olavic ceiling installation, showing the board fixing and jointing.",
    label: "Installation",
    duration: "00:35",
    kind: "Video",
  },
];

export default function BoardPage() {
  return (
    <main id="main" className="bg-paper text-ink">
      <PageIntro
        eyebrow="Flagship product"
        label="The system"
        title={
          <>
            Olavic,
            <br />
            up close.
          </>
        }
        lede="Olavic is the dry wall and ceiling system we supply and install. It replaces wet POP, plasterboard and fragile gypsum with a panel that resists moisture and impact, holds a flat face and arrives ready for paint. Installation is dry: the board is cut, fixed, jointed and painted with no curing downtime, so the space is finished sooner. It comes as a complete system with its grid, channels, fasteners and jointing compound."
        note="Photography is illustrative. Full dimensional schedule is issued with your quotation."
        image={boardProduct}
        imageAlt="Stack of Olavic boards showing the factory-finished face."
        imageNote="Olavic"
      />

      {/* ---------------- walkthrough ---------------- */}
      <section id="walkthrough" className="section scroll-mt-24">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-7" data-reveal>
              <span className="eyebrow text-muted">The system, explained</span>
              <h2 className="h2 mt-5">See how it goes together.</h2>
              <p className="body-lg mt-6 max-w-xl">
                Two walks through Olavic on site: the product owner explains the system, and
                the CEO walks through an installation in progress, covering the board fixing, jointing
                and ceiling detail.
              </p>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted">
                The frame is metal, not timber. The boards are cut, fixed and jointed dry, then
                painted. There is no wet trade and no curing time before the room can be used.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href="/board#specification" className="btn btn-primary">
                  Full specification
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <QuoteButton
                  className="link-underline text-[14px] font-medium"
                  message={WHATSAPP_MESSAGES.system}
                >
                  Ask about Olavic
                  <WhatsApp className="h-3.5 w-3.5" />
                </QuoteButton>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5" data-reveal>
              <div className="mx-auto w-full max-w-[360px] lg:mr-0 lg:ml-auto">
                <WalkthroughPlayer
                  items={boardWalkthroughs}
                  ariaLabel="Olavic system walkthroughs"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- board + pillars ---------------- */}
      <section id="performance" className="section scroll-mt-24">
        <div className="shell">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="eyebrow text-muted" data-reveal>
                Why it performs
              </span>
              <h2 className="h2 mt-5" data-reveal>
                Engineered,
                <br />
                not improvised.
              </h2>

              <div className="mt-10">
                {pillars.map((pillar, index) => (
                  <div
                    key={pillar.title}
                    data-reveal
                    className="grid grid-cols-[auto_1fr] gap-4 border-t border-line py-5"
                  >
                    <span className="mono pt-1 text-[10px] tracking-[0.14em] text-muted">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-medium tracking-[-0.025em]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 max-w-md text-[14px] leading-relaxed text-muted">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7" data-reveal>
              <BoardMediaCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- system components ---------------- */}
      <section className="section border-y border-line bg-paper-2">
        <div className="shell">
          <SystemComponents />
        </div>
      </section>

      {/* ---------------- applications ---------------- */}
      <section id="applications" className="section scroll-mt-24">
        <div className="shell">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div data-reveal>
              <span className="eyebrow text-muted">Where it goes</span>
              <h2 className="h2 mt-4">Multiple uses. One dry system.</h2>
            </div>
            <p className="body-lg max-w-sm md:text-right" data-reveal>
              Ceilings, walls, wet areas and joinery, plus the sectors where the board is specified
              every day.
            </p>
          </div>

          <div
            className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
            data-reveal-group
          >
            {applications.map((application) => (
              <article key={application.id} className="group">
                <div className="media relative aspect-[4/3]">
                  <Image
                    src={application.image}
                    alt={application.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="photo-grade object-cover"
                  />
                  <span className="mono absolute top-3 left-3 bg-paper/92 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-ink">
                    {application.category}
                  </span>
                </div>
                <div className="mt-4 border-t border-line pt-3">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.03em]">
                      {application.title}
                    </h3>
                    <span className="mono mt-1 text-[10px] tracking-[0.14em] text-muted">
                      {application.index}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">
                    {application.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-3 border-t border-line pt-5 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-8">
            <span className="mono text-[10px] tracking-[0.14em] uppercase text-muted">
              Also specified in
            </span>
            <p className="text-[14px] leading-relaxed text-muted">{sectors.join(" · ")}</p>
          </div>
        </div>
      </section>

      {/* ---------------- finished installations ---------------- */}
      <section id="finished" className="section scroll-mt-24">
        <div className="shell">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div data-reveal>
              <span className="eyebrow text-muted">Finished installations</span>
              <h2 className="h2 mt-4">Completed ceilings, up close.</h2>
            </div>
            <p className="body-lg max-w-sm md:text-right" data-reveal>
              Completed dry ceiling installations from Ephtech projects, with the boards,
              joints and lighting in place.
            </p>
          </div>

          <div className="mt-10" data-reveal>
            <MediaCarousel
              items={finishedCeilings}
              ariaLabel="completed Olavic ceiling installations"
              countLabel="Completed work"
              aspect="4/5"
              showKind
              loopVideos
            />
          </div>

          <div className="mt-12 border-t border-line pt-6" data-reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="mono text-[10px] tracking-[0.14em] uppercase text-muted">
                  Ceilings in finished rooms
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em]">
                  Olavic in use.
                </h3>
              </div>
              <span className="mono text-[9px] tracking-[0.12em] uppercase text-muted">
                {String(finishedRooms.length).padStart(2, "0")} installations
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {finishedRooms.map((item) => (
                <figure key={item.label}>
                  <div className="relative aspect-[4/3] overflow-hidden border border-line bg-forest">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="photo-grade object-cover"
                    />
                  </div>
                  <figcaption className="mono mt-2 flex items-center justify-between gap-3 text-[9px] tracking-[0.12em] uppercase text-muted">
                    <span>{item.label}</span>
                    <span className="text-muted/70">Photo</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end" data-reveal>
            <Link href="/projects" className="link-underline text-[14px] font-medium">
              See more completed work
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-16 border-t border-line pt-10" data-reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-6">
                <span className="eyebrow text-muted">From the workshop</span>
                <h3 className="h2 mt-4">Demonstrated to the institute.</h3>
                <p className="body-lg mt-5 max-w-lg">
                  At the Nigerian Institute of Building, Imo State Chapter technical workshop
                  in Owerri, the Ephtech team installed the Olavic system in front of the
                  room: the frame, the board and the ceiling build.
                </p>
                <p className="mono mt-6 text-[9px] leading-relaxed tracking-[0.14em] uppercase text-muted">
                  Practical demonstration · NIOB Imo State Chapter
                </p>
              </div>

              <figure className="mx-auto w-full max-w-[320px] lg:col-span-5 lg:col-start-8">
                <div className="relative aspect-[9/16] overflow-hidden border border-line bg-forest">
                  <video
                    controlsList="nodownload"
                    controls
                    playsInline
                    preload="metadata"
                    poster={cloudinaryImage(
                      "ephtech/assets/images/workshop/olavic-demonstration-poster",
                      "jpg",
                      700,
                    )}
                    className="h-full w-full object-cover"
                    aria-label="Ephtech team demonstrating the Olavic ceiling system at the NIOB Imo State Chapter technical workshop."
                  >
                    <source
                      src={cloudinaryVideo(
                        "ephtech/videos/workshop/olavic-demonstration",
                        "so_0,eo_65,q_auto,f_auto",
                      )}
                      type="video/mp4"
                    />
                  </video>
                </div>
                <figcaption className="mono mt-2 flex items-center justify-between gap-3 text-[9px] tracking-[0.12em] uppercase text-muted">
                  <span>Practical demonstration</span>
                  <span className="text-muted/70">Video</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- featured project ---------------- */}
      <section id="case-study" className="section scroll-mt-24 border-t border-line">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow text-muted">Featured project</span>
                <span className="mono border border-line px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-muted">
                  {assumptaCathedral.status}
                </span>
              </div>
              <h2 className="h2 mt-4">{assumptaCathedral.title}.</h2>
            </div>
            <p className="body-lg lg:col-span-5" data-reveal>
              {assumptaCathedral.summary}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch" data-reveal>
            <figure className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden border border-line bg-forest lg:mr-0 lg:ml-auto">
                <video controlsList="nodownload"
                  controls
                  playsInline
                  preload="metadata"
                  poster={assumptaCathedral.walkthrough.image}
                  className="h-full w-full object-cover"
                  aria-label={assumptaCathedral.walkthrough.alt}
                >
                  <source src={assumptaCathedral.walkthrough.video} type="video/mp4" />
                </video>
                <span className="mono pointer-events-none absolute top-3 left-3 bg-forest/70 px-2 py-1 text-[9px] tracking-[0.14em] whitespace-nowrap uppercase text-paper backdrop-blur-sm">
                  Walkthrough
                  {assumptaCathedral.walkthrough.duration
                    ? ` · ${assumptaCathedral.walkthrough.duration}`
                    : ""}
                </span>
              </div>
              <figcaption className="mono mx-auto mt-3 flex max-w-[380px] items-center justify-between gap-4 text-[9px] tracking-[0.14em] uppercase text-muted lg:mr-0 lg:ml-auto">
                <span>{assumptaCathedral.walkthrough.label}</span>
                <span>{assumptaCathedral.location}</span>
              </figcaption>
            </figure>

            <div className="flex flex-col bg-forest p-6 text-paper sm:p-8 lg:col-span-7 lg:p-10">
              <div className="flex items-start justify-between gap-4 border-b border-paper/15 pb-4">
                <div>
                  <span className="mono text-[10px] tracking-[0.16em] uppercase text-amber/80">
                    Client
                  </span>
                  <p className="mt-2 font-display text-2xl font-medium tracking-[-0.03em]">
                    {assumptaCathedral.client}
                  </p>
                  <p className="mono mt-1 text-[10px] tracking-[0.12em] uppercase text-paper/50">
                    {assumptaCathedral.location}
                  </p>
                </div>
                <span className="mono shrink-0 border border-paper/20 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-paper/60">
                  {assumptaCathedral.status}
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <dt className="mono text-[9px] tracking-[0.14em] uppercase text-paper/45">
                    Scope
                  </dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-paper/75">
                    {assumptaCathedral.scope}
                  </dd>
                </div>
                <div>
                  <dt className="mono text-[9px] tracking-[0.14em] uppercase text-paper/45">
                    Product
                  </dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-paper/75">
                    {assumptaCathedral.product}
                  </dd>
                </div>
                {assumptaCathedral.completed ? (
                  <div>
                    <dt className="mono text-[9px] tracking-[0.14em] uppercase text-paper/45">
                      Completed
                    </dt>
                    <dd className="mt-1 text-[13px] leading-relaxed text-paper/75">
                      {assumptaCathedral.completed}
                    </dd>
                  </div>
                ) : null}
                {assumptaCathedral.duration ? (
                  <div>
                    <dt className="mono text-[9px] tracking-[0.14em] uppercase text-paper/45">
                      Programme
                    </dt>
                    <dd className="mt-1 text-[13px] leading-relaxed text-paper/75">
                      {assumptaCathedral.duration}
                    </dd>
                  </div>
                ) : null}
              </dl>

              <div className="mt-5 border-t border-paper/15 pt-4">
                <span className="mono text-[9px] tracking-[0.14em] uppercase text-paper/45">
                  Result
                </span>
                <p className="mt-2 text-[13px] leading-relaxed text-paper/75">
                  {assumptaCathedral.result[0]}
                </p>
              </div>

              <div className="mt-5 border-t border-paper/15 pt-4">
                <p className="text-[14px] leading-relaxed text-paper/80">
                  {assumptaCathedral.walkthroughNote}
                </p>
                <p className="mono mt-2 text-[9px] tracking-[0.14em] uppercase text-paper/45">
                  From the client walkthrough
                </p>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
                <QuoteButton className="btn btn-primary" message={WHATSAPP_MESSAGES.general}>
                  Discuss a similar project
                  <WhatsApp className="h-4 w-4" />
                </QuoteButton>
                <Link
                  href={caseStudyHref(assumptaCathedral)}
                  className="link-underline text-[14px] font-medium text-paper"
                >
                  Read the full case study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-line pt-8" data-reveal>
            <div className="flex items-center justify-between gap-4">
              <span className="mono text-[10px] tracking-[0.14em] uppercase text-forest">
                During
              </span>
              <span className="mono text-[9px] tracking-[0.14em] uppercase text-muted">
                On site · 0{assumptaCathedral.during.length}
              </span>
            </div>

            <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="flex flex-wrap justify-center gap-5 sm:justify-start lg:col-span-8">
                {assumptaCathedral.during.map((clip) => (
                  <figure key={clip.label} className="w-full max-w-[300px]">
                    <div className="relative aspect-[4/5] overflow-hidden border border-line bg-forest">
                      {clip.video ? (
                        <video controlsList="nodownload"
                          controls
                          playsInline
                          preload="metadata"
                          poster={clip.image}
                          className="h-full w-full object-cover"
                          aria-label={clip.alt}
                        >
                          <source src={clip.video} type="video/mp4" />
                        </video>
                      ) : (
                        <Image
                          src={clip.image}
                          alt={clip.alt}
                          fill
                          sizes="300px"
                          className="photo-grade object-cover"
                        />
                      )}
                    </div>
                    <figcaption className="mono mt-2 text-[9px] tracking-[0.12em] uppercase text-muted">
                      {clip.label}
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="lg:col-span-4 lg:pt-2">
                <p className="text-[13px] leading-relaxed text-muted">
                  On-site media from the ceiling installation and the kitchen fit-out. The
                  completed walkthrough is above.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- specification ---------------- */}
      <section id="specification" className="section scroll-mt-24 border-y border-line bg-paper-2">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5" data-reveal>
              <span className="eyebrow text-muted">Specification</span>
              <h2 className="h2 mt-4">
                Confirmed,
                <br />
                not assumed.
              </h2>
              <p className="body-lg mt-5 max-w-md">
                Only verified figures are published here. The full schedule is issued with your
                quotation and material take-off.
              </p>
              <a
                href="/ephtech-company-profile.pdf"
                download
                className="link-underline mt-6 inline-flex text-[14px] font-medium"
              >
                Download company profile
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-line">
                {confirmedSpecs.map((spec) => (
                  <div
                    key={spec.key}
                    className="flex items-baseline justify-between gap-6 border-b border-line py-5"
                    data-reveal
                  >
                    <span className="mono text-[10px] tracking-[0.14em] uppercase text-muted">
                      {spec.label}
                    </span>
                    <span className="font-display text-xl font-medium tracking-[-0.02em]">
                      {formatSpec(spec)}
                    </span>
                  </div>
                ))}
                <div className="flex items-baseline justify-between gap-6 border-b border-line py-5" data-reveal>
                  <span className="mono text-[10px] tracking-[0.14em] uppercase text-muted">
                    Category
                  </span>
                  <span className="max-w-[60%] text-right font-display text-xl font-medium tracking-[-0.02em]">
                    {product.category}
                  </span>
                </div>
              </div>
              <p className="mono mt-5 text-[10px] leading-relaxed tracking-[0.12em] uppercase text-muted">
                Panel dimensions and thickness are confirmed in writing before dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- faq ---------------- */}
      <section id="faq" className="section scroll-mt-24">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4" data-reveal>
              <span className="eyebrow text-muted">Questions</span>
              <h2 className="h2 mt-5">Before you specify.</h2>
              <p className="body-lg mt-5 max-w-sm">
                Straight answers on delivery, samples, installation, pricing and coverage.
              </p>
            </div>
            <div className="lg:col-span-8">
              {faqs.map((faq) => (
                <details key={faq.q} className="group border-t border-line py-5" data-reveal>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-xl font-medium tracking-[-0.025em] [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <Plus className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">{faq.a}</p>
                </details>
              ))}
              <div className="border-t border-line pt-5">
                <Link href="/contact" className="link-underline text-[14px] font-medium">
                  Ask something else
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
                Specify it once.
                <br />
                Build it right.
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-forest/70">
                Send drawings for a material take-off, or request a sample and compare the system
                yourself.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4" data-reveal>
              <QuoteButton className="btn btn-dark w-full" message={WHATSAPP_MESSAGES.system}>
                Request the system
                <WhatsApp className="h-4 w-4" />
              </QuoteButton>
              <a
                href={whatsappHref(WHATSAPP_MESSAGES.sample)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost w-full border-forest/25 text-forest hover:border-forest hover:bg-forest hover:text-paper"
              >
                Ask for a sample
                <WhatsApp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
