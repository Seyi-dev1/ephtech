import MediaCarousel, { type MediaCarouselItem } from "@/components/media-carousel";

export type OlavicInstallationClip = MediaCarouselItem;

export default function OlavicMediaGallery({
  installation,
}: {
  installation: OlavicInstallationClip[];
}) {
  return (
    <MediaCarousel
      items={installation}
      ariaLabel="Olavic installation media"
      countLabel="From site"
    />
  );
}
