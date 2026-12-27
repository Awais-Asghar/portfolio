import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "AI Assistant" },
  robots: { index: false },
};

/** The chat in its own tab: ChatWidget (root layout) fills the screen on this path. */
export default function ChatPage() {
  return (
    <>
      {/* The panel covers the page, so the page behind it must not scroll. Gone when the visitor leaves. */}
      <style>{"html { overflow: hidden }"}</style>
      <h1 className="sr-only">AI Assistant</h1>
    </>
  );
}
