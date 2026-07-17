import { Group as AriakitGroup } from "@ariakit/react";

import { assertEmpty } from "@crispy43/blocknote-core";
import { ComponentProps } from "@crispy43/blocknote-react";
import { forwardRef } from "react";

export const SideMenu = forwardRef<
  HTMLDivElement,
  ComponentProps["SideMenu"]["Root"]
>((props, ref) => {
  const { className, children, ...rest } = props;

  assertEmpty(rest, false);

  return (
    <AriakitGroup className={className} ref={ref} {...rest}>
      {children}
    </AriakitGroup>
  );
});
