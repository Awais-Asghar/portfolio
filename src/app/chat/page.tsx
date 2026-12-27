import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ask about Awais",
  robots: { index: false },
};

/** The chat in its own window: ChatWidget (root layout) fills the screen on this path. */
export default function ChatPage() {
  return (
    <>
      {/* The panel covers the page, so the page behind it must not scroll. Gone when the visitor leaves. */}
      <style>{"html { overflow: hidden }"}</style>
      <h1 className="sr-only">Ask about Awais</h1>
    </>
  );
}
