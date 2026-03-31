"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { defaultTransition, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

import { Button, Heading, Section } from "./primitives";

const articleImages = [
  "/images/wrangle/related-calibration.svg",
  "/images/wrangle/related-slack.svg",
  "/images/wrangle/related-interview.svg",
];

export function RelatedContentSection() {
  return (
    <Section id="related-content" className="section-divider overflow-hidden pt-[clamp(3.2rem,5.8vw,5rem)]">
      <motion.div
        className="space-y-8"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <motion.div
          variants={fadeUp}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <Heading
            title={homepageContent.relatedContent.title}
            description={homepageContent.relatedContent.description}
            className="max-w-2xl"
          />
          <Button
            href="#"
            variant="secondary"
            className="h-11 border-white/12 bg-white/[0.04] px-5 text-[13px] text-white hover:bg-white/[0.08]"
          >
            {homepageContent.relatedContent.cta}
          </Button>
        </motion.div>

        <div className="grid gap-5 xl:grid-cols-3">
          {homepageContent.relatedContent.articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...defaultTransition, delay: index * 0.05 }}
              className="group overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.028),rgba(255,255,255,0.01)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] p-5 shadow-[0_28px_90px_rgba(0,0,0,0.36)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/14"
            >
              <div className="overflow-hidden rounded-[24px] border border-white/8 bg-[#0c121b]">
                <Image
                  src={articleImages[index]}
                  alt={article.title}
                  width={980}
                  height={720}
                  className="h-auto w-full transition duration-300 group-hover:scale-[1.015] group-hover:brightness-105"
                />
              </div>

              <p className="mt-5 text-[11px] uppercase tracking-[0.18em] text-white/46">
                {article.date} · {article.readTime}
              </p>
              <h3 className="mt-3 max-w-[18ch] text-balance text-[1.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-white">
                {article.title}
              </h3>
              <p className="mt-4 text-sm text-[#a8b4c6]">by: {article.author}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
