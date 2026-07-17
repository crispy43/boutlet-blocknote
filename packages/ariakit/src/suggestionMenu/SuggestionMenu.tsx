import { Group as AriakitGroup } from "@ariakit/react";

import { assertEmpty, mergeCSSClasses } from "@crispy43/blocknote-core";
import { ComponentProps } from "@crispy43/blocknote-react";
import { forwardRef } from "react";

export const SuggestionMenu = forwardRef<
  HTMLDivElement,
  ComponentProps["SuggestionMenu"]["Root"]
>((props, ref) => {
  const { className, children, id, ...rest } = props;

  assertEmpty(rest);

  return (
    <AriakitGroup
      className={mergeCSSClasses("bn-ak-menu", className || "")}
      id={id}
      role="listbox"
      ref={ref}
    >
      {children}
    </AriakitGroup>
  );
});
