import "@boutlet/blocknote-core/fonts/inter.css";
import { BlockNoteEditor } from "@boutlet/blocknote-core";
import { BlockNoteView } from "@boutlet/blocknote-mantine";
import "@boutlet/blocknote-mantine/style.css";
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
