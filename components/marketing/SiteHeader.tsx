"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";

import { homepageContent } from "@/lib/content";

import { Button, Container } from "./primitives";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-250 ${
        isScrolled
          ? "border-b border-white/8 bg-[#070a11]/90 shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-xl supports-[backdrop-filter]:bg-[#070a11]/82"
          : "border-b border-white/6 bg-[#070a11]/72 backdrop-blur-lg supports-[backdrop-filter]:bg-[#070a11]/64"
      }`}
    >
      <Container className="flex min-h-[72px] items-center justify-between gap-5 transition-[min-height] duration-200">
        <Link href="#" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.045] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <span className="h-3.5 w-3.5 rounded-full bg-[radial-gradient(circle_at_35%_35%,#d9eeff_0%,#8fd2ff_36%,#3775d4_100%)] shadow-[0_0_24px_rgba(124,199,255,0.45)]" />
          </span>
          <span className="text-[17px] font-semibold tracking-[-0.045em] text-white">
            {homepageContent.header.brand}
          </span>
        </Link>

        <NavigationMenu.Root className="hidden lg:block">
          <NavigationMenu.List className="flex items-center gap-1 rounded-full border border-white/8 bg-white/[0.025] p-1.5 text-sm text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors duration-200">
            {homepageContent.header.navGroups.map((group) => (
              <NavigationMenu.Item key={group.label}>
                <NavigationMenu.Link
                  href={group.href ?? "#"}
                  className="inline-flex h-10 items-center rounded-full px-4 text-[13px] font-medium tracking-[-0.01em] transition-[transform,background-color,color] duration-200 hover:-translate-y-px hover:bg-white/[0.06] hover:text-white"
                >
                  <span>{group.label}</span>
                  {group.label !== "Pricing" ? (
                    <span aria-hidden="true" className="ml-1.5 text-[10px] text-white/45">
                      ▼
                    </span>
                  ) : null}
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            ))}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            href={homepageContent.header.authLinks.logIn.href}
            variant="ghost"
            className="h-10 px-4 text-[13px] text-white/74 hover:bg-white/[0.045] hover:text-white"
          >
            {homepageContent.header.authLinks.logIn.label}
          </Button>
          <Button
            href={homepageContent.header.authLinks.getDemo.href}
            variant="secondary"
            className="h-10 border-white/10 bg-white/[0.035] px-4 text-[13px] hover:bg-white/[0.08]"
          >
            {homepageContent.header.authLinks.getDemo.label}
          </Button>
          <Button
            href={homepageContent.header.authLinks.getStarted.href}
            className="h-10 bg-white px-4 text-[13px] font-semibold !text-[#0a1220] hover:bg-[#f3f7ff]"
          >
            {homepageContent.header.authLinks.getStarted.label}
          </Button>
        </div>
      </Container>
    </header>
  );
}
