import { BlockNoteSchema, defaultBlockSpecs } from "@crispy43/blocknote-core";
import "@crispy43/blocknote-core/fonts/inter.css";
import { BlockNoteView } from "@crispy43/blocknote-mantine";
import "@crispy43/blocknote-mantine/style.css";
import { useCreateBlockNote } from "@crispy43/blocknote-react";

import { createAlert } from "./Alert";

// Our schema with block specs, which contain the configs and implementations for
// blocks that we want our editor to use.
const schema = BlockNoteSchema.create().extend({
  blockSpecs: {
    // Creates an instance of the Alert block and adds it to the schema.
    alert: createAlert(),
  },
});

export default function App() {
  // Creates a new editor instance.
  const editor = useCreateBlockNote({
    schema,
    initialContent: [
      {
        type: "paragraph",
        content: "Welcome to this demo!",
      },
      {
        type: "alert",
        content: "This is an example alert",
      },
      {
        type: "paragraph",
        content: "Click the '!' icon to change the alert type",
      },
      {
        type: "paragraph",
      },
    ],
  });

  // Renders the editor instance.
  return <BlockNoteView editor={editor} />;
}
