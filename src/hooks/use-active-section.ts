"use client";

import { useEffect, useState, type RefObject } from "react";
import { useInView } from "framer-motion";

// Keep user pause state separate from temporary viewport and tab suspension.
export function useActiveSection(ref: RefObject<Element | null>) {
  const inView = useInView(ref);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!inView) return;
    const sync = () => setVisible(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [inView]);

  return inView && visible;
}
