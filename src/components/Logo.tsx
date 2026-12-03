import Image from "next/image";

export default function Logo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/photos/logo.webp"
      alt="1:16 Church logo: Be Holy For I Am Holy, 1 Peter 1:16"
      width={288}
      height={288}
      sizes="(min-width: 640px) 240px, 160px"
      className={className}
      priority={priority}
    />
  );
}
