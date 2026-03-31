import Link from "next/link";

import { homepageContent } from "@/lib/content";

import { Container } from "./primitives";

export function SiteFooter() {
  return (
    <footer className="section-divider pb-8 pt-[clamp(2.8rem,5vw,4rem)]">
      <Container>
        <div className="rounded-[32px] border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,0.022),rgba(255,255,255,0.01)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] p-6 shadow-[0_26px_90px_rgba(0,0,0,0.36)] sm:p-8 lg:p-9">
          <div className="grid gap-9 lg:grid-cols-[0.95fr_repeat(5,minmax(0,1fr))]">
            <div className="max-w-sm">
              <Link
                href="#"
                className="text-[1.15rem] font-semibold tracking-[-0.045em] text-white"
              >
                {homepageContent.header.brand}
              </Link>
            </div>

            {homepageContent.footer.columns.map((column) => (
              <div key={column.title} className="space-y-4">
                <h3 className="text-sm font-medium tracking-[-0.01em] text-white">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#9aa7b9] transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3 border-t border-white/8 pt-5 text-sm text-[#9aa7b9] sm:flex-row sm:items-center sm:justify-between">
            <p>{homepageContent.footer.copyright}</p>
            <p>{homepageContent.footer.status}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
