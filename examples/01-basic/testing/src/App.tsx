import { uploadToTmpFilesDotOrg_DEV_ONLY } from "@boutlet/blocknote-core";
import "@boutlet/blocknote-core/fonts/inter.css";
import { BlockNoteView } from "@boutlet/blocknote-mantine";
import "@boutlet/blocknote-mantine/style.css";
import { useCreateBlockNote } from "@boutlet/blocknote-react";

export default function App() {
  // Creates a new editor instance.
  const editor = useCreateBlockNote({
    uploadFile: uploadToTmpFilesDotOrg_DEV_ONLY,
  });

  // Renders the editor instance using a React component.
  return <BlockNoteView editor={editor} />;
}
