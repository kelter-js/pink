import { useGetResolution } from "../../hooks/useGetResolutions";

import type { AdaptiveWrapperProps } from "./types";

export const useAdaptiveVisibility = ({
  isTablet,
  isDesktop,
  isMobile,
}: Omit<AdaptiveWrapperProps, "children">) => {
  const { desktop, tablet, mobile } = useGetResolution();

  if (desktop && isDesktop) {
    return true;
  }

  if (tablet && isTablet && !mobile) {
    return true;
  }

  if (mobile && isMobile) {
    return true;
  }

  return false;
};
