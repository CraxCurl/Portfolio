import Image from "next/image";
import type { Project } from "@/lib/data";

export default function ProjectScreenshots({ project }: { project: Project }) {
  if (!project.screenshots?.length) return null;
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {project.screenshots.map(({ src, alt, caption }) => (
        <a key={src} href={src} className="text-sm font-bold underline underline-offset-4">
          <Image src={src} alt={alt} width={1280} height={720}
            sizes="(max-width: 639px) 90vw, 320px" className="mb-2 border-2 border-foreground" />
          {caption} ↗
        </a>
      ))}
    </div>
  );
}
