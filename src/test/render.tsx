/* eslint-disable react-refresh/only-export-components */
import {
  render,
  renderHook,
  type RenderHookOptions,
  type RenderOptions,
} from "@testing-library/react";
import type { PropsWithChildren, ReactElement } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { MemoryRouter } from "react-router-dom";

import { AppContextProvider } from "../Context/AppContext";
import { DEFAULT_VALUES } from "../modules/Form/constants";
import type { FormValues } from "../modules/Form/types";

type RenderWithProvidersOptions = Omit<RenderOptions, "wrapper"> & {
  route?: string;
  withForm?: boolean;
  formValues?: FormValues;
};

const getDefaultValues = (formValues?: FormValues): FormValues => ({
  ...DEFAULT_VALUES,
  ...formValues,
});

export const renderWithProviders = (
  ui: ReactElement,
  {
    route = "/",
    withForm = false,
    formValues,
    ...options
  }: RenderWithProvidersOptions = {},
) => {
  const Wrapper = ({ children }: PropsWithChildren) => (
    <AppContextProvider>
      <MemoryRouter initialEntries={[route]}>
        {withForm ? (
          <FormProviderWrapper formValues={formValues}>{children}</FormProviderWrapper>
        ) : (
          children
        )}
      </MemoryRouter>
    </AppContextProvider>
  );

  return render(ui, { wrapper: Wrapper, ...options });
};

const FormProviderWrapper = ({
  children,
  formValues,
}: PropsWithChildren<{ formValues?: FormValues }>) => {
  const methods = useForm<FormValues>({
    defaultValues: getDefaultValues(formValues),
  });

  return <FormProvider {...methods}>{children}</FormProvider>;
};

export const renderHookWithForm = <TResult,>(
  hook: () => TResult,
  formValues?: FormValues,
  options?: Omit<RenderHookOptions<unknown>, "wrapper">,
) =>
  renderHook(hook, {
    ...options,
    wrapper: ({ children }) => (
      <FormProviderWrapper formValues={formValues}>{children}</FormProviderWrapper>
    ),
  });
