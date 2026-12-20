/* eslint-disable @next/next/no-img-element */
import { DownloadIcon, ExternalLinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { asset } from "@/lib/utils";

// An image of the first page, not an embedded PDF: many phone browsers can't show a PDF inside a page.
export default function ResumeSection() {
  const { pdf, preview, fileName } = DATA.resume;

  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Resume</h2>
        <div className="flex gap-2">
          <Button asChild size="sm" className="gap-1.5">
            <a href={asset(pdf)} target="_blank" rel="noopener noreferrer">
              <ExternalLinkIcon className="size-4" aria-hidden />
              View resume
            </a>
          </Button>
          <Button asChild size="sm" variant="outline" className="gap-1.5">
            <a href={asset(pdf)} download={fileName}>
              <DownloadIcon className="size-4" aria-hidden />
              Download
            </a>
          </Button>
        </div>
      </div>
      <a
        href={asset(pdf)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the full resume (PDF)"
        className="relative block h-80 sm:h-[26rem] overflow-hidden rounded-xl border border-border bg-white transition-all duration-200 hover:ring-2 hover:ring-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <img src={asset(preview)} alt="" loading="lazy" className="w-full" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white to-transparent" />
      </a>
    </div>
  );
}
