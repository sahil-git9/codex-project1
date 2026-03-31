import Link from "next/link";

import { homepageContent } from "@/lib/content";

import { Container } from "./primitives";

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/6 bg-[#05070c]/90 backdrop-blur-md">
      <Container className="flex min-h-11 items-center justify-center">
        <Link
          href={homepageContent.announcement.href}
          className="group inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-1.5 text-[11px] font-medium tracking-[-0.01em] text-muted-strong transition-all duration-200 hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
        >
          <span className="rounded-full border border-white/12 bg-white/[0.04] px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-white/88">
            {homepageContent.announcement.label}
          </span>
          <span>{homepageContent.announcement.text}</span>
          <span
            aria-hidden="true"
            className="translate-x-0 text-white/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white/85"
          >
            →
          </span>
        </Link>
      </Container>
    </div>
  );
}
