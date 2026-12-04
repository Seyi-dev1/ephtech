import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { cloudinaryImage, cloudinaryVideo } from "@/lib/cloudinary";

const companyHero = cloudinaryImage("ephtech/assets/images/company-hero");

export default function CompanyHero() {
  return (
    <section
      id="top"
      className="hero-image hero-image--video relative isolate overflow-hidden bg-forest text-paper"
    >
      <div className="hero-image__media" aria-hidden="true">
        <Image
          src={companyHero}
          alt=""
          fill
          priority
          sizes="(max-width: 640px) 300vw, (max-width: 1023px) 180vw, 100vw"
          className="hero-image__poster"
        />
        <video controlsList="nodownload"
          className="hero-image__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={cloudinaryImage("ephtech/videos/company-hero-poster", "jpg", 1600)}
          aria-hidden="true"
        >
          <source
            src={cloudinaryVideo("ephtech/videos/company-hero", "q_auto:eco,w_1280,f_auto")}
            type="video/mp4"
          />
        </video>
      </div>
      <div className="hero-image__wash" aria-hidden="true" />
      <div className="hero-image__grain" aria-hidden="true" />

      <div className="hero-image__viewport relative z-10 flex flex-col">
        <div className="shell flex flex-1 flex-col pt-[clamp(120px,16vh,180px)]">
          <div className="hero-image__locations" data-hero-fade>
            Lagos, Owerri and Aba
          </div>

          <div className="hero-image__body mt-auto grid gap-10 pt-10 pb-[clamp(140px,22vh,220px)] lg:grid-cols-12 lg:items-end lg:gap-7 lg:pb-[clamp(90px,14vh,150px)]">
            <div className="lg:col-span-9">
              <span
                className="mono mb-5 block text-[10px] tracking-[0.16em] uppercase text-paper/55"
                data-hero-fade
              >
                Ephtech International Limited · RC 1216055
              </span>
              <h1 className="hero-image__title" aria-label="Success through Excellence">
                <span className="hero-image__line">
                  <span data-hero-line>Success</span>
                </span>
                <span className="hero-image__line">
                  <span data-hero-line>
                    through <em>Excellence</em>
                  </span>
                </span>
              </h1>

              <p className="hero-image__lede mt-6">
                Ephtech International Ltd plans, builds, finishes, supplies materials and
                develops property across Nigeria for lasting value.
              </p>

              <div
                data-hero-fade
                className="hero-image__actions mt-7 flex flex-wrap items-center gap-x-4 gap-y-3"
              >
                <Link
                  href="/services"
                  className="btn btn-primary w-full justify-center sm:w-auto"
                >
                  Explore our services
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/projects"
                  className="btn btn-light w-full justify-center gap-2 sm:w-auto"
                >
                  See our work
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="mono absolute right-[clamp(20px,4vw,64px)] bottom-[clamp(24px,4vw,44px)] z-10 text-[9px] tracking-[0.14em] uppercase text-paper/70">
        Illustrative brand imagery
      </span>
    </section>
  );
}
