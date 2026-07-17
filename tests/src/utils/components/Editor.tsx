import { BlockNoteSchema } from "@crispy43/blocknote-core";
import { filterSuggestionItems } from "@crispy43/blocknote-core/extensions";
import "@crispy43/blocknote-core/style.css";
import { BlockNoteView } from "@crispy43/blocknote-mantine";
import "@crispy43/blocknote-mantine/style.css";
import {
  BlockNoteDefaultUI,
  SuggestionMenuController,
  getDefaultReactSlashMenuItems,
  useCreateBlockNote,
} from "@crispy43/blocknote-react";

import { Alert, insertAlert } from "../customblocks/Alert.js";
import { Button } from "../customblocks/Button.js";

type WindowWithProseMirror = Window & typeof globalThis & { ProseMirror: any };

const schema = BlockNoteSchema.create({
  blockSpecs: {
    alert: Alert,
    button: Button,
  },
});

export default function Editor() {
  const editor = useCreateBlockNote({ schema });

  // Give tests a way to get prosemirror instance
  (window as WindowWithProseMirror).ProseMirror = editor?._tiptapEditor;
  // editor.insertBlocks([{
  //   type:""
  // }])
  // TODO: how to customize slashmenu
  return (
    <BlockNoteView editor={editor}>
      <BlockNoteDefaultUI slashMenu={false} />
      <SuggestionMenuController
        getItems={async (query) =>
          filterSuggestionItems(
            [...getDefaultReactSlashMenuItems(editor), insertAlert(editor)],
            query,
          )
        }
        // suggestionMenuComponent={MantineSuggestionMenu}
        triggerCharacter="/"
      />
    </BlockNoteView>
  );
}
