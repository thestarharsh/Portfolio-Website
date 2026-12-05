import Image from "next/image";

interface AvengersEmblemProps {
  className?: string;
  detailed?: boolean;
}

/**
 * Exact official Avengers: Doomsday "A" emblem artwork.
 */
export function AvengersEmblem({
  className = "size-10",
  detailed = true,
}: AvengersEmblemProps) {
  return (
    <Image
      src="/avengers-doomsday-logo.png"
      alt="Avengers: Doomsday Emblem"
      width={detailed ? 740 : 128}
      height={detailed ? 740 : 128}
      priority={detailed}
      className={`select-none object-contain ${className}`}
      style={{
        WebkitMaskImage:
          "radial-gradient(ellipse 47% 49% at 50% 52%, black 62%, transparent 96%)",
        maskImage:
          "radial-gradient(ellipse 47% 49% at 50% 52%, black 62%, transparent 96%)",
      }}
    />
  );
}
