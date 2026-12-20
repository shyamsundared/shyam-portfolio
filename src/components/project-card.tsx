"use client";

import { Badge } from "@/components/ui/badge";
import { asset, cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

/**
 * A screenshot or demo GIF. A GIF can't be paused, so visitors who prefer reduced motion
 * get the still saved next to it (demo.gif -> demo.png).
 */
function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full aspect-[16/10] bg-muted" />;
  }

  return (
    <picture>
      {src.endsWith(".gif") && (
        <source
          media="(prefers-reduced-motion: reduce)"
          srcSet={asset(src.replace(/\.gif$/, ".png"))}
        />
      )}
      <img
        src={asset(src)}
        alt={alt}
        loading="lazy"
        className="w-full aspect-[16/10] object-cover object-top border-b border-border"
        onError={() => setImageError(true)}
      />
    </picture>
  );
}

/** Shown in place of a screenshot: the project's pipeline as a row of steps. */
function FlowPanel({ steps }: { steps: readonly string[] }) {
  return (
    <div className="relative w-full h-36 overflow-hidden bg-muted/60 px-5 pt-11 pb-4 flex flex-wrap items-center content-center gap-x-1.5 gap-y-2 border-b border-border">
      {steps.map((step, i) => (
        <span key={step} className="flex items-center gap-1.5">
          {i > 0 && (
            <span aria-hidden className="text-muted-foreground/70 text-xs">
              →
            </span>
          )}
          <span className="rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium text-foreground shadow-xs">
            {step}
          </span>
        </span>
      ))}
    </div>
  );
}

interface Props {
  title: string;
  href?: string;
  description: string;
  subtitle: string;
  flow?: readonly string[];
  tags: readonly string[];
  link?: string;
  image?: string;
  /** Describes the image for screen readers. */
  imageAlt?: string;
  /** Short label over the image, e.g. to say that a recording is sped up. */
  imageNote?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  subtitle,
  flow,
  tags,
  link,
  image,
  imageAlt,
  imageNote,
  video,
  links,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 cursor-pointer hover:ring-muted transition-all duration-200",
        className
      )}
    >
      <div className="relative shrink-0">
        <Link
          href={href || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          {video ? (
            <video
              src={asset(video)}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-48 object-cover"
            />
          ) : image ? (
            <ProjectImage src={image} alt={imageAlt || title} />
          ) : flow && flow.length > 0 ? (
            <FlowPanel steps={flow} />
          ) : (
            <div className="w-full h-48 bg-muted" />
          )}
        </Link>
        {image && imageNote && (
          <span className="absolute bottom-2 left-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
            {imageNote}
          </span>
        )}
        {links && links.length > 0 && (
          <div className="absolute bottom-2 right-2 flex flex-wrap gap-2">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <Badge
                  className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            <span className="text-xs text-muted-foreground">{subtitle}</span>
          </div>
          <Link
            href={href || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            aria-label={`Open ${title}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
