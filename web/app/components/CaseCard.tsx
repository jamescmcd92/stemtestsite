import Image from "next/image";
import Link from "next/link";

import Tag from "@/app/components/Tag";

type CaseCardProps = {
  title: string;
  tag: string;
  imageSrc?: string | null;
  href?: string;
};

export default function CaseCard({
  title,
  tag,
  imageSrc,
  href = "#",
}: CaseCardProps) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={href}
        className="block overflow-hidden rounded-[8px] hover-soft border border-stem-line bg-stem-card shadow-sm"
      >
        <div className="relative h-52 w-full">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw"
            />
          ) : (
            <div className="h-full w-full bg-stem-line/70" />
          )}
        </div>
      </Link>
      <div className="mt-4 flex flex-col gap-2">
        <Tag>{tag}</Tag>
        <Link href={href} className="text-lg font-semibold text-stem-text">
          {title}
        </Link>
      </div>
    </article>
  );
}
