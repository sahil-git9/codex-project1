"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { defaultTransition, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

import { Button, Eyebrow, Section } from "./primitives";

export function SourcingWorkbenchSection() {
  return (
    <Section className="section-divider overflow-hidden pt-[clamp(3.8rem,7vw,6.3rem)]">
      <div className="space-y-5">
        <motion.div
          className="grid gap-3 rounded-[28px] border border-white/8 bg-white/[0.025] p-3 sm:grid-cols-3 sm:p-4"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          {homepageContent.capabilityRail.items.map((item) => (
            <motion.article
              key={item.index}
              variants={fadeUp}
              className="group rounded-[22px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0.01))] px-5 py-5 transition-all duration-200 hover:border-white/14 hover:bg-white/[0.045]"
            >
              <p className="text-[12px] font-semibold tracking-[0.16em] text-white/52">
                {item.index}
              </p>
              <p className="mt-2 text-[1rem] font-medium tracking-[-0.025em] text-white sm:text-[1.05rem]">
                {item.label}
              </p>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.028),rgba(255,255,255,0.01)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] p-5 shadow-[0_32px_110px_rgba(0,0,0,0.42)] sm:p-7 lg:p-8"
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
        >
          <div className="pointer-events-none absolute inset-x-[18%] top-0 h-44 rounded-full bg-[radial-gradient(circle,rgba(124,199,255,0.14)_0%,rgba(124,199,255,0.04)_42%,transparent_74%)] blur-3xl" />

          <div className="relative grid gap-6 xl:grid-cols-[minmax(0,0.78fr)_minmax(460px,1fr)] xl:items-start">
            <motion.div
              variants={fadeUp}
              className="rounded-[28px] border border-white/8 bg-white/[0.025] p-6 sm:p-7 lg:p-8"
            >
              <Eyebrow>{homepageContent.naturalLanguageSourcing.eyebrow}</Eyebrow>
              <h2 className="mt-4 max-w-[12ch] text-balance text-[clamp(2.15rem,4.4vw,4.25rem)] font-medium leading-[0.94] tracking-[-0.05em] text-white">
                {homepageContent.naturalLanguageSourcing.title}
              </h2>
              <p className="mt-5 max-w-[56ch] text-pretty text-[15px] leading-7 text-[#a8b4c6] sm:text-base sm:leading-8">
                {homepageContent.naturalLanguageSourcing.description}
              </p>

              <div className="mt-8">
                <Button
                  href="#"
                  variant="secondary"
                  className="h-11 border-white/12 bg-white/[0.04] px-5 text-[13px] text-white hover:bg-white/[0.08]"
                >
                  {homepageContent.naturalLanguageSourcing.cta}
                </Button>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <SupportingPanel
                  title={homepageContent.naturalLanguageSourcing.supportingLabels[0]}
                  src="/images/wrangle/sourcing-deep-research.svg"
                  alt="Wrangle deep research sourcing panel"
                  delay={0.04}
                />
                <SupportingPanel
                  title={homepageContent.naturalLanguageSourcing.supportingLabels[1]}
                  src="/images/wrangle/sourcing-network-panel.svg"
                  alt="Wrangle network sourcing panel"
                  delay={0.08}
                />
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="relative">
              <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0b1017] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.34)] sm:p-4">
                <div className="overflow-hidden rounded-[24px] border border-white/8 bg-[#0d141d]">
                  <Image
                    src="/images/wrangle/sourcing-main-canvas.svg"
                    alt="Wrangle natural language sourcing workspace"
                    width={1500}
                    height={1180}
                    className="h-auto w-full"
                    priority
                  />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...defaultTransition, delay: 0.08 }}
                className="absolute -bottom-4 right-4 w-[42%] min-w-[220px] max-w-[310px] overflow-hidden rounded-[20px] border border-white/10 bg-[#0c121b] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                <Image
                  src="/images/wrangle/sourcing-query-card.svg"
                  alt="Wrangle sourcing query card"
                  width={760}
                  height={560}
                  className="h-auto w-full"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

type SupportingPanelProps = {
  title: string;
  src: string;
  alt: string;
  delay: number;
};

function SupportingPanel({ title, src, alt, delay }: SupportingPanelProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...defaultTransition, delay }}
      className="overflow-hidden rounded-[22px] border border-white/8 bg-white/[0.028] transition-all duration-200 hover:border-white/14 hover:bg-white/[0.04]"
    >
      <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
        <p className="text-sm font-medium tracking-[-0.02em] text-white">{title}</p>
        <span className="text-[11px] uppercase tracking-[0.18em] text-white/42">Panel</span>
      </div>
      <Image src={src} alt={alt} width={920} height={720} className="h-auto w-full" />
    </motion.article>
  );
}
