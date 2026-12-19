"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Orbit } from "./orbit";
import { StarField } from "./star-field";

export function LoadingScreen() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  // CSS owns the first paint through the fade. Clear its timing offset for later visits to Home.
  useEffect(() => {
    if (pathname !== firstPath.current) {
      delete document.documentElement.dataset.portfolioIntro;
    }
  }, [pathname]);

  return (
    <div className="loading-screen" role="status" aria-label="Loading portfolio">
      <div className="loader-space" aria-hidden="true" />
      <StarField />
      <div className="loading-center" aria-hidden="true">
        <div className="black-hole">
          <Orbit />
          <span>G</span>
        </div>
        <p className="loading-copy"><i />LOADING <span>PORTFOLIO...</span><i /></p>
      </div>
    </div>
  );
}
