"use client";

import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

import { Button, Heading, Section } from "./primitives";
import { FAQAccordion } from "./FAQAccordion";

export function FAQSection() {
  return (
    <Section className="section-divider overflow-hidden pt-[clamp(3.2rem,5.8vw,5rem)]">
      <motion.div
        className="space-y-8"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <motion.div variants={fadeUp}>
          <Heading title={homepageContent.faq.title} className="max-w-none" />
        </motion.div>

        <motion.div variants={fadeUp}>
          <FAQAccordion items={homepageContent.faq.items} />
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
          <Button
            href={homepageContent.faq.ctas[0].href}
            className="h-11 bg-white px-5 text-[13px] font-semibold !text-[#08111f] hover:bg-[#f3f7ff]"
          >
            {homepageContent.faq.ctas[0].label}
          </Button>
          <Button
            href={homepageContent.faq.ctas[1].href}
            variant="secondary"
            className="h-11 border-white/12 bg-white/[0.04] px-5 text-[13px] text-white hover:bg-white/[0.08]"
          >
            {homepageContent.faq.ctas[1].label}
          </Button>
        </motion.div>
      </motion.div>
    </Section>
  );
}
