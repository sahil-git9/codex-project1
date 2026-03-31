"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { homepageContent } from "@/lib/content";
import { defaultTransition, viewportOnce } from "@/lib/motion";

import { Button, Section } from "./primitives";

const promoImages = [
  "/images/wrangle/prefooter-operations.svg",
  "/images/wrangle/prefooter-trial.svg",
];

export function PreFooterCardsSection() {
  return (
    <Section className="section-divider pt-[clamp(2.6rem,4.6vw,3.8rem)]">
      <div className="grid gap-5 lg:grid-cols-2">
        {homepageContent.preFooterCards.map((card, index) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ ...defaultTransition, delay: index * 0.04 }}
            className="group overflow-hidden rounded-[30px] border border-white/9 bg-[linear-gradient(180deg,rgba(255,255,255,0.024),rgba(255,255,255,0.01)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.34)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/14"
          >
            <div className="overflow-hidden rounded-[24px] border border-white/8 bg-[#0c121b]">
              <Image
                src={promoImages[index]}
                alt={card.title}
                width={980}
                height={640}
                className="h-auto w-full transition duration-300 group-hover:scale-[1.012] group-hover:brightness-105"
              />
            </div>
            <h3 className="mt-5 max-w-[16ch] text-balance text-[1.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-white">
              {card.title}
            </h3>
            <p className="mt-3 max-w-md text-[15px] leading-7 text-[#aab6c7]">{card.description}</p>
            <div className="mt-6">
              <Button
                href="#"
                variant="secondary"
                className="h-11 border-white/12 bg-white/[0.04] px-5 text-[13px] text-white hover:bg-white/[0.08]"
              >
                {card.cta}
              </Button>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
