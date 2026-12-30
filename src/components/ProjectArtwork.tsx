import Image from "next/image";

interface ProjectArtworkProps {
  imagePath: string;
  name: string;
  inModal?: boolean;
  priority?: boolean;
}

export function ProjectArtwork({
  imagePath,
  name,
  inModal = false,
  priority = false,
}: ProjectArtworkProps) {
  return (
    <div
      aria-label={`${name} visual preview`}
      className="relative aspect-[16/9] w-full overflow-hidden bg-[#100F0E]"
    >
      <Image
        src={imagePath}
        alt={`${name} — project showcase`}
        fill
        priority={priority}
        sizes={
          inModal
            ? "(max-width: 767px) 94vw, (max-width: 1279px) 90vw, 1140px"
            : "(max-width: 539px) 92vw, (max-width: 1023px) 46vw, 320px"
        }
        className="object-cover object-center"
      />
      {/* Subtle studio blend + crystal OLED top-sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0E0D]/65 via-transparent to-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
      />
    </div>
  );
}
