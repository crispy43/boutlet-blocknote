import "@crispy43/blocknote-core/fonts/inter.css";
import { BlockNoteEditor } from "@crispy43/blocknote-core";
import { BlockNoteView } from "@crispy43/blocknote-mantine";
import "@crispy43/blocknote-mantine/style.css";
import { useCreateBlockNoteWithLiveblocks } from "@liveblocks/react-blocknote";

import { Threads } from "./Threads";

export function Editor() {
  const editor = useCreateBlockNoteWithLiveblocks(
    {},
    { mentions: true },
  ) as BlockNoteEditor;

  return (
    <div>
      <BlockNoteView editor={editor} className="editor" />
      <Threads editor={editor} />
    </div>
  );
}
