import Image from "next/image";

/** Shared sizing, matching the existing public-page banners. */
export function PageHero({
  src,
  alt,
  home = false,
  overlayClassName,
}: {
  src: string;
  alt: string;
  home?: boolean;
  overlayClassName?: string;
}) {
  return (
    <div
      className={`relative w-full h-[25vh] md:h-[35vh] ${home ? "lg:h-[60vh]" : "lg:h-[50vh]"}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        priority
        className="object-cover"
      />
      {overlayClassName && (
        <div className={overlayClassName} aria-hidden="true" />
      )}
    </div>
  );
}
