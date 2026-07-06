"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AOSInit() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    const timer = setTimeout(async () => {
      if (cancelled) return;
      const AOS = (await import("aos")).default;
      AOS.init({
        duration: 700,
        easing: "ease-out-cubic",
        once: true,
        offset: 80,
      });
    }, 0);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  // Refresh AOS on every route change so new page elements are observed
  useEffect(() => {
    import("aos").then(({ default: AOS }) => AOS.refresh());
  }, [pathname]);

  return null;
}
