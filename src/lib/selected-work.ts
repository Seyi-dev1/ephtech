import type { ServiceGalleryItem } from "@/components/service-gallery-carousel";
import { cloudinaryVideo } from "@/lib/cloudinary";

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
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143065/ephtech/media/finish-interiors/video-04.jpg",
    video: cloudinaryVideo("ephtech/videos/finish-interiors/04"),
    alt: "Completed cathedral ceiling video.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143070/ephtech/media/finish-interiors/video-06.jpg",
    video: cloudinaryVideo("ephtech/videos/finish-interiors/06"),
    alt: "Completed kitchen and ceiling video.",
    note: "Completed work",
  },
  {
    image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143105/ephtech/media/selected-work/video-01.jpg",
    video: cloudinaryVideo("ephtech/videos/selected-work/exterior"),
    alt: "Completed residential exterior video.",
    note: "Completed work",
  },
];
