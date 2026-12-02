import { type FC, type ChangeEvent } from "react";
import { useFormContext, Controller } from "react-hook-form";

import { type CheckboxProps } from "./types";

import * as S from "./index.styled";

export const Checkbox: FC<CheckboxProps> = ({
  name,
  title,
  isChecked,
  onChange,
}) => {
  const { control } = useFormContext();

  return (
    <S.RadioContainer>
      <Controller
        control={control}
        name={name}
        render={({ field: { value: fieldValue, ...field } }) => {
          const checked = isChecked ?? Boolean(fieldValue);

          return (
            <S.CheckboxLabel isChecked={checked}>
              <input
                type="checkbox"
                {...field}
                checked={checked}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  if (isChecked === undefined) {
                    field.onChange(e.target.checked);
                  }
                  onChange?.(e.target.checked);
                }}
                className="visually-hidden"
              />
              {title}
            </S.CheckboxLabel>
          );
        }}
      />
    </S.RadioContainer>
  );
};
