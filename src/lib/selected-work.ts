import type { ServiceGalleryItem } from "@/components/service-gallery-carousel";
import { cloudinaryImage, cloudinaryVideo } from "@/lib/cloudinary";

export const selectedWork: ServiceGalleryItem[] = [
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142957/ephtech/media/finish-interiors/02.jpg",
    alt: "Finished living room with a panel wall and a white ceiling.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142962/ephtech/media/finish-interiors/04.jpg",
    alt: "Completed office interior with a suspended ceiling and wall panels.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142984/ephtech/media/finish-interiors/14.jpg",
    alt: "Formal living room with a detailed ceiling and curtains.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142992/ephtech/media/finish-interiors/18.jpg",
    alt: "Staircase with a panelled wall and concealed lighting.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142990/ephtech/media/finish-interiors/17.jpg",
    alt: "Cathedral ceiling with a feature cross.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142995/ephtech/media/finish-interiors/19.jpg",
    alt: "White ceiling with concealed linear lighting and a pendant.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142996/ephtech/media/finish-interiors/20.jpg",
    alt: "Ceiling with concealed LED lighting and a central pendant.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143079/ephtech/media/selected-work/01.jpg",
    alt: "Completed brick duplex with a gated frontage.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143082/ephtech/media/selected-work/02.jpg",
    alt: "Completed residence with ornate facade detailing.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143084/ephtech/media/selected-work/03.jpg",
    alt: "Completed white residential building with a gated frontage.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143086/ephtech/media/selected-work/04.jpg",
    alt: "Completed residence with a red roof and landscaped frontage.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143088/ephtech/media/selected-work/05.jpg",
    alt: "Completed beige building with tall arched windows and a balcony.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143090/ephtech/media/selected-work/06.jpg",
    alt: "Completed building with a blue roof and an Ephtech sign.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143096/ephtech/media/selected-work/09.jpg",
    alt: "Completed two-storey building with columns and a paved forecourt.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143007/ephtech/media/finish-interiors/25.jpg",
    alt: "Double-height stair hall with a winding staircase and chandelier.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143006/ephtech/media/finish-interiors/24.jpg",
    alt: "Staircase with a decorative balustrade under blue accent lighting.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143051/ephtech/media/finish-interiors/47.jpg",
    alt: "Double-height reception hall with a chandelier and feature staircase.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143040/ephtech/media/finish-interiors/41.jpg",
    alt: "Built-in media wall with display niches and a television.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143092/ephtech/media/selected-work/07.jpg",
    alt: "Completed two-storey house with a hipped roof and balconies.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143100/ephtech/media/selected-work/11.jpg",
    alt: "Completed courtyard with a patterned painted floor.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143101/ephtech/media/selected-work/12.jpg",
    alt: "Completed boundary fence with brick piers and an iron gate.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143103/ephtech/media/selected-work/13.jpg",
    alt: "Completed tiled driveway and courtyard.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/media/finish-interiors/video-04", "jpg", 600),
    video: cloudinaryVideo("ephtech/videos/finish-interiors/04"),
    alt: "Completed cathedral ceiling video.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/media/finish-interiors/video-06", "jpg", 600),
    video: cloudinaryVideo("ephtech/videos/finish-interiors/06"),
    alt: "Completed kitchen and ceiling video.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/media/selected-work/video-01", "jpg", 600),
    video: cloudinaryVideo("ephtech/videos/selected-work/exterior"),
    alt: "Completed residential exterior video.",
    note: "Completed work",
  },
];

// Keep the homepage strip to finished, high-resolution work only.
// Low-resolution phone shots, weak clips and partial installs stay in the full /projects archive.
// Videos are spaced through the strip so stills and clips alternate.
export const homeSelectedWork: ServiceGalleryItem[] = [
  selectedWork[9], // white residential building
  selectedWork[0], // finished living room
  {
    image: cloudinaryImage(
      "ephtech/assets/images/finishings/olavic-ceilings/living-room-media-wall",
      "jpg",
      900,
    ),
    alt: "Completed living room with a layered cove ceiling, concealed lighting and a feature media wall.",
    note: "Completed work",
  },
  selectedWork[3], // staircase with panelled wall
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/hallway-interior"),
    video: cloudinaryVideo("ephtech/videos/finishings/interior-walkthrough-nov-26"),
    alt: "Walkthrough video of a completed interior hallway and stair area.",
    note: "Completed work",
  },
  selectedWork[1], // completed office interior
  selectedWork[16], // double-height reception hall
  selectedWork[11], // beige building with arched windows
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/decorative-doorway"),
    video: cloudinaryVideo("ephtech/videos/finishings/finishing-walkthrough-dec-1"),
    alt: "Walkthrough video showing interior finishing work.",
    note: "Completed work",
  },
  selectedWork[13], // two-storey building with columns
  selectedWork[18], // two-storey house with balconies
  {
    image: cloudinaryImage("ephtech/assets/images/work-ceiling-detail"),
    alt: "Completed ceiling and wall detail.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/brick-residence"),
    video: cloudinaryVideo("ephtech/videos/finishings/interior-detail-dec-2"),
    alt: "Video showing details of a completed building project.",
    note: "Completed work",
  },
  selectedWork[2], // formal living room
  selectedWork[19], // patterned courtyard
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/hallway-interior"),
    alt: "Finished interior hallway with decorative wall panels and ceiling details.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/furnished-living-room"),
    video: cloudinaryVideo("ephtech/videos/finishings/living-room-walkthrough-dec-2"),
    alt: "Walkthrough video of a furnished living room and finished interior.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/staircase-balustrade"),
    alt: "Interior staircase and upper floor with decorative metal balustrades.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/brick-residence"),
    alt: "Completed residence with brick columns and a paved forecourt.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/brick-apartment"),
    alt: "Completed multi-storey residence with brick facade detailing and paved forecourt.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/ornate-ceiling-detail"),
    video: cloudinaryVideo("ephtech/videos/finishings/ornate-ceiling-detail"),
    alt: "Walkthrough video of a recessed ceiling with gold trim and concealed spotlights.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/finished-corridor"),
    alt: "Finished interior corridor with decorative wall panels and a reception counter.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/grand-staircase"),
    alt: "Grand interior staircase with decorative metal railing and accent lighting.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/decorative-doorway"),
    alt: "Decorative interior doorway with detailed trim and textured wall finishes.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/furnished-home-tour"),
    video: cloudinaryVideo("ephtech/videos/finishings/furnished-home-tour"),
    alt: "Walkthrough video of a furnished home, including a dining area, media wall and bedroom.",
    note: "Completed work",
  },
  {
    image: cloudinaryImage("ephtech/assets/images/finishings/furnished-living-room"),
    alt: "Finished living room with decorative wall panels and furnished seating.",
    note: "Completed work",
  },
];
