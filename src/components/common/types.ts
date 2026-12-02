import { type ReactNode } from "react";

import { type TypographyVariants } from "../../types";

export interface AdaptiveWrapperProps {
  children: ReactNode;
  isMobile?: boolean;
  isTablet?: boolean;
  isDesktop?: boolean;
}

export interface BadgeProps {
  level: number;
  className?: string;
  textSize?: string;
  size?: number;
  strokeWidth?: number;
  isEmpty?: boolean;
  minimalistic?: boolean;
}

export interface TypographyProps {
  variant?: TypographyVariants;
  children?: ReactNode;
  className?: string;
  onClick?: VoidFunction;
}

export interface FieldsetHeaderProps {
  title: string;
  customPosition?: number;
}

export interface RadioButtonProps {
  name: string;
  title: string;
  value: string;
}

export interface CheckboxProps {
  name: string;
  title: string;
  isChecked?: boolean;
  onChange?: (e: boolean) => void;
}

export interface TextFieldProps {
  name: string;
  title?: string;
  placeholder: string;
  icon?: ReactNode;
  required?: boolean;
  type?: string;
}

export interface TextAreaProps {
  name: string;
  placeholder: string;
  required?: boolean;
  className?: string;
}

export interface ButtonProps {
  children: ReactNode;
  onClick?: VoidFunction;
  className?: string;
  type?: "button" | "submit" | "reset";
}
