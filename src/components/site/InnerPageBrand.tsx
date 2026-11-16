import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { SITE } from "@/lib/site-config";
import { publishScrollBrandProgress } from "@/lib/scroll-progress";

/** In-flow centred mark on inner pages; fades on scroll like the home wordmark. Nav stays top-left. */
export function InnerPageBrand() {
  useEffect(() => {
    publishScrollBrandProgress(window.scrollY);
  }, []);

  return (
    <div className="inner-page-brand">
      <Link to="/" aria-label={`${SITE.name} home`} className="inner-page-brand__link">
        <img
          src={SITE.mark}
          alt={SITE.name}
          className="inner-page-brand__img"
          width={92}
          height={92}
        />
      </Link>
    </div>
  );
}