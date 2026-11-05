import type { Metadata } from "next";
import ChatWorkspace from "@/components/ChatWorkspace";

export const metadata: Metadata = { title: "聊天工作区 · Agent Workspace" };

export default function ChatPage() {
  return (
    <main className="flex w-full flex-col px-4 pb-4 md:h-[calc(100dvh-4.5rem)] md:px-6 md:pb-6">
      <h1 className="sr-only">聊天工作区</h1>
      <ChatWorkspace />
    </main>
  );
}
