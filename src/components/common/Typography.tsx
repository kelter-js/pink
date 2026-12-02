import { type FC } from "react";

import { type TypographyProps } from "./types";
import { getTextComponent } from "../../helpers";

export const Typography: FC<TypographyProps> = ({
  variant,
  children,
  className,
  onClick,
}) => {
  const TextElement = getTextComponent(variant);

  return (
    <TextElement onClick={onClick} className={className}>
      {children}
    </TextElement>
  );
};
