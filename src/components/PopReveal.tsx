"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface PopRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function PopReveal({
  children,
  className = "",
  delayMs = 0,
}: PopRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -16px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      style={{ transitionDelay: `${Math.max(0, delayMs)}ms` }}
      className={`pop-reveal ${className}`.trim()}
    >
      {children}
    </div>
  );
}
