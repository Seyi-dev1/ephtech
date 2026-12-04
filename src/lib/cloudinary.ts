const CLOUDINARY_CLOUD_NAME = "drikcqdzp";

export function cloudinaryVideo(
  publicId: string,
  transform: string = "q_auto,f_auto",
) {
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload/${transform}/${publicId}.mp4`;
}

export function cloudinaryImage(
  publicId: string,
  format: "jpg" | "png" = "jpg",
  width?: number,
) {
  const transform = width ? `q_auto,f_auto,w_${width}` : "q_auto,f_auto";
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transform}/${publicId}.${format}`;
}
