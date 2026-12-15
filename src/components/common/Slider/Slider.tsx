import { type FC } from "react";

import type { SliderProps } from "./types";
import * as S from "./Slider.styled";

export const Slider: FC<SliderProps> = ({ items, selectedItem, onClick }) => (
  <S.SliderContainer>
    {items.map((_, index) => (
      <S.SliderPoint
        key={index}
        $isSelected={selectedItem === index}
        onClick={() => onClick?.(index)}
      />
    ))}
  </S.SliderContainer>
);
