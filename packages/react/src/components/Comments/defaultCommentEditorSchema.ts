import { BlockNoteSchema, defaultStyleSpecs } from "@boutlet/blocknote-core";
import { createParagraphBlockSpec } from "@boutlet/blocknote-core";

// this is quite convoluted. we'll clean this up when we make
// it easier to extend / customize the default blocks

// remove textColor, backgroundColor from styleSpecs
const { textColor, backgroundColor, ...styleSpecs } = defaultStyleSpecs;

// the schema to use for comments
export const defaultCommentEditorSchema = BlockNoteSchema.create({
  blockSpecs: {
    paragraph: createParagraphBlockSpec(),
  },
  styleSpecs,
});
