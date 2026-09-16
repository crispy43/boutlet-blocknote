import { BlockNoteEditor } from "@boutlet/blocknote-core";
import { useThreads } from "@liveblocks/react/suspense";
import {
  AnchoredThreads,
  FloatingComposer,
  FloatingThreads,
} from "@liveblocks/react-blocknote";

export function Threads({ editor }: { editor: BlockNoteEditor | null }) {
  const { threads } = useThreads({ query: { resolved: false } });

  if (!editor) {
    return null;
  }

  // Same dual-package type mismatch as Editor.tsx: Liveblocks components expect
  // official @blocknote/core's BlockNoteEditor.
  const liveblocksEditor = editor as never;

  return (
    <>
      <div className="anchored-threads">
        <AnchoredThreads editor={liveblocksEditor} threads={threads} />
      </div>
      <FloatingThreads
        editor={liveblocksEditor}
        threads={threads}
        className="floating-threads"
      />
      <FloatingComposer editor={liveblocksEditor} className="floating-composer" />
    </>
  );
}
