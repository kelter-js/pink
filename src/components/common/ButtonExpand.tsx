import { type FC } from "react";

import { type ButtonProps } from "./types";

import * as S from "./index.styled";

export const ButtonExpand: FC<ButtonProps> = ({
  children,
  className,
  type,
  onClick,
}) => (
  <S.ButtonExpand className={className} type={type} onClick={onClick}>
    {children}
  </S.ButtonExpand>
);
