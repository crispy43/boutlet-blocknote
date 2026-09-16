import "@boutlet/blocknote-core/fonts/inter.css";
import { BlockNoteEditor } from "@boutlet/blocknote-core";
import { BlockNoteView } from "@boutlet/blocknote-mantine";
import "@boutlet/blocknote-mantine/style.css";
import { useCreateBlockNoteWithLiveblocks } from "@liveblocks/react-blocknote";

import { Threads } from "./Threads";

export function Editor() {
  // @liveblocks/react-blocknote is typed against official @blocknote/core, which
  // is a different class identity from this fork's @boutlet/blocknote-core.
  const editor = useCreateBlockNoteWithLiveblocks(
    {},
    { mentions: true },
  ) as unknown as BlockNoteEditor;

  return (
    <div>
      <BlockNoteView editor={editor} className="editor" />
      <Threads editor={editor} />
    </div>
  );
}
