import { cloudinaryVideo } from "@/lib/cloudinary";

export type CaseStudyMedia = {
  image: string;
  video?: string;
  alt: string;
  label: string;
  kind: "Video" | "Photo";
  duration?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  location: string;
  product: string;
  scope: string;
  status: string;
  summary: string;
  lede: string;
  overviewTitle: string;
  overview: string[];
  approachTitle: string;
  approachLede: string;
  approach: string[];
  result: string[];
  highlights: string[];
  walkthroughNote: string;
  walkthrough: CaseStudyMedia;
  during: CaseStudyMedia[];
  serviceSlugs: string[];
  /**
   * Only publish a quote when the client has approved the exact wording and
   * attribution. Until then the page uses narrative copy, never a
   * testimonial-style blockquote.
   */
  quote?: { text: string; attribution: string };
  /** Only render when the completion date is confirmed with the client. */
  completed?: string;
  /** Only render when the programme is confirmed with the client. */
  duration?: string;
};

export const assumptaCathedral: CaseStudy = {
  slug: "assumpta-cathedral-kitchen",
  title: "Assumpta Catholic Cathedral, Owerri",
  client: "Assumpta Catholic Cathedral",
  location: "Owerri, Imo State",
  product: "Olavic dry wall and ceiling system",
  scope: "Kitchen walls and ceiling, cabinetry and sink area",
  status: "Completed",
  summary:
    "A completed kitchen fit-out in Olavic for Assumpta Catholic Cathedral, in Owerri, Imo State.",
  lede: "The kitchen was finished in Olavic, the dry wall and ceiling system Ephtech supplies and installs. The board carries the walls, ceiling and cabinetry, with the sink area detailed as part of the same scheme.",
  overviewTitle: "A kitchen finished in Olavic.",
  overview: [
    "The scope covers the kitchen walls, ceiling, cabinetry and sink area. The work is recorded as one fit-out rather than a set of separate trades.",
    "Olavic board is used for the walls and ceiling and for the cabinetry. The finished room pairs the board with gold cabinetry, marble-look wall finishes and linear LED lighting.",
  ],
  approachTitle: "One system, wall to cabinet.",
  approachLede:
    "The walls, ceiling and joinery are all Olavic, so the finish reads as one scheme across the room.",
  approach: [
    "The walls and ceiling are built on a metal frame and closed in Olavic board, then jointed and finished ready for paint.",
    "The cabinetry uses the same board, so the walls, ceiling and joinery share one system and one finish.",
  ],
  result: [
    "Four elements were completed as one scheme: walls, ceiling, cabinetry and sink area.",
    "The completed kitchen is recorded in the walkthrough above. The on-site media below shows the ceiling installation and the fit-out in progress.",
  ],
  highlights: [
    "Olavic board for the kitchen walls and ceiling",
    "Cabinetry built with Olavic board",
    "Gold cabinetry, marble-look finishes and linear LED lighting",
    "Sink area detailed as part of the scheme",
  ],
  walkthroughNote:
    "The client walkthrough describes Olavic board across the kitchen walls, ceiling and cabinets, with the sink area finished as part of the scheme.",
  walkthrough: {
    image:
      "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142889/ephtech/media/case-studies/assumpta-cathedral/kitchen-walkthrough-poster.jpg",
    video: cloudinaryVideo(
      "ephtech/videos/case-studies/assumpta-cathedral/kitchen-walkthrough",
    ),
    alt: "Completed kitchen walkthrough with gold cabinetry and marble finishes.",
    label: "Completed kitchen walkthrough",
    kind: "Video",
    duration: "02:09",
  },
  during: [
    {
      image:
        "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143119/ephtech/videos/olavic-install-02-poster.jpg",
      video: cloudinaryVideo("ephtech/videos/olavic/install-02"),
      alt: "Ceiling installation in progress, with the metal frame and boards being fixed.",
      label: "Ceiling installation",
      kind: "Video",
    },
    {
      image:
        "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142887/ephtech/media/case-studies/assumpta-cathedral/kitchen-during.jpg",
      alt: "Kitchen during the fit-out, with marble walls, ceiling coves and open shelving in progress.",
      label: "Kitchen fit-out",
      kind: "Photo",
    },
  ],
  serviceSlugs: ["interior-finishing"],
};

export const caseStudies: CaseStudy[] = [assumptaCathedral];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);

export const caseStudyHref = (study: CaseStudy) => `/projects/${study.slug}`;
