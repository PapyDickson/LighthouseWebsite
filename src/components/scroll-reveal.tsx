"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type ScrollRevealProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Delay before the element animates in, in milliseconds. */
  delay?: number;
  as?: "div" | "section" | "li" | "article";
};

/**
 * Wraps content in a CSS-only scroll-triggered fade/slide-up.
 * Uses IntersectionObserver to add `.is-visible` once the element enters view.
 * Respects `prefers-reduced-motion` via the `.reveal` rules in globals.css.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  as = "div",
  ...props
}: ScrollRevealProps) {
  const Tag = as as React.ElementType;
  const ref = React.useRef<HTMLElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      {...props}
    >
      {children}
    </Tag>
  );
}
