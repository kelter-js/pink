import { type FC } from "react";
import { useFormContext, Controller } from "react-hook-form";

import { type RadioButtonProps } from "./types";

import * as S from "./index.styled";

export const RadioButton: FC<RadioButtonProps> = ({ name, title, value }) => {
  const { control } = useFormContext();

  return (
    <S.RadioContainer>
      <Controller
        control={control}
        name={name}
        render={({ field: { value: fieldValue, ...field } }) => (
          <S.RadioLabel isChecked={fieldValue === value}>
            <input
              type="radio"
              {...field}
              value={value}
              className="visually-hidden"
            />
            {title}
          </S.RadioLabel>
        )}
      />
    </S.RadioContainer>
  );
};
