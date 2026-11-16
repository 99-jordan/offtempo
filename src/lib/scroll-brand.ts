import { useEffect, useState } from "react";
import { subscribeScrollBrandProgress } from "@/lib/scroll-progress";

/** 0 at top, 1 once user has scrolled ~120px — shared by header + home hero wordmark */
export function useScrollBrandProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => subscribeScrollBrandProgress(setProgress), []);

  return progress;
}