import Image from "next/image";

type OrgLogoProps = {
  src: string;
  alt: string;
  size?: number;
};

export function OrgLogo({ src, alt, size = 48 }: OrgLogoProps) {
  return (
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-background p-2">
      <Image
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="max-h-10 w-auto object-contain"
        style={{ width: "auto" }}
      />
    </div>
  );
}
