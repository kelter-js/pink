import { type FC } from "react";

import { ProgressCircle } from "./ProgressCircle";
import type { BadgeProps } from "./types";
import { Typography } from "./Typography";

import * as S from "./index.styled";

export const Badge: FC<BadgeProps> = ({
  level,
  className,
  size,
  textSize = "small",
  strokeWidth,
  isEmpty,
  minimalistic = false,
}) => (
  <S.Badge
    minimalistic={minimalistic}
    className={className}
    textSize={textSize}
    isEmpty={isEmpty}
  >
    <ProgressCircle
      progress={level}
      size={size}
      strokeWidth={strokeWidth}
      isEmpty={isEmpty}
    />
    <Typography className="level">{level}</Typography>
    {!minimalistic && <Typography className="level-desc">level</Typography>}
  </S.Badge>
);
