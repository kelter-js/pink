import { type FC } from "react";

import { type ButtonProps } from "./types";

import * as S from "./index.styled";

export const Button: FC<ButtonProps> = ({
  children,
  className,
  type,
  onClick,
}) => (
  <S.Button className={className} type={type} onClick={onClick}>
    {children}
  </S.Button>
);
