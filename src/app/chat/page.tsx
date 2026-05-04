import type { Metadata } from "next"
import { ChatWorkspace } from "@/components/chat/chat-workspace"

export const metadata: Metadata = {
  title: "Studio",
  description:
    "The Carve.ai Studio — your private AI workspace for building great businesses.",
}

export default function ChatPage() {
  return <ChatWorkspace />
}
