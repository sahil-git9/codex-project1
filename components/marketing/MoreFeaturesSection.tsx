"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { defaultTransition, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

import { Eyebrow, Section } from "./primitives";

const featureLookup = Object.fromEntries(
  homepageContent.moreFeatures.featureItems.map((item) => [item.title, item]),
) as Record<string, (typeof homepageContent.moreFeatures.featureItems)[number]>;

export function MoreFeaturesSection() {
  const liveCompanyInsights = featureLookup["Live Company Insights"];
  const copilot = featureLookup["Continous Sourcing Copilot"];
  const research = featureLookup["Deep Research and Insights"];

  return (
    <Section className="section-divider overflow-hidden pt-[clamp(3.4rem,5.8vw,5.2rem)]">
      <motion.div
        className="space-y-5"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <motion.div variants={fadeUp} className="max-w-3xl">
          <Eyebrow>More features</Eyebrow>
          <h2 className="mt-3.5 text-balance text-[clamp(2.05rem,4vw,3.85rem)] font-medium leading-[0.96] tracking-[-0.05em] text-white">
            {homepageContent.moreFeatures.title}
          </h2>
        </motion.div>

        <div className="grid gap-5 xl:grid-cols-3">
          <FeatureCard
            title={liveCompanyInsights.title}
            description={liveCompanyInsights.description}
            src="/images/wrangle/more-company-insights.svg"
            alt="Wrangle company insights panel"
            delay={0}
          />
          <FeatureCard
            title={copilot.title}
            description={copilot.description}
            src="/images/wrangle/more-copilot.svg"
            alt="Wrangle sourcing copilot panel"
            delay={0.04}
          />
          <FeatureCard
            title={research.title}
            description={research.description}
            src="/images/wrangle/more-research.svg"
            alt="Wrangle deep research insights panel"
            delay={0.08}
          />
        </div>
      </motion.div>
    </Section>
  );
}

type FeatureCardProps = {
  title: string;
  description: string;
  src: string;
  alt: string;
  delay: number;
};

function FeatureCard({ title, description, src, alt, delay }: FeatureCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...defaultTransition, delay }}
      className="group overflow-hidden rounded-[28px] border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,0.024),rgba(255,255,255,0.01)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/14"
    >
      <div className="flex h-full flex-col">
        <h3 className="max-w-[18ch] text-[1.38rem] font-medium leading-[1.06] tracking-[-0.04em] text-white">
          {title}
        </h3>
        <p className="mt-4 max-w-[34ch] text-[15px] leading-7 text-[#a6b2c4]">{description}</p>
        <div className="mt-6 overflow-hidden rounded-[22px] border border-white/8 bg-[#0c121b]">
          <Image
            src={src}
            alt={alt}
            width={980}
            height={900}
            className="h-auto w-full transition duration-300 group-hover:scale-[1.01] group-hover:brightness-105"
          />
        </div>
      </div>
    </motion.article>
  );
}
