import "@boutlet/blocknote-core/fonts/inter.css";
import { useCreateBlockNote } from "@boutlet/blocknote-react";
import { BlockNoteView } from "@boutlet/blocknote-ariakit";
import "@boutlet/blocknote-ariakit/style.css";

export default function App() {
  // Creates a new editor instance.
  const editor = useCreateBlockNote();

  // Renders the editor instance using a React component.
  return <BlockNoteView editor={editor} />;
}
