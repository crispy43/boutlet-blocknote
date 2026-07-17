import { FormProvider as AriakitFormProvider } from "@ariakit/react";

import { assertEmpty } from "@crispy43/blocknote-core";
import { ComponentProps } from "@crispy43/blocknote-react";

export const Form = (props: ComponentProps["Generic"]["Form"]["Root"]) => {
  const { children, ...rest } = props;

  assertEmpty(rest);

  return <AriakitFormProvider>{children}</AriakitFormProvider>;
};
