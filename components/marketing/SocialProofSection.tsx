"use client";

import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { defaultTransition, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

import { Section } from "./primitives";

export function SocialProofSection() {
  return (
    <Section className="section-divider overflow-hidden pt-[clamp(3.2rem,5.8vw,5.1rem)]">
      <motion.div
        className="relative overflow-hidden rounded-[32px] border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,0.024),rgba(255,255,255,0.01)),linear-gradient(145deg,#0b111a_0%,#091018_100%)] p-5 shadow-[0_28px_90px_rgba(0,0,0,0.4)] sm:p-6 lg:p-7"
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
      >
        <div className="pointer-events-none absolute inset-x-[18%] top-0 h-44 rounded-full bg-[radial-gradient(circle,rgba(124,199,255,0.14)_0%,rgba(124,199,255,0.04)_40%,transparent_74%)] blur-3xl" />

        <div className="relative grid gap-5 xl:grid-cols-[minmax(0,0.76fr)_minmax(420px,1fr)]">
          <motion.div
            variants={fadeUp}
            className="rounded-[26px] border border-white/8 bg-white/[0.022] p-6 sm:p-6.5 lg:p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/56">
              Trust
            </p>
            <h2 className="mt-4 max-w-[12ch] text-balance text-[clamp(2.1rem,4.4vw,4.15rem)] font-medium leading-[0.94] tracking-[-0.05em] text-white">
              {homepageContent.socialProof.title}
            </h2>
            <p className="mt-4 max-w-[54ch] text-pretty text-[15px] leading-7 text-[#9eabbe] sm:text-[15px] sm:leading-7">
              Recruiting teams use Wrangle to move faster on difficult searches, improve
              candidate quality, and create more consistent outbound performance without losing
              precision.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {homepageContent.socialProof.stats.map((stat, index) => (
                <StatPanel
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  featured={index === 0 || index === 3}
                />
              ))}
            </div>
          </motion.div>

          <div className="grid gap-5">
            {homepageContent.socialProof.quotes.map((quote, index) => (
              <QuotePanel
                key={quote.name}
                quote={quote.quote}
                name={quote.name}
                role={quote.role}
                delay={index * 0.06}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

type StatPanelProps = {
  value: string;
  label: string;
  featured?: boolean;
};

function StatPanel({ value, label, featured = false }: StatPanelProps) {
  return (
    <motion.article
      variants={fadeUp}
      className={`group rounded-[24px] border px-5 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.22)] ${
        featured
          ? "border-white/12 bg-[linear-gradient(180deg,rgba(124,199,255,0.08),rgba(255,255,255,0.035))]"
          : "border-white/8 bg-white/[0.03] hover:border-white/14 hover:bg-white/[0.045]"
      }`}
    >
      <div className="text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.06em] text-white">
        {value}
      </div>
      <p className="mt-3 max-w-[16ch] text-sm leading-6 text-[#a9b5c7] transition-colors duration-200 group-hover:text-[#c5cfdd]">
        {label}
      </p>
    </motion.article>
  );
}

type QuotePanelProps = {
  quote: string;
  name: string;
  role: string;
  delay: number;
};

function QuotePanel({ quote, name, role, delay }: QuotePanelProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ ...defaultTransition, delay }}
      className="group flex h-full flex-col rounded-[28px] border border-white/8 bg-white/[0.028] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/14 hover:bg-white/[0.04] hover:shadow-[0_22px_54px_rgba(0,0,0,0.26)] sm:p-7 lg:p-8"
    >
      <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[22px] leading-none text-white/78">
        “
      </div>

      <p className="max-w-[34ch] text-pretty text-[16px] leading-8 text-[#d4dbe6] sm:text-[17px]">
        {quote}
      </p>

      <div className="mt-8 border-t border-white/8 pt-5">
        <p className="text-sm font-medium tracking-[-0.01em] text-white">{name}</p>
        <p className="mt-1 text-sm text-[#9da9ba]">{role}</p>
      </div>
    </motion.article>
  );
}
