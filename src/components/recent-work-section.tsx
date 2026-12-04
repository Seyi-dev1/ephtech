import Link from "next/link";
import type { RecentWorkProject } from "@/lib/recent-work";
import { ArrowUpRight } from "@/components/icons";

type Props = {
  projects: RecentWorkProject[];
};

export default function RecentWorkSection({ projects }: Props) {
  if (projects.length === 0) return null;

  return (
    <section
      id="recent-activity"
      className="section scroll-mt-24 border-t border-line bg-paper"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow text-muted">Recent activity</span>
              <span className="mono inline-flex items-center gap-2 border border-line bg-paper-2 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden="true" />
                Updated {projects[0].updated}
              </span>
            </div>
            <h2 className="h2 mt-4 max-w-2xl">What the sites are telling us.</h2>
          </div>
          <p className="body-lg max-w-sm md:text-right" data-reveal>
            Some work is too early for a case study, and too important to leave off the
            site. These are field notes from projects in progress.
          </p>
        </div>

        {projects.map((project, projectIndex) => {
          const projectNumber = String(projectIndex + 1).padStart(2, "0");
          const reversed = projectIndex % 2 === 1;

          return (
            <div
              key={project.slug}
              className={projectIndex === 0 ? "mt-12" : "mt-16"}
            >
              <article
                className="overflow-hidden border border-line bg-forest"
                data-reveal
              >
                <div className="grid lg:grid-cols-12">
                  <figure
                    className={`flex flex-col lg:col-span-7 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[16/10] bg-forest lg:aspect-auto lg:min-h-[520px] lg:flex-1">
                      <video
                        controlsList="nodownload"
                        controls
                        muted
                        playsInline
                        preload="metadata"
                        poster={project.hero.image}
                        className="h-full w-full object-cover"
                        aria-label={project.hero.alt}
                      >
                        <source src={project.hero.video} type="video/mp4" />
                      </video>
                      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
                        <span className="mono bg-paper/92 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-ink">
                          Site film / {projectNumber}
                        </span>
                        <span className="mono bg-forest/75 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-paper backdrop-blur-sm">
                          {project.hero.duration}
                        </span>
                      </div>
                    </div>
                    <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-paper/12 px-4 py-3">
                      <span className="font-display text-[15px] font-medium tracking-[-0.01em] text-paper">
                        {project.hero.title}
                      </span>
                      <span className="mono text-[9px] tracking-[0.12em] uppercase text-paper/45">
                        {project.hero.note}
                      </span>
                    </figcaption>
                  </figure>

                  <div
                    className={`p-6 sm:p-8 lg:col-span-5 lg:p-10 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="mono text-[10px] tracking-[0.16em] uppercase text-amber">
                        Project {projectNumber}
                      </span>
                      <span className="mono inline-flex items-center gap-2 text-[9px] tracking-[0.14em] uppercase text-paper/50">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-amber"
                          aria-hidden="true"
                        />
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[0.95] font-medium tracking-[-0.04em] text-paper">
                      {project.name}
                    </h3>
                    <p className="mono mt-2 text-[10px] tracking-[0.14em] uppercase text-paper/45">
                      {project.location}
                    </p>
                    {project.client ? (
                      <p className="mt-1 text-[13px] leading-relaxed text-paper/55">
                        For the {project.client}
                      </p>
                    ) : null}
                    <p className="mt-5 text-[14px] leading-relaxed text-paper/65">
                      {project.summary}
                    </p>

                    <dl className="mt-7 grid grid-cols-2 gap-px border border-paper/12 bg-paper/12">
                      {project.facts.map((fact) => (
                        <div key={fact.label} className="bg-forest p-3">
                          <dt className="mono text-[8px] tracking-[0.14em] uppercase text-paper/40">
                            {fact.label}
                          </dt>
                          <dd className="mt-1.5 text-[12px] leading-snug text-paper/80">
                            {fact.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-7 border-t border-paper/12 pt-5">
                      <span className="mono text-[9px] tracking-[0.14em] uppercase text-amber/80">
                        Current scope
                      </span>
                      <ol className="mt-3 space-y-3">
                        {project.scope.map((item, index) => (
                          <li
                            key={item}
                            className="grid grid-cols-[1.25rem_1fr] gap-2 text-[13px] leading-relaxed text-paper/65"
                          >
                            <span className="mono pt-1 text-[9px] text-paper/35">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-7 inline-flex items-center gap-2 border-b border-amber/40 pb-1 text-[13px] font-medium text-amber transition-colors hover:border-amber hover:text-paper"
                    >
                      Discuss a project like this
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>

              <div className="mt-10" data-reveal>
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
                  <div>
                    <span className="mono text-[10px] tracking-[0.14em] uppercase text-muted">
                      From the site log
                    </span>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">
                      Short clips, logged as the work happens.
                    </p>
                  </div>
                  <span className="mono text-[9px] tracking-[0.12em] uppercase text-muted">
                    {String(project.log.length).padStart(2, "0")} clips · played on
                    request
                  </span>
                </div>

                {project.log.length === 1 ? (
                  <div className="mt-6 grid gap-5 lg:grid-cols-12">
                    <figure className="lg:col-span-8">
                      <div className="relative aspect-[16/9] overflow-hidden bg-forest">
                        <video
                          controlsList="nodownload"
                          controls
                          muted
                          playsInline
                          preload="none"
                          poster={project.log[0].image}
                          className="h-full w-full object-cover"
                          aria-label={project.log[0].alt}
                        >
                          <source src={project.log[0].video} type="video/mp4" />
                        </video>
                        <span className="mono pointer-events-none absolute top-3 left-3 z-10 bg-paper/92 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-ink">
                          01
                        </span>
                        <span className="mono pointer-events-none absolute top-3 right-3 z-10 bg-forest/75 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-paper backdrop-blur-sm">
                          {project.log[0].duration}
                        </span>
                      </div>
                      <figcaption className="mt-3">
                        <h3 className="font-display text-lg font-medium tracking-[-0.02em]">
                          {project.log[0].title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted">
                          {project.log[0].note}
                        </p>
                      </figcaption>
                    </figure>

                    <aside className="flex flex-col justify-between border border-line bg-paper-2 p-5 lg:col-span-4">
                      <div>
                        <span className="mono text-[9px] tracking-[0.14em] uppercase text-muted">
                          Next on site
                        </span>
                        <p className="mt-3 font-display text-[clamp(1.3rem,2vw,1.7rem)] leading-[1.1] tracking-[-0.025em]">
                          {project.nextStage ?? "The next stage of the work."}
                        </p>
                      </div>
                      <p className="mt-6 text-[13px] leading-relaxed text-muted">
                        More clips will be added as the work moves to the next stage.
                      </p>
                    </aside>
                  </div>
                ) : (
                  <div className="mt-6 grid gap-5 sm:grid-cols-3" data-reveal-group>
                    {project.log.map((clip, index) => (
                      <figure key={clip.title}>
                        <div
                          className={`relative overflow-hidden bg-forest ${
                            clip.orientation === "landscape"
                              ? "aspect-[16/10]"
                              : "aspect-[3/4]"
                          }`}
                        >
                          <video
                            controlsList="nodownload"
                            controls
                            muted
                            playsInline
                            preload="none"
                            poster={clip.image}
                            className="h-full w-full object-cover"
                            aria-label={clip.alt}
                          >
                            <source src={clip.video} type="video/mp4" />
                          </video>
                          <span className="mono pointer-events-none absolute top-3 left-3 z-10 bg-paper/92 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-ink">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="mono pointer-events-none absolute top-3 right-3 z-10 bg-forest/75 px-2 py-1 text-[9px] tracking-[0.14em] uppercase text-paper backdrop-blur-sm">
                            {clip.duration}
                          </span>
                        </div>
                        <figcaption className="mt-3">
                          <h3 className="font-display text-lg font-medium tracking-[-0.02em]">
                            {clip.title}
                          </h3>
                          <p className="mt-1 text-[13px] leading-relaxed text-muted">
                            {clip.note}
                          </p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div
          className="mt-12 grid gap-5 border-y border-line bg-paper-2 px-5 py-7 sm:px-7 lg:grid-cols-12 lg:items-center lg:gap-8"
          data-reveal
        >
          <div className="lg:col-span-2">
            <span className="mono text-[9px] tracking-[0.14em] uppercase text-muted">
              Site principle
            </span>
          </div>
          <p className="font-display text-[clamp(1.4rem,2.6vw,2.2rem)] leading-[1.1] tracking-[-0.03em] lg:col-span-10">
            The work you cannot see is the work that decides how long the finish
            lasts.
          </p>
        </div>
      </div>
    </section>
  );
}
