import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";

type ContainerProps = React.HTMLAttributes<HTMLDivElement> & {
  wide?: boolean;
};

export function Container({ className, wide = false, ...props }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-7",
        wide ? "max-w-[var(--container-wide)]" : "max-w-[var(--container-max)]",
        className,
      )}
      {...props}
    />
  );
}

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  innerClassName?: string;
};

export function Section({ className, innerClassName, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-[var(--section-y)]", className)} {...props}>
      <Container className={innerClassName}>{children}</Container>
    </section>
  );
}

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  children: React.ReactNode;
};

export function Button({
  href = "#",
  variant = "primary",
  className,
  children,
}: ButtonProps) {
  const variants = {
    primary:
      "border border-white/90 bg-accent !text-accent-ink shadow-[0_14px_34px_rgba(6,10,17,0.22)] hover:-translate-y-px hover:bg-white/96 hover:shadow-[0_16px_38px_rgba(6,10,17,0.26)]",
    secondary:
      "border border-white/10 bg-white/[0.04] text-foreground hover:-translate-y-px hover:border-white/14 hover:bg-white/[0.075]",
    ghost:
      "border border-transparent bg-transparent text-muted-strong hover:bg-white/[0.04] hover:text-foreground",
  };

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-full px-4.5 text-[13px] font-medium tracking-[-0.01em] transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-strong",
        className,
      )}
    >
      {children}
    </p>
  );
}

type HeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function Heading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: HeadingProps) {
  return (
    <div className={cn("max-w-[48rem]", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-3.5 text-balance text-[clamp(2rem,4vw,3.75rem)] font-medium leading-[0.96] tracking-[-0.048em] text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-[42rem] text-pretty text-[15px] leading-7 text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function StatCard({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("panel-surface p-6", className)}>
      <div className="text-4xl font-medium tracking-[-0.04em] text-foreground">{value}</div>
      <p className="mt-3 text-sm leading-6 text-muted">{label}</p>
    </div>
  );
}

export function QuoteCard({
  quote,
  name,
  role,
  className,
}: {
  quote: string;
  name: string;
  role: string;
  className?: string;
}) {
  return (
    <article className={cn("panel-surface flex h-full flex-col gap-6 p-7", className)}>
      <p className="text-base leading-7 text-muted-strong">{quote}</p>
      <div className="mt-auto">
        <p className="text-sm font-medium text-foreground">{name}</p>
        <p className="mt-1 text-sm text-muted">{role}</p>
      </div>
    </article>
  );
}

export function FeaturePanel({
  eyebrow,
  title,
  description,
  className,
  previewClassName,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  previewClassName?: string;
}) {
  return (
    <article className={cn("panel-surface overflow-hidden p-5 lg:p-7", className)}>
      <div className="grid gap-7 lg:grid-cols-[minmax(0,0.72fr)_minmax(260px,1fr)] lg:items-center">
        <div>
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h3 className="mt-3.5 text-[1.8rem] font-medium tracking-[-0.04em] text-foreground">
            {title}
          </h3>
          {description ? <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted">{description}</p> : null}
        </div>
        <div
          className={cn(
            "panel-placeholder min-h-64 rounded-[22px] border px-5 py-4 text-[11px] uppercase tracking-[0.2em] text-muted",
            previewClassName,
          )}
        >
          Reserved for live product imagery
        </div>
      </div>
    </article>
  );
}

export function FooterColumn({
  title,
  links,
  className,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-4", className)}>
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
      <ul className="space-y-3 text-sm text-muted">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
