"use client";

import type { ReactNode } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

type Props = {
  href: string;
  event: AnalyticsEvent;
  className?: string;
  children: ReactNode;
};

/** Link, który przy kliknięciu wysyła podane zdarzenie do dataLayer. */
export function TrackedLink({ href, event, className, children }: Props) {
  return (
    <a href={href} className={className} onClick={() => track(event)}>
      {children}
    </a>
  );
}
