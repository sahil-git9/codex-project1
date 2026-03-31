"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { defaultTransition, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

import { Button, Container, Section } from "./primitives";

export function HeroSection() {
  return (
    <Section className="overflow-hidden pb-8 pt-[clamp(2rem,4.6vw,3.4rem)] sm:pb-12">
      <Container className="relative">
        <div className="pointer-events-none absolute inset-x-[8%] top-[-4%] h-72 rounded-full bg-[radial-gradient(circle,rgba(124,199,255,0.16)_0%,rgba(124,199,255,0.04)_40%,transparent_72%)] blur-3xl" />

        <motion.div
          className="relative z-10 mx-auto max-w-[930px] text-center"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          <motion.h1
            variants={fadeUp}
            className="mx-auto max-w-[920px] text-balance text-[clamp(3.35rem,7.2vw,6.7rem)] font-medium leading-[0.9] tracking-[-0.078em] text-white"
          >
            {homepageContent.hero.title}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-[720px] text-pretty text-[15px] leading-7 text-[#b1bccd] sm:text-[16px] sm:leading-7"
          >
            {homepageContent.hero.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            <Button
              href="#"
              className="h-12 bg-white px-6 text-[14px] font-semibold !text-[#08111f] hover:bg-[#f3f7ff]"
            >
              {homepageContent.hero.primaryCta}
            </Button>
            <Button
              href="#"
              variant="secondary"
              className="h-12 border-white/12 bg-white/[0.035] px-6 text-[14px] text-white hover:bg-white/[0.08]"
            >
              {homepageContent.hero.secondaryCta}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={defaultTransition}
          className="relative z-10 mt-12 md:mt-14"
        >
          <div className="noise-overlay relative min-h-[460px] overflow-hidden rounded-[30px] border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,0.022),rgba(255,255,255,0.008)),linear-gradient(145deg,#0a1018_0%,#091018_42%,#071019_100%)] px-3 py-3 shadow-[0_28px_100px_rgba(0,0,0,0.44)] sm:min-h-[600px] sm:rounded-[36px] sm:px-4 sm:py-4 lg:min-h-[740px]">
            <div className="absolute inset-x-[12%] top-0 h-56 rounded-full bg-[radial-gradient(circle,rgba(124,199,255,0.16)_0%,rgba(124,199,255,0.05)_36%,transparent_74%)] blur-3xl" />

            <div className="relative h-full min-h-[452px] sm:min-h-[588px] lg:min-h-[748px]">
              <HeroMediaCard
                src="/images/wrangle/hero-search-board.svg"
                alt="Wrangle sourcing search workspace"
                className="left-[3%] top-[8%] z-10 w-[31%] sm:top-[7%] lg:left-[4.25%] lg:top-[7.5%]"
              />
              <HeroMediaCard
                src="/images/wrangle/hero-main-canvas.svg"
                alt="Wrangle main product canvas"
                className="left-1/2 top-[16%] z-20 w-[58%] -translate-x-1/2 sm:top-[14%] lg:top-[13%]"
                priority
              />
              <HeroMediaCard
                src="/images/wrangle/hero-activity-panel.svg"
                alt="Wrangle activity side panel"
                className="right-[3.5%] top-[12%] z-30 w-[22%] sm:right-[4%] sm:top-[10.5%] lg:right-[4.2%] lg:top-[10%]"
              />
              <HeroMediaCard
                src="/images/wrangle/hero-deep-research.svg"
                alt="Wrangle deep research panel"
                className="left-[12%] bottom-[8.5%] z-30 w-[26%] sm:left-[10%] sm:bottom-[7.5%] lg:left-[12.5%] lg:bottom-[8%]"
              />
              <HeroMediaCard
                src="/images/wrangle/hero-network-card.svg"
                alt="Wrangle network sourcing module"
                className="right-[8%] bottom-[6.5%] z-20 w-[32%] sm:right-[8.5%] sm:bottom-[7%] lg:right-[9%] lg:bottom-[7.5%]"
              />

              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081019] via-[#081019]/60 to-transparent" />
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

type HeroMediaCardProps = {
  src: string;
  alt: string;
  className: string;
  priority?: boolean;
};

function HeroMediaCard({ src, alt, className, priority = false }: HeroMediaCardProps) {
  return (
    <motion.div
      className={`absolute overflow-hidden rounded-[18px] border border-white/9 bg-[#0a1017] shadow-[0_24px_60px_rgba(0,0,0,0.48)] sm:rounded-[22px] ${className}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...defaultTransition, duration: 0.36 }}
    >
      <div className="absolute inset-0 z-10 rounded-[inherit] ring-1 ring-inset ring-white/6" />
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        priority={priority}
        className="h-auto w-full"
      />
    </motion.div>
  );
}
