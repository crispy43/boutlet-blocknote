import "@boutlet/blocknote-core/fonts/inter.css";
import { useCreateBlockNote } from "@boutlet/blocknote-react";
import { BlockNoteView } from "@boutlet/blocknote-mantine";
import "@boutlet/blocknote-mantine/style.css";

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
