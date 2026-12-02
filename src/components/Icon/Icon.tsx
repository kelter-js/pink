import { type FC } from "react";

import type { IconProps } from "./types";

export const Icon: FC<IconProps> = ({
  iconPath,
  iconName,
  className,
  onMouseEnter,
  onMouseLeave,
}) => (
  <img
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    src={iconPath ?? iconName}
    className={className ?? "svg-icon"}
  />
);
