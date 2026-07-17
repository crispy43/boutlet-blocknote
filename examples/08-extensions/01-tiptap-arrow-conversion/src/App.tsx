import "@crispy43/blocknote-core/fonts/inter.css";
import { useCreateBlockNote } from "@crispy43/blocknote-react";
import { BlockNoteView } from "@crispy43/blocknote-mantine";
import "@crispy43/blocknote-mantine/style.css";

import { ArrowConversionExtension } from "./ArrowConversionExtension";

export default function App() {
  // Creates a new editor instance.
  const editor = useCreateBlockNote({
    _tiptapOptions: {
      extensions: [ArrowConversionExtension],
    },
  });

  // Renders the editor instance using a React component.
  return <BlockNoteView editor={editor} />;
}
