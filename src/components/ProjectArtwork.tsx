import Image from "next/image";

interface ProjectArtworkProps {
  imagePath: string;
  name: string;
  inModal?: boolean;
}

export function ProjectArtwork({
  imagePath,
  name,
  inModal = false,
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
        sizes={
          inModal
            ? "(max-width: 639px) 92vw, 640px"
            : "(max-width: 539px) 92vw, (max-width: 1023px) 46vw, 320px"
        }
        className="object-cover object-center"
      />
      {/* Subtle studio blend into dark card surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1815]/55 via-transparent to-transparent"
      />
    </div>
  );
}
