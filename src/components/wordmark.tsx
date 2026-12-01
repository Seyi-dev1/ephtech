import Image from "next/image";
import { cloudinaryImage } from "@/lib/cloudinary";

const logoColor = cloudinaryImage("ephtech/assets/images/ephtech-logo-color", "png");
const logoLight = cloudinaryImage("ephtech/assets/images/ephtech-logo-light", "png");

type Props = {
  light?: boolean;
  className?: string;
};

export default function Wordmark({ light = false, className = "" }: Props) {
  return (
    <Image
      src={light ? logoLight : logoColor}
      alt=""
      fill
      sizes="132px"
      className={`object-contain object-left ${className}`}
      priority
    />
  );
}
