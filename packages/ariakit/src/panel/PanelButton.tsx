import { Button as AriakitButton } from "@ariakit/react";

import { assertEmpty, mergeCSSClasses } from "@crispy43/blocknote-core";
import { ComponentProps } from "@crispy43/blocknote-react";
import { forwardRef } from "react";

export const PanelButton = forwardRef<
  HTMLButtonElement,
  ComponentProps["FilePanel"]["Button"]
>((props, ref) => {
  const { className, children, onClick, label, ...rest } = props;

  assertEmpty(rest);

  return (
    <AriakitButton
      className={mergeCSSClasses("bn-ak-button", className || "")}
      onClick={onClick}
      aria-label={label}
      ref={ref}
    >
      {children}
    </AriakitButton>
  );
});
