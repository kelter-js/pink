import type { MouseEventHandler } from "react";

export interface IconProps {
  iconPath?: string;
  iconName?: string;
  className?: string;
  onMouseLeave?: VoidFunction;
  onMouseEnter?: MouseEventHandler;
}
