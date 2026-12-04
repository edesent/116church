import Image from "next/image";

export default function Wordmark({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/photos/wordmark.webp"
      alt="1:16 Church"
      width={1500}
      height={500}
      sizes="(min-width: 640px) 180px, 120px"
      className={className}
      priority={priority}
    />
  );
}
