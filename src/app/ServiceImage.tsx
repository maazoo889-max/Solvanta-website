import Image from "next/image";

export default function ServiceImage({
  photo,
  alt,
  sizes = "(max-width: 740px) 100vw, 48vw",
  hero = false,
}: {
  photo: string;
  alt: string;
  sizes?: string;
  hero?: boolean;
}) {
  const src = "/images/services/" + photo + ".webp";
  if (process.env.SOLVANTA_STANDALONE === "true") {
    return <img src={src} alt={alt} loading={hero ? "eager" : "lazy"} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={
        photo === "pv-module-installation" || photo === "torque-verification"
          ? 1280
          : 1664
      }
      height={
        photo === "pv-module-installation" || photo === "torque-verification"
          ? 720
          : 936
      }
      sizes={sizes}
      preload={hero}
    />
  );
}
