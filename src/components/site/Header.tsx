import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site-config";

/** Floating centered logo — no bar. */
export function Header() {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-28 max-w-6xl items-center justify-center px-5 pt-4 sm:h-36 sm:px-8 sm:pt-6">
        <Link
          to="/"
          aria-label={`${SITE.name} home`}
          className="pointer-events-auto inline-flex items-center justify-center"
        >
          <img
            src={SITE.logo}
            alt={SITE.name}
            className="logo-fire h-20 w-auto sm:h-28 md:h-32"
          />
        </Link>
      </div>
    </header>
  );
}
