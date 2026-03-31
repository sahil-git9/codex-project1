"use client";

import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { fadeUp, viewportOnce } from "@/lib/motion";

import { Button, Heading, Section } from "./primitives";

export function FinalCTASection() {
  return (
    <Section className="section-divider overflow-hidden pt-[clamp(3.2rem,5.8vw,5rem)]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        className="overflow-hidden rounded-[32px] border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.012)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] px-6 py-11 text-center shadow-[0_28px_90px_rgba(0,0,0,0.4)] sm:px-8 lg:px-10 lg:py-14"
      >
        <Heading
          title={homepageContent.finalCta.title}
          description={homepageContent.finalCta.description}
          align="center"
        />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            href="#"
            className="h-12 bg-white px-6 text-[14px] font-semibold !text-[#08111f] hover:bg-[#f3f7ff]"
          >
            {homepageContent.finalCta.primaryCta}
          </Button>
          <Button
            href="#"
            variant="secondary"
            className="h-12 border-white/12 bg-white/[0.04] px-6 text-[14px] text-white hover:bg-white/[0.08]"
          >
            {homepageContent.finalCta.secondaryCta}
          </Button>
        </div>
      </motion.div>
    </Section>
  );
}
