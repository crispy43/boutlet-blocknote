import "@crispy43/blocknote-core/fonts/inter.css";
import { useCreateBlockNote } from "@crispy43/blocknote-react";
import { BlockNoteView } from "@crispy43/blocknote-ariakit";
import "@crispy43/blocknote-ariakit/style.css";

export default function App() {
  // Creates a new editor instance.
  const editor = useCreateBlockNote();

  // Renders the editor instance using a React component.
  return <BlockNoteView editor={editor} />;
}
