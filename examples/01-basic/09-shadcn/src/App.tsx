import "@crispy43/blocknote-core/fonts/inter.css";
import { useCreateBlockNote } from "@crispy43/blocknote-react";
import { BlockNoteView } from "@crispy43/blocknote-shadcn";
import "@crispy43/blocknote-shadcn/style.css";

export default function App() {
  // Creates a new editor instance.
  const editor = useCreateBlockNote();

  // Renders the editor instance using a React component.
  return (
    <BlockNoteView
      editor={editor}
      shadCNComponents={
        {
          // Pass modified ShadCN components from your project here.
          // Otherwise, the default ShadCN components will be used.
        }
      }
    />
  );
}
