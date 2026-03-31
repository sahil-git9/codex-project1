"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { defaultTransition, fadeUp, viewportOnce } from "@/lib/motion";

import { Button, Eyebrow, Section } from "./primitives";

export function CollectionsSection() {
  const collectionItem = homepageContent.moreFeatures.featureItems.find(
    (item) => item.title === "Collections",
  );

  if (!collectionItem || !("supportingCopy" in collectionItem)) {
    return null;
  }

  return (
    <Section className="section-divider overflow-hidden pt-[clamp(3.2rem,5.8vw,5rem)]">
      <motion.article
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={fadeUp}
        className="group overflow-hidden rounded-[32px] border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,0.024),rgba(255,255,255,0.01)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] p-5 shadow-[0_26px_90px_rgba(0,0,0,0.36)] sm:p-6"
      >
        <div className="grid gap-5 xl:grid-cols-[minmax(0,0.78fr)_minmax(440px,1fr)] xl:items-center">
          <div className="rounded-[28px] border border-white/8 bg-white/[0.022] p-6 sm:p-7">
            <Eyebrow>{collectionItem.eyebrow}</Eyebrow>
            <h3 className="mt-3.5 max-w-[17ch] text-balance text-[clamp(2rem,3.4vw,3.2rem)] font-medium leading-[0.98] tracking-[-0.045em] text-white">
              {collectionItem.description}
            </h3>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-7 text-[#aab6c7] sm:text-base sm:leading-8">
              {collectionItem.supportingCopy}
            </p>
            <div className="mt-7">
              <Button
                href="#"
                variant="secondary"
                className="h-11 border-white/12 bg-white/[0.04] px-5 text-[13px] text-white hover:bg-white/[0.08]"
              >
                Get Started
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-white/8 bg-[#0c121b]">
            <Image
              src="/images/wrangle/more-collections.svg"
              alt="Wrangle collections product view"
              width={1520}
              height={980}
              className="h-auto w-full transition duration-300 group-hover:scale-[1.01] group-hover:brightness-105"
            />
          </div>
        </div>
      </motion.article>
    </Section>
  );
}
