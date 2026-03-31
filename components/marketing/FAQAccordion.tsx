"use client";

import * as Accordion from "@radix-ui/react-accordion";

import { cn } from "@/lib/utils";

type FAQAccordionProps = {
  items: readonly {
    question: string;
    answer: string;
  }[];
  className?: string;
};

export function FAQAccordion({ items, className }: FAQAccordionProps) {
  return (
    <Accordion.Root type="single" collapsible className={cn("space-y-3", className)}>
      {items.map((item, index) => (
        <Accordion.Item
          key={item.question}
          value={`faq-${index}`}
          className="group overflow-hidden rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.028),rgba(255,255,255,0.01)),linear-gradient(145deg,#0b111a_0%,#091019_100%)] transition-all duration-200 hover:border-white/14"
        >
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7 sm:py-6">
              <span className="text-[1.02rem] font-medium tracking-[-0.02em] text-white sm:text-[1.08rem]">
                {item.question}
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-lg text-white/76 transition-all duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:border-white/14 group-data-[state=open]:bg-white/[0.08]">
                +
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="px-6 pb-6 text-[15px] leading-7 text-[#a9b4c5] sm:px-7 sm:pb-7 sm:leading-8">
              <div className="max-w-[64ch] border-t border-white/8 pt-5">{item.answer}</div>
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
