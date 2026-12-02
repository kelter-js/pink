import { type FC } from "react";

import type { TypographyElementProps, TypographyVariants } from "../types";

export const getTextComponent = (
  variant?: TypographyVariants,
): FC<TypographyElementProps> => {
  switch (variant) {
    case "h1":
      return ({ children, className, onClick }) => (
        <h1 onClick={onClick} className={className}>
          {children}
        </h1>
      );

    case "h2":
      return ({ children, className, onClick }) => (
        <h2 onClick={onClick} className={className}>
          {children}
        </h2>
      );

    case "h3":
      return ({ children, className, onClick }) => (
        <h3 onClick={onClick} className={className}>
          {children}
        </h3>
      );

    case "h4":
      return ({ children, className, onClick }) => (
        <h4 onClick={onClick} className={className}>
          {children}
        </h4>
      );

    case "h5":
      return ({ children, className, onClick }) => (
        <h5 onClick={onClick} className={className}>
          {children}
        </h5>
      );

    case "h6":
      return ({ children, className, onClick }) => (
        <h6 onClick={onClick} className={className}>
          {children}
        </h6>
      );

    default:
      return ({ children, className, onClick }) => (
        <span onClick={onClick} className={className}>
          {children}
        </span>
      );
  }
};

export { device, resolutions } from "./constants";

export const getNoun = (number: number, declensions: string[]) => {
  const num = Math.abs(number);

  const lastTwoDigits = num % 100;
  const lastDigit = lastTwoDigits % 10;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return declensions[2];
  }

  if (lastDigit === 1) {
    return declensions[0];
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return declensions[1];
  }

  return declensions[2];
};
