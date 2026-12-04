import { cloudinaryImage, cloudinaryVideo } from "@/lib/cloudinary";

export type RecentWorkMedia = {
  image: string;
  video: string;
  alt: string;
  title: string;
  note: string;
  duration: string;
  orientation?: "landscape" | "portrait";
};

export type RecentWorkProject = {
  slug: string;
  serviceSlug: string;
  name: string;
  location: string;
  client?: string;
  status: string;
  updated: string;
  summary: string;
  scope: string[];
  nextStage?: string;
  facts: { label: string; value: string }[];
  hero: RecentWorkMedia;
  log: RecentWorkMedia[];
};

/**
 * Field notes for work that is still in progress. These are deliberately
 * written as site records rather than case studies: no completed result,
 * client testimonial or final photography is implied.
 */
export const recentWork: RecentWorkProject[] = [
  {
    slug: "obike-ngor-okpuala-rescue",
    serviceSlug: "design-and-building-projects",
    name: "Obike Ngor Okpuala",
    location: "Imo State, Nigeria",
    status: "On site",
    updated: "December 2026",
    summary:
      "A poorly constructed building at Obike Ngor Okpuala is being corrected before any finishing work is allowed to continue. The team is reviewing the existing structure, removing work that cannot be made safe, and rebuilding the affected elements.",
    scope: [
      "Review the existing structure and record the defects.",
      "Correct the ground and cast the new slab.",
      "Rebuild the affected structure and inspect before closing up.",
    ],
    facts: [
      { label: "Stage", value: "Corrective works" },
      { label: "Scope", value: "Structure and groundworks" },
      { label: "Site record", value: "4 clips" },
      { label: "Updated", value: "December 2026" },
    ],
    hero: {
      image: cloudinaryImage(
        "ephtech/assets/images/rescue-mission/slab-pour",
        "jpg",
        1200,
      ),
      video: cloudinaryVideo("ephtech/videos/rescue-mission/slab-pour"),
      alt: "Concrete being placed and levelled on the new slab at Obike Ngor Okpuala.",
      title: "Concrete placement",
      note: "The new slab is poured alongside the existing structure.",
      duration: "00:18",
    },
    log: [
      {
        image: cloudinaryImage(
          "ephtech/assets/images/rescue-mission/structural-inspection",
          "jpg",
          600,
        ),
        video: cloudinaryVideo(
          "ephtech/videos/rescue-mission/structural-inspection",
        ),
        alt: "Underside of an existing concrete slab with props, exposed reinforcement and defective concrete.",
        title: "Structural condition",
        note: "The existing slab and frame are checked for defects before the next stage.",
        duration: "01:19",
        orientation: "portrait",
      },
      {
        image: cloudinaryImage(
          "ephtech/assets/images/rescue-mission/ground-compaction",
          "jpg",
          600,
        ),
        video: cloudinaryVideo(
          "ephtech/videos/rescue-mission/ground-compaction",
        ),
        alt: "Plate compactor working on the laterite formation beside starter bars.",
        title: "Ground preparation",
        note: "The formation is compacted in layers before the new slab is cast.",
        duration: "00:27",
        orientation: "portrait",
      },
      {
        image: cloudinaryImage(
          "ephtech/assets/images/rescue-mission/site-prep",
          "jpg",
          600,
        ),
        video: cloudinaryVideo("ephtech/videos/rescue-mission/site-prep"),
        alt: "Black damp-proof membrane laid over the slab formation with starter bars in place.",
        title: "Damp-proofing",
        note: "Polythene and reinforcement are laid over the prepared formation.",
        duration: "00:23",
        orientation: "portrait",
      },
    ],
  },
  {
    slug: "crown-prince-estate-orji",
    serviceSlug: "design-and-building-projects",
    name: "Crown Prince Estate, Orji",
    location: "Orji, Imo State",
    client: "Obikaonu family",
    status: "On site",
    updated: "December 2026",
    summary:
      "A new family home at Crown Prince Estate, Orji, for the Obikaonu family. The plot has been cleared and set out, and the ground is being prepared for the foundation.",
    scope: [
      "Clear and set out the building footprint.",
      "Excavate and prepare the ground for the foundation.",
      "Cast the foundation and build to the next inspection.",
    ],
    nextStage: "Foundation excavation and first inspection",
    facts: [
      { label: "Type", value: "New family home" },
      { label: "Stage", value: "Site preparation" },
      { label: "Scope", value: "Setting out and groundworks" },
      { label: "Updated", value: "December 2026" },
    ],
    hero: {
      image: cloudinaryImage(
        "ephtech/assets/images/obikaonu-estate/groundworks",
        "jpg",
        1200,
      ),
      video: cloudinaryVideo("ephtech/videos/obikaonu-estate/groundworks"),
      alt: "Ephtech site team setting out and preparing ground at Crown Prince Estate, Orji.",
      title: "Groundworks begin",
      note: "The team sets out the footprint and opens the ground.",
      duration: "00:31",
    },
    log: [
      {
        image: cloudinaryImage(
          "ephtech/assets/images/obikaonu-estate/site-setting-out",
          "jpg",
          900,
        ),
        video: cloudinaryVideo(
          "ephtech/videos/obikaonu-estate/site-setting-out",
        ),
        alt: "Cleared building plot with setting-out strings, boundary wall and neighbouring houses.",
        title: "Cleared and set out",
        note: "The plot is cleared and the building line is set out from the boundary.",
        duration: "00:14",
        orientation: "landscape",
      },
    ],
  },
];

export const getRecentWorkForService = (serviceSlug: string) =>
  recentWork.filter((project) => project.serviceSlug === serviceSlug);
