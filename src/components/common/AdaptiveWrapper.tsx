import { type FC } from "react";

import type { AdaptiveWrapperProps } from "./types";

import { useAdaptiveVisibility } from "./useAdaptiveVisibility";

export const AdaptiveWrapper: FC<AdaptiveWrapperProps> = ({
  children,
  ...visibility
}) => {
  if (!useAdaptiveVisibility(visibility)) {
    return null;
  }

  return <>{children}</>;
};
