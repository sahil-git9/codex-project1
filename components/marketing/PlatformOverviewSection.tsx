"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { defaultTransition, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

import { Button, Eyebrow, Section } from "./primitives";

export function PlatformOverviewSection() {
  return (
    <Section className="section-divider overflow-hidden pb-14 pt-[clamp(3.6rem,7vw,6.25rem)]">
      <motion.div
        className="grid gap-6 xl:grid-cols-[minmax(0,0.82fr)_minmax(460px,1fr)] xl:items-start"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <motion.div
          variants={fadeUp}
          className="panel-surface relative overflow-hidden rounded-[30px] border border-white/10 p-6 shadow-[0_28px_90px_rgba(0,0,0,0.34)] sm:p-8 lg:p-9"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[radial-gradient(circle_at_top,rgba(124,199,255,0.13),transparent_72%)]" />

          <div className="relative">
            <Eyebrow>{homepageContent.platformOverview.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[14ch] text-balance text-[clamp(2.3rem,4.6vw,4.4rem)] font-medium leading-[0.94] tracking-[-0.05em] text-white">
              {homepageContent.platformOverview.title}
            </h2>
            <p className="mt-5 max-w-[58ch] text-pretty text-[15px] leading-7 text-[#aeb8c8] sm:text-base sm:leading-8">
              {homepageContent.platformOverview.description}
            </p>

            <div className="mt-8">
              <Button
                href="#"
                variant="secondary"
                className="h-11 border-white/12 bg-white/[0.04] px-5 text-[13px] text-white hover:bg-white/[0.08]"
              >
                {homepageContent.platformOverview.cta}
              </Button>
            </div>
          </div>

          <div className="relative mt-10 grid gap-3">
            {homepageContent.platformOverview.featureItems.map((item, index) => (
              <FeatureRow
                key={item.title}
                index={index + 1}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="relative">
          <div className="pointer-events-none absolute inset-x-[12%] top-[5%] h-48 rounded-full bg-[radial-gradient(circle,rgba(124,199,255,0.16)_0%,rgba(124,199,255,0.04)_44%,transparent_74%)] blur-3xl" />

          <div className="relative rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.028),rgba(255,255,255,0.008)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] p-3 shadow-[0_32px_100px_rgba(0,0,0,0.42)] sm:p-4">
            <div className="overflow-hidden rounded-[26px] border border-white/8 bg-[#0b1017] shadow-[0_20px_70px_rgba(0,0,0,0.32)]">
              <Image
                src="/images/wrangle/os-main-panel.svg"
                alt="Wrangle outbound recruiting operating system overview"
                width={1560}
                height={1180}
                className="h-auto w-full"
                priority
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...defaultTransition, delay: 0.08 }}
              className="absolute bottom-5 left-5 w-[34%] min-w-[220px] max-w-[320px] overflow-hidden rounded-[20px] border border-white/10 bg-[#0c121b] shadow-[0_22px_54px_rgba(0,0,0,0.45)]"
            >
              <Image
                src="/images/wrangle/os-side-panel.svg"
                alt="Wrangle sourcing intelligence detail panel"
                width={920}
                height={720}
                className="h-auto w-full"
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

type FeatureRowProps = {
  index: number;
  title: string;
  description: string;
};

function FeatureRow({ index, title, description }: FeatureRowProps) {
  return (
    <motion.article
      variants={fadeUp}
      className="group rounded-[24px] border border-white/8 bg-white/[0.025] px-5 py-5 transition-all duration-200 hover:border-white/14 hover:bg-white/[0.045] hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] sm:px-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[12px] font-semibold tracking-[0.08em] text-white/78">
          {String(index).padStart(2, "0")}
        </div>

        <div className="min-w-0">
          <h3 className="text-[1.1rem] font-medium tracking-[-0.03em] text-white transition-colors duration-200 group-hover:text-white">
            {title}
          </h3>
          <p className="mt-2 max-w-[52ch] text-sm leading-7 text-[#9faabc] transition-colors duration-200 group-hover:text-[#bcc6d6]">
            {description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
