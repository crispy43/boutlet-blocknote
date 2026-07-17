import { uploadToTmpFilesDotOrg_DEV_ONLY } from "@crispy43/blocknote-core";
import "@crispy43/blocknote-core/fonts/inter.css";
import { BlockNoteView } from "@crispy43/blocknote-mantine";
import "@crispy43/blocknote-mantine/style.css";
import { useCreateBlockNote } from "@crispy43/blocknote-react";

export default function App() {
  // Creates a new editor instance.
  const editor = useCreateBlockNote({
    uploadFile: uploadToTmpFilesDotOrg_DEV_ONLY,
  });

  // Renders the editor instance using a React component.
  return <BlockNoteView editor={editor} />;
}
