import { type FC } from "react";
import { useFormContext, Controller } from "react-hook-form";

import { type TextAreaProps } from "./types";

import * as S from "./index.styled";

export const TextArea: FC<TextAreaProps> = ({
  name,
  placeholder,
  required,
  className,
}) => {
  const { control } = useFormContext();

  return (
    <S.TextAreaContainer className={className}>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <textarea {...field} placeholder={placeholder} required={required} />
        )}
      />
    </S.TextAreaContainer>
  );
};
