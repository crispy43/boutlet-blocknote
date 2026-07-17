import { Loader as MantineLoader } from "@mantine/core";

import { assertEmpty } from "@crispy43/blocknote-core";
import { ComponentProps } from "@crispy43/blocknote-react";
import { forwardRef } from "react";

export const SuggestionMenuLoader = forwardRef<
  HTMLDivElement,
  ComponentProps["SuggestionMenu"]["Loader"]
>((props, ref) => {
  const { className, ...rest } = props;

  assertEmpty(rest);

  return (
    <MantineLoader className={className} type="dots" size={16} ref={ref} />
  );
});
