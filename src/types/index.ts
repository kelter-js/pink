import { type ReactNode, type MouseEvent } from "react";

export type TypographyVariants = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface TypographyElementProps {
  children?: ReactNode;
  className?: string;
  onClick?: VoidFunction;
}

export interface IconButtonProps {
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  children?: ReactNode;
}
