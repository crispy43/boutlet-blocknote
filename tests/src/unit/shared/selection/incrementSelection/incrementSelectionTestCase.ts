import {
  BlockSchema,
  InlineContentSchema,
  PartialBlock,
  StyleSchema,
} from "@crispy43/blocknote-core";

export type IncrementSelectionTestCase<
  B extends BlockSchema,
  I extends InlineContentSchema,
  S extends StyleSchema,
> = {
  name: string;
  document: PartialBlock<B, I, S>[];
  expandToWord: boolean;
};
